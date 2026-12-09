import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { MotionService } from '../../../core/services/motion.service';
import { PortfolioDataService } from '../../../core/services/portfolio-data.service';

@Component({
  selector: 'app-neural-core-canvas',
  standalone: true,
  imports: [],
  template: `
    <div #host class="neural-core-host" aria-hidden="true">
      @if (!webglActive()) {
        <!-- Lightweight SVG + CSS Neural Core fallback for mobile, reduced motion, or non-WebGL -->
        <div class="neural-fallback">
          <div class="fallback-halo"></div>
          <svg viewBox="0 0 360 360" class="fallback-svg" fill="none">
            <defs>
              <radialGradient id="coreCenterGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.95" />
                <stop offset="48%" stop-color="#4F46E5" stop-opacity="0.48" />
                <stop offset="100%" stop-color="#22D3EE" stop-opacity="0" />
              </radialGradient>
            </defs>
            <circle cx="180" cy="180" r="145" stroke="rgba(96,165,250,0.22)" stroke-dasharray="4 6" />
            <circle cx="180" cy="180" r="108" stroke="rgba(34,211,238,0.3)" />
            <circle cx="180" cy="180" r="68" stroke="rgba(129,140,248,0.45)" stroke-dasharray="8 4" />
            <circle cx="180" cy="180" r="36" fill="url(#coreCenterGrad)" />
            <g stroke="rgba(148,163,184,0.34)" stroke-width="1">
              <line x1="180" y1="72" x2="274" y2="128" />
              <line x1="274" y1="128" x2="255" y2="255" />
              <line x1="255" y1="255" x2="105" y2="255" />
              <line x1="105" y1="255" x2="86" y2="128" />
              <line x1="86" y1="128" x2="180" y2="72" />
              <line x1="180" y1="72" x2="180" y2="180" />
              <line x1="274" y1="128" x2="180" y2="180" />
              <line x1="86" y1="128" x2="180" y2="180" />
            </g>
            <g>
              <circle cx="180" cy="72" r="5" fill="#22D3EE" />
              <circle cx="274" cy="128" r="5" fill="#60A5FA" />
              <circle cx="255" cy="255" r="5" fill="#818CF8" />
              <circle cx="105" cy="255" r="5" fill="#34D399" />
              <circle cx="86" cy="128" r="5" fill="#22D3EE" />
              <circle cx="180" cy="180" r="8" fill="#F8FAFC" />
            </g>
          </svg>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .neural-core-host {
        position: relative;
        width: 100%;
        height: 100%;
        min-height: 310px;
        display: grid;
        place-items: center;
      }

      .neural-core-host :global(canvas) {
        width: 100% !important;
        height: 100% !important;
        outline: none;
      }

      .neural-fallback {
        position: relative;
        width: min(330px, 82vw);
        aspect-ratio: 1;
        display: grid;
        place-items: center;
      }

      .fallback-halo {
        position: absolute;
        inset: 14%;
        border-radius: 9999px;
        background: radial-gradient(
          circle,
          rgba(79, 70, 229, 0.28) 0%,
          rgba(34, 211, 238, 0.16) 48%,
          transparent 74%
        );
        filter: blur(22px);
      }

      .fallback-svg {
        position: relative;
        width: 100%;
        height: 100%;
        animation: orbitSpin 42s linear infinite;
      }

      @media (prefers-reduced-motion: reduce) {
        .fallback-svg {
          animation: none;
        }
      }
    `,
  ],
})
export class NeuralCoreCanvasComponent implements AfterViewInit, OnDestroy {
  @ViewChild('host', { static: true }) hostRef!: ElementRef<HTMLDivElement>;

  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);
  private readonly motion = inject(MotionService);
  private readonly data = inject(PortfolioDataService);

  readonly webglActive = signal(false);

  private cleanupFn: (() => void) | null = null;
  private isVisible = true;
  private isTabVisible = true;
  private observer: IntersectionObserver | null = null;
  private reducedMotionQuery: MediaQueryList | null = null;
  private sceneLoading = false;
  private destroyed = false;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotionQuery.addEventListener('change', this.onReducedMotionChange);

    // Lightweight SVG fallback on narrow mobile viewports or low-power devices (Section 7/24/26)
    if (window.innerWidth < 640 || this.motion.isLowPowerDevice()) {
      return;
    }

    this.loadScene();
  }

  private async loadScene(): Promise<void> {
    if (
      this.sceneLoading ||
      this.destroyed ||
      !this.data.siteConfig.enableThreeHero ||
      this.motion.prefersReducedMotion() ||
      !this.supportsWebGL()
    ) {
      return;
    }

    this.sceneLoading = true;
    try {
      const THREE = await import('three');
      if (this.destroyed || this.motion.prefersReducedMotion()) {
        return;
      }
      this.initScene(THREE);
    } catch {
      if (!this.destroyed) {
        this.webglActive.set(false);
      }
    } finally {
      this.sceneLoading = false;
    }
  }

  private readonly onReducedMotionChange = (event: MediaQueryListEvent): void => {
    if (event.matches) {
      this.cleanupFn?.();
      this.cleanupFn = null;
      this.webglActive.set(false);
      return;
    }

    if (window.innerWidth >= 640 && !this.motion.isLowPowerDevice()) {
      void this.loadScene();
    }
  };

  private supportsWebGL(): boolean {
    try {
      const canvas = document.createElement('canvas');
      return Boolean(
        window.WebGLRenderingContext &&
          (canvas.getContext('webgl2') || canvas.getContext('webgl'))
      );
    } catch {
      return false;
    }
  }

  private initScene(THREE: typeof import('three')): void {
    const container = this.hostRef.nativeElement;
    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 320);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    const maxDpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(maxDpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);
    this.webglActive.set(true);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const icosaGeo = new THREE.IcosahedronGeometry(1.52, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const outerMesh = new THREE.Mesh(icosaGeo, wireMat);
    rootGroup.add(outerMesh);

    const innerGeo = new THREE.OctahedronGeometry(0.84, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.44,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    rootGroup.add(innerMesh);

    const nodeCount = 64;
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeColors = new Float32Array(nodeCount * 3);
    const vectors: Array<{ x: number; y: number; z: number }> = [];

    const cPrimary = new THREE.Color(0x60a5fa);
    const cIndigo = new THREE.Color(0x818cf8);
    const cCyan = new THREE.Color(0x22d3ee);

    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 1.28 + (i % 3) * 0.16;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      vectors.push({ x, y, z });
      nodePositions[i * 3] = x;
      nodePositions[i * 3 + 1] = y;
      nodePositions[i * 3 + 2] = z;

      const chosen = i % 3 === 0 ? cCyan : i % 2 === 0 ? cIndigo : cPrimary;
      nodeColors[i * 3] = chosen.r;
      nodeColors[i * 3 + 1] = chosen.g;
      nodeColors[i * 3 + 2] = chosen.b;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    pointsGeo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));

    const pointsMat = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.96,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    rootGroup.add(points);

    const edgeVertices: number[] = [];
    for (let i = 0; i < vectors.length; i++) {
      for (let j = i + 1; j < vectors.length; j++) {
        const dx = vectors[i].x - vectors[j].x;
        const dy = vectors[i].y - vectors[j].y;
        const dz = vectors[i].z - vectors[j].z;
        const distSq = dx * dx + dy * dy + dz * dz;
        if (distSq < 1.05) {
          edgeVertices.push(
            vectors[i].x,
            vectors[i].y,
            vectors[i].z,
            vectors[j].x,
            vectors[j].y,
            vectors[j].z
          );
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgeVertices, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.2,
    });
    const edgeLines = new THREE.LineSegments(lineGeo, lineMat);
    rootGroup.add(edgeLines);

    const dustCount = 110;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 2.15 + Math.random() * 1.65;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dustPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      dustPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.026,
      transparent: true,
      opacity: 0.4,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    let pointerX = 0;
    let pointerY = 0;
    let scrollFactor = 0;
    let rafId: number | null = null;
    let scheduleFrame: (() => void) | null = null;

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((event.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      pointerX = Math.max(-1, Math.min(1, nx));
      pointerY = Math.max(-1, Math.min(1, ny));
    };

    const onScroll = () => {
      scrollFactor = Math.min(1, window.scrollY / Math.max(window.innerHeight, 1));
    };

    const onResize = () => {
      const w = Math.max(container.clientWidth, 280);
      const h = Math.max(container.clientHeight, 300);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const onVisibilityChange = () => {
      this.isTabVisible = document.visibilityState !== 'hidden';
      if (this.isTabVisible && this.isVisible) {
        scheduleFrame?.();
      } else if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    if (typeof IntersectionObserver !== 'undefined') {
      this.observer = new IntersectionObserver(
        (entries) => {
          this.isVisible = entries[0]?.isIntersecting ?? true;
          if (this.isVisible && this.isTabVisible) {
            scheduleFrame?.();
          } else if (rafId !== null) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
          }
        },
        { threshold: 0.05 }
      );
      this.observer.observe(container);
    }

    const timer = new THREE.Timer();
    timer.connect(document);

    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize, { passive: true });
      document.addEventListener('visibilitychange', onVisibilityChange);

      const animate = (timestamp?: number) => {
        rafId = null;
        timer.update(timestamp);
        if (!this.isVisible || !this.isTabVisible) {
          return;
        }
        const delta = Math.min(timer.getDelta(), 0.05);

        rootGroup.rotation.y +=
          (pointerX * 0.42 - rootGroup.rotation.y) * 0.04 + delta * 0.16;
        rootGroup.rotation.x += (pointerY * 0.28 - rootGroup.rotation.x) * 0.04;
        const targetScale = 1 + scrollFactor * 0.22;
        rootGroup.scale.setScalar(
          rootGroup.scale.x + (targetScale - rootGroup.scale.x) * 0.06
        );

        innerMesh.rotation.y -= delta * 0.26;
        innerMesh.rotation.z += delta * 0.18;
        dust.rotation.y += delta * 0.05;

        renderer.render(scene, camera);
        scheduleFrame?.();
      };

      scheduleFrame = () => {
        if (rafId === null) {
          rafId = window.requestAnimationFrame(animate);
        }
      };
      scheduleFrame();
    });

    this.cleanupFn = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      timer.dispose();
      this.observer?.disconnect();
      this.observer = null;

      icosaGeo.dispose();
      wireMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.reducedMotionQuery?.removeEventListener('change', this.onReducedMotionChange);
    this.cleanupFn?.();
    this.cleanupFn = null;
  }
}

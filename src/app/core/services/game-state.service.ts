import { Injectable, OnDestroy, computed, signal } from '@angular/core';

export interface GameBadge {
  id: string;
  title: string;
  description: string;
  xpReward: number;
}

const BADGE_CATALOG: Record<string, GameBadge> = {
  spawned: {
    id: 'spawned',
    title: 'Portfolio Explored',
    description: 'Entered the interactive architecture showcase.',
    xpReward: 50,
  },
  orb_hunter: {
    id: 'orb_hunter',
    title: 'Neural Core Explorer',
    description: 'Interacted with signal nodes in the Hero visualization.',
    xpReward: 120,
  },
  signal_runner: {
    id: 'signal_runner',
    title: 'Systems Tracer',
    description: 'Simulated a live system flow in the Engineering Lab.',
    xpReward: 100,
  },
  mission_explorer: {
    id: 'mission_explorer',
    title: 'Architecture Reviewer',
    description: 'Inspected a detailed system engineering case study.',
    xpReward: 100,
  },
  crafter: {
    id: 'crafter',
    title: 'Stack Explorer',
    description: 'Cross-referenced technology synergies with project builds.',
    xpReward: 80,
  },
  quest_ready: {
    id: 'quest_ready',
    title: 'Enquiry Verified',
    description: 'Completed anti-spam verification in the Contact form.',
    xpReward: 150,
  },
};

@Injectable({ providedIn: 'root' })
export class GameStateService implements OnDestroy {
  readonly xp = signal(50);
  readonly heroScore = signal(0);
  readonly unlockedBadgeIds = signal<string[]>(['spawned']);
  readonly latestToast = signal<GameBadge | null>(null);
  readonly exploredSections = signal<string[]>(['home']);

  readonly level = computed(() => Math.floor(this.xp() / 150) + 1);
  readonly levelProgressPct = computed(() =>
    Math.round(((this.xp() % 150) / 150) * 100)
  );
  readonly totalBadgesCount = Object.keys(BADGE_CATALOG).length;
  readonly unlockedCount = computed(() => this.unlockedBadgeIds().length);

  private toastTimer: number | null = null;

  markSectionExplored(sectionId: string): void {
    const curr = this.exploredSections();
    if (!curr.includes(sectionId)) {
      this.exploredSections.set([...curr, sectionId]);
      this.addXp(25);
    }
  }

  addXp(amount: number): void {
    this.xp.update((v) => v + amount);
  }

  recordHeroOrbCatch(): void {
    this.heroScore.update((s) => s + 1);
    this.addXp(20);
    if (this.heroScore() >= 3) {
      this.unlockBadge('orb_hunter');
    }
  }

  unlockBadge(badgeId: string): void {
    const badge = BADGE_CATALOG[badgeId];
    if (!badge) {
      return;
    }
    const curr = this.unlockedBadgeIds();
    if (curr.includes(badgeId)) {
      return;
    }
    this.unlockedBadgeIds.set([...curr, badgeId]);
    this.addXp(badge.xpReward);
    this.latestToast.set(badge);

    if (typeof window !== 'undefined') {
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.latestToast.set(null);
      }, 3400);
    }
  }

  dismissToast(): void {
    if (this.toastTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
    this.latestToast.set(null);
  }

  ngOnDestroy(): void {
    if (this.toastTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
  }
}

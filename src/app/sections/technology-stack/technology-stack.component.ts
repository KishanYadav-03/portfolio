import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { LucideAngularModule, Cpu, Network } from 'lucide-angular';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { GameStateService } from '../../core/services/game-state.service';
import { RevealOnScrollDirective } from '../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-technology-stack-section',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, RevealOnScrollDirective],
  template: `
    <section id="toolkit" class="section-block tech-section" aria-labelledby="tech-heading">
      <div class="site-container">
        <div class="tech-header" appReveal>
          <div>
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="quest-badge">CRAFTING INVENTORY</span>
              <span class="section-kicker">05 / MY TOOLKIT</span>
            </div>
            <h2 id="tech-heading" class="heading-section mt-4">
              The Technology Behind <span class="text-gradient">the Experience.</span>
            </h2>
          </div>
          <p class="text-lead max-w-xl m-0">
            Select any item in the inventory grid to highlight crafting synergies across languages,
            AI models, speech pipelines, and telephony protocols.
          </p>
        </div>

        <!-- Synergy Crafting Bench -->
        <div class="constellation-bar mt-8" appReveal>
          <div class="flex items-center gap-3">
            <span class="const-icon">
              <lucide-icon [img]="networkIcon" class="w-4 h-4 text-slate-900" aria-hidden="true" />
            </span>
            <div>
              <div class="font-display font-bold text-slate-900">
                {{ selectedTech().name }}
                <span class="font-mono-tech text-xs font-semibold text-blue-700 ml-2">
                  {{ selectedCategory()?.name }}
                </span>
              </div>
              <p class="text-sm text-slate-700 m-0">{{ selectedTech().role }}</p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <span class="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-slate-600 mr-1">
              Synergizes With:
            </span>
            @for (conn of selectedTech().connections; track conn) {
              <button
                type="button"
                class="conn-chip"
                (click)="selectTechByName(conn)"
              >
                {{ conn }}
              </button>
            }
          </div>
        </div>

        <div class="tech-grid mt-8">
          @for (category of categories; track category.id; let idx = $index) {
            <article class="tech-category" appReveal [revealDelay]="idx * 45">
              <div class="cat-header">
                <span class="cat-dot" [attr.data-accent]="category.accent"></span>
                <h3 class="font-display text-base font-bold text-slate-900 m-0">
                  {{ category.name }}
                </h3>
              </div>
              <p class="text-xs text-slate-600 mt-1.5 mb-4 leading-relaxed">
                {{ category.description }}
              </p>

              <div class="flex flex-wrap gap-2">
                @for (item of category.items; track item.name) {
                  <button
                    type="button"
                    class="eco-pill"
                    [class.eco-pill--selected]="selectedName() === item.name"
                    [class.eco-pill--linked]="isConnected(item.name)"
                    (click)="selectTechByName(item.name)"
                  >
                    {{ item.name }}
                  </button>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .tech-section {
        background: #eff2f8;
        border-top: 2px solid #0f172a;
        border-bottom: 2px solid #0f172a;
      }

      .tech-header {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
      }

      @media (min-width: 1024px) {
        .tech-header {
          flex-direction: row;
          align-items: flex-end;
          justify-content: space-between;
        }
      }

      .constellation-bar {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        padding: 1.15rem 1.35rem;
        border-radius: 16px;
        background: #fef3c7;
        border: 2px solid #0f172a;
        box-shadow: 5px 5px 0px #0f172a;
      }

      @media (min-width: 1024px) {
        .constellation-bar {
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
        }
      }

      .const-icon {
        width: 40px;
        height: 40px;
        border-radius: 10px;
        background: #ffffff;
        border: 2px solid #0f172a;
        display: grid;
        place-items: center;
        flex-shrink: 0;
      }

      .conn-chip {
        padding: 0.28rem 0.65rem;
        border-radius: 6px;
        background: #ffffff;
        border: 1.5px solid #0f172a;
        box-shadow: 2px 2px 0px #0f172a;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        font-weight: 700;
        color: #0f172a;
        cursor: pointer;

        &:hover {
          background: #dbeafe;
        }
      }

      .tech-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1rem;
      }

      @media (min-width: 640px) { .tech-grid { grid-template-columns: repeat(2, 1fr); } }
      @media (min-width: 1200px) { .tech-grid { grid-template-columns: repeat(4, 1fr); } }

      .tech-category {
        padding: 1.25rem;
        border-radius: 16px;
        background: #ffffff;
        border: 2px solid #0f172a;
        box-shadow: 4px 4px 0px #0f172a;
      }

      .cat-header { display: flex; align-items: center; gap: 0.55rem; }

      .cat-dot {
        width: 9px;
        height: 9px;
        border-radius: 9999px;
        border: 1.5px solid #0f172a;
        background: var(--color-accent-primary);

        &[data-accent='cyan'] { background: var(--color-accent-cyan); }
        &[data-accent='secondary'] { background: var(--color-accent-secondary); }
      }

      .eco-pill {
        padding: 0.34rem 0.68rem;
        border-radius: 7px;
        background: #faf9f5;
        border: 1.5px solid #0f172a;
        font-family: var(--font-mono);
        font-size: 0.73rem;
        font-weight: 600;
        color: #0f172a;
        cursor: pointer;
        transition: all 140ms ease;

        &:hover {
          background: #eff6ff;
          transform: translate(-1px, -1px);
        }

        &.eco-pill--selected {
          color: #ffffff;
          background: #3b66f5;
          box-shadow: 2px 2px 0px #0f172a;
        }

        &.eco-pill--linked {
          color: #065f46;
          background: #d1fae5;
          box-shadow: 2px 2px 0px #0f172a;
        }
      }
    `,
  ],
})
export class TechnologyStackSectionComponent {
  private readonly data = inject(PortfolioDataService);
  private readonly game = inject(GameStateService);

  readonly categories = this.data.technologies;
  readonly networkIcon = Network;
  readonly cpuIcon = Cpu;

  readonly selectedName = signal('Python');

  readonly selectedCategory = computed(() =>
    this.categories.find((cat) =>
      cat.items.some((item) => item.name === this.selectedName())
    )
  );

  readonly selectedTech = computed(() => {
    for (const cat of this.categories) {
      const match = cat.items.find((item) => item.name === this.selectedName());
      if (match) {
        return match;
      }
    }
    return this.categories[0]?.items[0];
  });

  selectTechByName(name: string): void {
    this.selectedName.set(name);
    this.game.unlockBadge('crafter');
  }

  isConnected(name: string): boolean {
    const curr = this.selectedTech();
    if (!curr || curr.name === name) {
      return false;
    }
    return curr.connections.includes(name);
  }
}

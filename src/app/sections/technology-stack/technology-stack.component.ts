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
            <div class="flex flex-wrap items-center gap-3">
              <span class="section-kicker">05 / MY TOOLKIT</span>
              <span class="quest-badge">INTERACTIVE SYNERGY GRAPH</span>
            </div>
            <h2 id="tech-heading" class="heading-section mt-4">
              The Technology Behind <span class="text-accent-cobalt">Every System.</span>
            </h2>
          </div>
          <p class="text-lead max-w-xl m-0">
            Select any technology below to trace compatible frameworks, inference engines, and
            telephony transports across my stack.
          </p>
        </div>

        <!-- Studio Synergy Inspector Bar -->
        <div class="synergy-bar mt-10" appReveal>
          <div class="flex items-center gap-3.5">
            <span class="synergy-icon">
              <lucide-icon [img]="networkIcon" class="w-4 h-4 text-blue-600" aria-hidden="true" />
            </span>
            <div>
              <div class="flex flex-wrap items-center gap-2 font-display font-semibold text-slate-950">
                <span>{{ selectedTech().name }}</span>
                <span class="font-mono-tech text-[11px] font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                  {{ selectedCategory()?.name }}
                </span>
              </div>
              <p class="text-sm text-slate-600 mt-0.5 mb-0">{{ selectedTech().role }}</p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <span class="font-mono-tech text-[11px] font-medium uppercase tracking-wider text-slate-400 mr-1">
              Paired With:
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

        <div class="tech-grid mt-6">
          @for (category of categories; track category.id; let idx = $index) {
            <article class="tech-category" appReveal [revealDelay]="idx * 45">
              <div class="cat-header">
                <span class="cat-dot" [attr.data-accent]="category.accent"></span>
                <h3 class="font-display text-[15px] font-semibold text-slate-950 m-0">
                  {{ category.name }}
                </h3>
              </div>
              <p class="text-xs text-slate-500 mt-1.5 mb-4 leading-relaxed">
                {{ category.description }}
              </p>

              <div class="flex flex-wrap gap-1.5">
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
        background: var(--color-bg);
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

      .synergy-bar {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        padding: 1.25rem 1.45rem;
        border-radius: var(--radius-lg);
        background: #ffffff;
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-sm);
      }

      @media (min-width: 1024px) {
        .synergy-bar {
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
        }
      }

      .synergy-icon {
        width: 38px;
        height: 38px;
        border-radius: 10px;
        background: rgba(37, 99, 235, 0.08);
        border: 1px solid rgba(37, 99, 235, 0.16);
        display: grid;
        place-items: center;
        flex-shrink: 0;
      }

      .conn-chip {
        padding: 0.28rem 0.65rem;
        border-radius: 9999px;
        background: #f8fafc;
        border: 1px solid rgba(15, 23, 42, 0.1);
        font-family: var(--font-mono);
        font-size: 0.7rem;
        font-weight: 500;
        color: #1e293b;
        cursor: pointer;
        transition: all 160ms ease;

        &:hover {
          background: #eff6ff;
          border-color: rgba(37, 99, 235, 0.35);
          color: #1d4ed8;
        }
      }

      .tech-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 1px;
        border-radius: var(--radius-lg);
        overflow: hidden;
        background: var(--color-border);
        border: 1px solid var(--color-border);
        box-shadow: var(--shadow-sm);
      }

      @media (min-width: 640px) { .tech-grid { grid-template-columns: repeat(2, 1fr); } }
      @media (min-width: 1200px) { .tech-grid { grid-template-columns: repeat(4, 1fr); } }

      .tech-category {
        padding: 1.4rem;
        background: #ffffff;
        transition: background 180ms ease;

        &:hover {
          background: #fcfdff;
        }
      }

      .cat-header { display: flex; align-items: center; gap: 0.55rem; }

      .cat-dot {
        width: 8px;
        height: 8px;
        border-radius: 9999px;
        background: var(--color-accent-primary);

        &[data-accent='cyan'] { background: var(--color-accent-cyan); }
        &[data-accent='secondary'] { background: var(--color-accent-secondary); }
      }

      .eco-pill {
        padding: 0.32rem 0.66rem;
        border-radius: 7px;
        background: #f8fafc;
        border: 1px solid rgba(15, 23, 42, 0.08);
        font-family: var(--font-mono);
        font-size: 0.71rem;
        font-weight: 500;
        color: #334155;
        cursor: pointer;
        transition: all 150ms ease;

        &:hover {
          background: #eff6ff;
          border-color: rgba(37, 99, 235, 0.3);
          color: #0f172a;
        }

        &.eco-pill--selected {
          color: #ffffff;
          background: #0f172a;
          border-color: #0f172a;
          box-shadow: 0 4px 10px rgba(15, 23, 42, 0.16);
        }

        &.eco-pill--linked {
          color: #065f46;
          background: #ecfdf5;
          border-color: rgba(5, 150, 105, 0.35);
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

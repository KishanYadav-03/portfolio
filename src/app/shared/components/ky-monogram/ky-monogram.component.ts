import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-ky-monogram',
  standalone: true,
  template: `
    <span class="inline-flex items-center gap-2.5 select-none">
      <span
        class="ky-crest"
        [style.height.px]="size"
        [style.minWidth.px]="size + 12"
        aria-hidden="true"
      >
        <span class="ky-dot"></span>
        <span class="ky-letters">
          <span class="ky-k">K</span><span class="ky-y">Y</span>
        </span>
      </span>
      @if (showWordmark) {
        <span class="font-display text-sm font-bold tracking-tight text-slate-900">
          Kishan Kumar Yadav
        </span>
      }
    </span>
  `,
  styles: [
    `
      .ky-crest {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.36rem;
        padding-inline: 0.72rem;
        border-radius: 10px;
        background: #ffffff;
        border: 2px solid #0f172a;
        box-shadow: 3px 3px 0px #0f172a;
        transition: transform 140ms ease, box-shadow 140ms ease, background 140ms ease;

        &:hover {
          background: #fef9c3;
          transform: translate(-1px, -1px);
          box-shadow: 4px 4px 0px #0f172a;
        }
      }

      .ky-dot {
        width: 7px;
        height: 7px;
        border-radius: 9999px;
        background: #10b981;
        border: 1.5px solid #0f172a;
        flex-shrink: 0;
      }

      .ky-letters {
        display: inline-flex;
        align-items: baseline;
        gap: 1px;
        font-family: var(--font-display);
        font-size: 1.08rem;
        font-weight: 800;
        letter-spacing: 0.04em;
        line-height: 1;
      }

      .ky-k {
        color: #0f172a;
      }

      .ky-y {
        color: #3b66f5;
      }
    `,
  ],
})
export class KyMonogramComponent {
  @Input() size = 40;
  @Input() showWordmark = false;
}

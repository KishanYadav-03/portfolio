import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ProjectVisualVariant } from '../../../core/models/portfolio.models';

@Component({
  selector: 'app-project-mockup',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mockup-frame">
      @if (thumbnailUrl) {
        <img
          [src]="thumbnailUrl"
          [alt]="projectTitle + ' interface preview'"
          class="w-full h-full object-cover rounded-[14px]"
          loading="lazy"
        />
      } @else {
        <div class="mockup-chrome">
          <div class="chrome-bar">
            <div class="chrome-dots" aria-hidden="true">
              <span></span><span></span><span></span>
            </div>
            <span class="chrome-badge">{{ previewBadge }}</span>
          </div>

          <div class="chrome-body" [attr.data-variant]="variant">
            @switch (variant) {
              @case ('conversational-platform') {
                <div class="ui-platform">
                  <div class="platform-sidebar">
                    <div class="side-pill active">Voice &amp; Chat Agents</div>
                    <div class="side-pill">Knowledge Bases</div>
                    <div class="side-pill">SIP &amp; Telephony</div>
                    <div class="side-pill">Transcripts</div>
                  </div>
                  <div class="platform-main">
                    <div class="wave-panel">
                      <div class="flex items-center justify-between text-[11px] font-mono-tech text-cyan-700 font-medium">
                        <span>LIVE VOICE STREAM • ASTERISK + DEEPGRAM</span>
                        <span>CONNECTED</span>
                      </div>
                      <div class="mini-waves" aria-hidden="true">
                        @for (i of [1,2,3,4,5,6,7,8,9,10,11,12]; track i) {
                          <span [style.--delay]="i * 75 + 'ms'"></span>
                        }
                      </div>
                    </div>
                    <div class="chat-panel">
                      <div class="msg msg-in">Caller: Can I check my onboarding request status?</div>
                      <div class="msg msg-out">Agent: Retrieved KB policy #14 and ticket status — ready to confirm or transfer to specialist.</div>
                    </div>
                  </div>
                </div>
              }

              @case ('healthcare-voice') {
                <div class="ui-healthcare">
                  <div class="hc-cal">
                    <div class="text-[11px] font-mono-tech text-cyan-700 uppercase font-medium">Schedule Slots • Fictional Clinic</div>
                    <div class="slot-grid">
                      <span class="slot">09:30 AM</span>
                      <span class="slot slot-active">10:30 AM</span>
                      <span class="slot">11:15 AM</span>
                      <span class="slot">02:00 PM</span>
                    </div>
                    <div class="hc-confirm">
                      Booking Confirmed • Cardiology • Patient Intake Captured
                    </div>
                  </div>
                  <div class="hc-dialog">
                    <div class="msg msg-in">Patient: Need a Cardiology follow-up tomorrow morning.</div>
                    <div class="msg msg-out">Voice Assistant: Confirmed 10:30 AM. Press or say "staff" anytime to transfer.</div>
                  </div>
                </div>
              }

              @case ('rag-pipeline') {
                <div class="ui-rag">
                  <div class="rag-flow">
                    @for (stage of ['Document', 'Chunking', 'Embeddings', 'Vector Search', 'LLM', 'Response']; track stage; let last = $last) {
                      <span class="rag-stage">{{ stage }}</span>
                      @if (!last) {
                        <span class="rag-sep">→</span>
                      }
                    }
                  </div>
                  <div class="rag-preview-box">
                    <div class="text-[11px] font-mono-tech text-violet-700 font-medium">FAISS + LangGraph Retrieval</div>
                    <div class="text-xs text-slate-600 mt-1.5">
                      Top retrieved passages matched to user query with grounded response synthesis across OpenAI, Groq, or Ollama.
                    </div>
                  </div>
                </div>
              }

              @case ('call-analytics') {
                <div class="ui-analytics">
                  <div class="timeline-card">
                    <div class="text-[11px] font-mono-tech text-cyan-700 font-medium">DIARIZED TIMELINE (HI / EN)</div>
                    <div class="diar-row mt-2">
                      <span class="spk">Agent</span>
                      <span class="bar bar-blue"></span>
                    </div>
                    <div class="diar-row">
                      <span class="spk">Caller</span>
                      <span class="bar bar-cyan"></span>
                    </div>
                  </div>
                  <div class="score-grid">
                    <div class="score-box">
                      <span class="label">Greeting &amp; Tone</span>
                      <span class="val">Checked</span>
                    </div>
                    <div class="score-box">
                      <span class="label">Issue Clarity</span>
                      <span class="val">Verified</span>
                    </div>
                    <div class="score-box">
                      <span class="label">Report</span>
                      <span class="val">PDF Ready</span>
                    </div>
                  </div>
                </div>
              }

              @case ('business-app') {
                <div class="ui-erp">
                  <div class="erp-toolbar">
                    <span class="erp-pill">RBAC Active</span>
                    <span class="erp-pill">Filters &amp; Pagination</span>
                    <span class="erp-pill">PDF Export</span>
                  </div>
                  <div class="erp-table">
                    <div class="erp-row erp-head">
                      <span>Module</span><span>Role Scope</span><span>Status</span>
                    </div>
                    <div class="erp-row">
                      <span>Operations Ledger</span><span>Admin / Ops</span><span class="text-emerald-700 font-medium">Synced</span>
                    </div>
                    <div class="erp-row">
                      <span>User Access Matrix</span><span>Supervisor</span><span class="text-blue-700 font-medium">Enforced</span>
                    </div>
                    <div class="erp-row">
                      <span>Scheduled Reports</span><span>Finance</span><span class="text-cyan-700 font-medium">Exportable</span>
                    </div>
                  </div>
                </div>
              }
            }
          </div>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .mockup-frame {
        position: relative;
        width: 100%;
        border-radius: 18px;
        background: #ffffff;
        border: 2.5px solid #0f172a;
        padding: 0.65rem;
        box-shadow: 6px 6px 0px #0f172a;
      }

      .mockup-chrome {
        border-radius: 12px;
        background: #ffffff;
        border: 2px solid #0f172a;
        overflow: hidden;
      }

      .chrome-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        padding: 0.65rem 0.9rem;
        background: #eff2f8;
        border-bottom: 2px solid #0f172a;
      }

      .chrome-dots {
        display: flex;
        gap: 5px;
        span {
          width: 9px;
          height: 9px;
          border-radius: 9999px;
          background: #0f172a;
        }
      }

      .chrome-badge {
        font-family: var(--font-mono);
        font-size: 0.66rem;
        font-weight: 700;
        letter-spacing: 0.04em;
        color: #0f172a;
        padding: 0.16rem 0.55rem;
        border-radius: 6px;
        background: #fef3c7;
        border: 1.5px solid #0f172a;
      }

      .chrome-body {
        padding: 1rem;
      }

      .ui-platform {
        display: grid;
        grid-template-columns: 1fr;
        gap: 0.75rem;
      }

      @media (min-width: 640px) {
        .ui-platform {
          grid-template-columns: 155px 1fr;
        }
      }

      .platform-sidebar {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
      }

      .side-pill {
        padding: 0.45rem 0.6rem;
        border-radius: 8px;
        font-family: var(--font-mono);
        font-size: 0.68rem;
        color: var(--color-text-secondary);
        background: #f8fafc;

        &.active {
          color: #1e40af;
          background: rgba(59, 102, 245, 0.1);
          border: 1px solid rgba(59, 102, 245, 0.3);
        }
      }

      .platform-main,
      .ui-healthcare,
      .ui-rag,
      .ui-analytics,
      .ui-erp {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }

      .wave-panel,
      .hc-cal,
      .rag-preview-box,
      .timeline-card {
        padding: 0.8rem;
        border-radius: 10px;
        background: #f8fafc;
        border: 1px solid rgba(15, 23, 42, 0.07);
      }

      .mini-waves {
        margin-top: 0.6rem;
        display: flex;
        align-items: center;
        gap: 6px;
        height: 30px;

        span {
          flex: 1;
          height: 24px;
          border-radius: 9999px;
          background: linear-gradient(to top, #3b66f5, #0891b2);
          animation: waveBar 1.2s ease-in-out var(--delay, 0ms) infinite;
        }
      }

      .chat-panel,
      .hc-dialog {
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
      }

      .msg {
        padding: 0.52rem 0.75rem;
        border-radius: 9px;
        font-size: 0.75rem;
        line-height: 1.45;
      }

      .msg-in {
        background: #f1f5f9;
        color: var(--color-text-secondary);
      }

      .msg-out {
        background: rgba(59, 102, 245, 0.09);
        border: 1px solid rgba(59, 102, 245, 0.24);
        color: #1e3a8a;
      }

      .slot-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 0.45rem;
        margin-top: 0.6rem;
      }

      .slot {
        padding: 0.4rem;
        border-radius: 7px;
        text-align: center;
        font-family: var(--font-mono);
        font-size: 0.7rem;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.08);
        color: var(--color-text-secondary);
      }

      .slot-active {
        background: rgba(8, 145, 178, 0.12);
        border: 1px solid rgba(8, 145, 178, 0.45);
        color: #0e7490;
        font-weight: 600;
      }

      .hc-confirm {
        margin-top: 0.65rem;
        padding: 0.45rem 0.65rem;
        border-radius: 7px;
        background: rgba(5, 150, 105, 0.1);
        border: 1px solid rgba(5, 150, 105, 0.3);
        font-family: var(--font-mono);
        font-size: 0.68rem;
        color: #065f46;
      }

      .rag-flow {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.35rem;
      }

      .rag-stage {
        padding: 0.34rem 0.55rem;
        border-radius: 7px;
        background: rgba(124, 58, 237, 0.09);
        border: 1px solid rgba(124, 58, 237, 0.26);
        font-family: var(--font-mono);
        font-size: 0.68rem;
        color: #5b21b6;
      }

      .rag-sep {
        color: var(--color-accent-cyan);
        font-family: var(--font-mono);
      }

      .diar-row {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        margin-top: 0.4rem;
      }

      .spk {
        width: 48px;
        font-family: var(--font-mono);
        font-size: 0.68rem;
        color: var(--color-text-secondary);
      }

      .bar {
        height: 10px;
        border-radius: 9999px;
      }

      .bar-blue {
        width: 68%;
        background: linear-gradient(90deg, #3b66f5, #7c3aed);
      }

      .bar-cyan {
        width: 52%;
        margin-left: 16%;
        background: linear-gradient(90deg, #0891b2, #3b66f5);
      }

      .score-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 0.5rem;
      }

      .score-box {
        padding: 0.55rem;
        border-radius: 8px;
        background: #f8fafc;
        border: 1px solid rgba(15, 23, 42, 0.07);
        display: flex;
        flex-direction: column;
        gap: 0.2rem;

        .label {
          font-size: 0.65rem;
          color: var(--color-text-muted);
        }
        .val {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--color-text-primary);
          font-weight: 600;
        }
      }

      .erp-toolbar {
        display: flex;
        flex-wrap: wrap;
        gap: 0.45rem;
      }

      .erp-pill {
        padding: 0.28rem 0.6rem;
        border-radius: 9999px;
        background: rgba(59, 102, 245, 0.1);
        border: 1px solid rgba(59, 102, 245, 0.26);
        font-family: var(--font-mono);
        font-size: 0.66rem;
        color: #1e40af;
      }

      .erp-table {
        border-radius: 9px;
        border: 1px solid rgba(15, 23, 42, 0.08);
        overflow: hidden;
      }

      .erp-row {
        display: grid;
        grid-template-columns: 1.4fr 1fr 0.8fr;
        gap: 0.5rem;
        padding: 0.5rem 0.7rem;
        font-size: 0.74rem;
        color: var(--color-text-secondary);
        border-top: 1px solid rgba(15, 23, 42, 0.06);
      }

      .erp-head {
        border-top: none;
        background: #f8fafc;
        font-family: var(--font-mono);
        font-size: 0.66rem;
        text-transform: uppercase;
        color: var(--color-text-muted);
      }
    `,
  ],
})
export class ProjectMockupComponent {
  @Input({ required: true }) variant!: ProjectVisualVariant;
  @Input({ required: true }) projectTitle!: string;
  @Input() previewBadge = 'Illustrative Interface Preview';
  @Input() thumbnailUrl?: string;
}

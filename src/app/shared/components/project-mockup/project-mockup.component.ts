import { Component, Input, signal } from '@angular/core';
import { ProjectVisualVariant } from '../../../core/models/portfolio.models';

@Component({
  selector: 'app-project-mockup',
  standalone: true,
  imports: [],
  template: `
    <div class="mockup-stage">
      @if (thumbnailUrl && !thumbnailFailed()) {
        <img
          [src]="thumbnailUrl"
          [alt]="projectTitle + ' interface preview'"
          class="w-full h-full object-cover rounded-[16px]"
          loading="lazy"
          (error)="onThumbnailError()"
        />
      } @else {
        <div class="studio-window">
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
                      <div class="flex items-center justify-between text-[10px] font-mono-tech text-blue-700 font-medium">
                        <span>SIMULATED VOICE FLOW • ASTERISK + DEEPGRAM</span>
                        <span class="inline-flex items-center gap-1.5 text-emerald-700">
                          <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                          DEMO
                        </span>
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

              @case ('voice-ai') {
                <div class="ui-analytics">
                  <div class="wave-panel">
                    <div class="flex items-center justify-between text-[10px] font-mono-tech text-cyan-800 font-medium uppercase tracking-wider">
                      <span>Simulated AudioSocket + VAD Pipeline</span>
                      <span class="text-emerald-700">Full-Duplex</span>
                    </div>
                    <div class="mini-waves" aria-hidden="true">
                      @for (i of [1,2,3,4,5,6,7,8,9,10,11,12]; track i) {
                        <span [style.--delay]="i * 65 + 'ms'"></span>
                      }
                    </div>
                  </div>
                  <div class="rag-flow">
                    @for (stage of ['Phone Call', 'Asterisk', 'VAD / STT', 'LLM', 'TTS', 'Caller']; track stage; let last = $last) {
                      <span class="rag-stage">{{ stage }}</span>
                      @if (!last) {
                        <span class="rag-sep">→</span>
                      }
                    }
                  </div>
                </div>
              }

              @case ('healthcare-voice') {
                <div class="ui-healthcare">
                  <div class="hc-cal">
                    <div class="text-[10px] font-mono-tech text-cyan-800 uppercase font-medium tracking-wider">
                      Schedule Slots • Sample Clinic Flow
                    </div>
                    <div class="slot-grid">
                      <span class="slot">09:30 AM</span>
                      <span class="slot slot-active">10:30 AM</span>
                      <span class="slot">11:15 AM</span>
                      <span class="slot">02:00 PM</span>
                    </div>
                    <div class="hc-confirm">
                      Demonstration Confirmed • Cardiology • Staff Transfer Ready
                    </div>
                  </div>
                  <div class="hc-dialog">
                    <div class="msg msg-in">Patient: Need a Cardiology follow-up tomorrow morning.</div>
                    <div class="msg msg-out">Assistant: Slot 10:30 AM held. Say "staff" anytime to transfer.</div>
                  </div>
                </div>
              }

              @case ('rag-pipeline') {
                <div class="ui-rag">
                  <div class="rag-flow">
                    @for (stage of ['Document', 'Chunking', 'Embeddings', 'Vector Index', 'LLM', 'Citation']; track stage; let last = $last) {
                      <span class="rag-stage">{{ stage }}</span>
                      @if (!last) {
                        <span class="rag-sep">→</span>
                      }
                    }
                  </div>
                  <div class="rag-preview-box">
                    <div class="text-[10px] font-mono-tech text-indigo-700 font-medium uppercase tracking-wider">
                      FAISS + LangGraph Retrieval (Illustrative)
                    </div>
                    <div class="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      Top semantic chunks grounded with source references across OpenAI, Groq, or local Ollama runtimes.
                    </div>
                  </div>
                </div>
              }

              @case ('call-analytics') {
                <div class="ui-analytics">
                  <div class="timeline-card">
                    <div class="text-[10px] font-mono-tech text-cyan-800 font-medium uppercase tracking-wider">
                      Simulated Diarized Audio Timeline (EN / HI)
                    </div>
                    <div class="diar-row mt-2.5">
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
                      <span class="label">Tone &amp; Opening</span>
                      <span class="val">Checked</span>
                    </div>
                    <div class="score-box">
                      <span class="label">Resolution</span>
                      <span class="val">Verified</span>
                    </div>
                    <div class="score-box">
                      <span class="label">Deliverable</span>
                      <span class="val">PDF Report</span>
                    </div>
                  </div>
                </div>
              }

              @case ('hospital-management') {
                <div class="ui-erp">
                  <div class="erp-toolbar">
                    <span class="erp-pill">JWT Auth</span>
                    <span class="erp-pill">Multi-Location</span>
                    <span class="erp-pill">Doctor Roster</span>
                    <span class="erp-pill">Role-Menu Permissions</span>
                  </div>
                  <div class="erp-table">
                    <div class="erp-row erp-head">
                      <span>Module</span><span>Role Access</span><span>Workflow</span>
                    </div>
                    <div class="erp-row">
                      <span>Weekly Availability</span><span>Doctor / Admin</span><span class="text-blue-700 font-medium">Scheduled</span>
                    </div>
                    <div class="erp-row">
                      <span>Appointment Desk</span><span>Receptionist</span><span class="text-emerald-700 font-medium">Queue Active</span>
                    </div>
                    <div class="erp-row">
                      <span>Procurement &amp; Dept</span><span>Operations</span><span class="text-cyan-700 font-medium">Auditable</span>
                    </div>
                  </div>
                </div>
              }

              @case ('green-network') {
                <div class="ui-erp">
                  <div class="erp-toolbar">
                    <span class="erp-pill">Corporate Website</span>
                    <span class="erp-pill">Product Showcase</span>
                    <span class="erp-pill">Responsive Grid</span>
                  </div>
                  <div class="rag-preview-box">
                    <div class="text-[10px] font-mono-tech text-emerald-700 font-medium uppercase tracking-wider">
                      green-network.in • Public Live Showcase
                    </div>
                    <div class="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      Structured product categories, clear brand navigation, and multi-device responsiveness across desktop and mobile.
                    </div>
                  </div>
                </div>
              }

              @case ('business-app') {
                <div class="ui-erp">
                  <div class="erp-toolbar">
                    <span class="erp-pill">Configurable Audits</span>
                    <span class="erp-pill">Yes/No/Fatal/ZTP</span>
                    <span class="erp-pill">Locked Submission</span>
                    <span class="erp-pill">PDF Export</span>
                  </div>
                  <div class="erp-table">
                    <div class="erp-row erp-head">
                      <span>Audit Record</span><span>Evaluation</span><span>State</span>
                    </div>
                    <div class="erp-row">
                      <span>Checklist Form v2</span><span>Remarks + Score</span><span class="text-emerald-700 font-medium">Final Locked</span>
                    </div>
                    <div class="erp-row">
                      <span>Draft Evaluation</span><span>Pending Review</span><span class="text-blue-700 font-medium">Editable</span>
                    </div>
                    <div class="erp-row">
                      <span>PDF &amp; Email Dispatch</span><span>Stakeholders</span><span class="text-cyan-700 font-medium">Generated</span>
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
      .mockup-stage {
        position: relative;
        width: 100%;
        padding: 0.75rem;
        border-radius: 20px;
        background: radial-gradient(120% 100% at 15% 0%, rgba(37, 99, 235, 0.06) 0%, rgba(241, 245, 249, 0.85) 100%);
        border: 1px solid rgba(15, 23, 42, 0.07);
      }

      .studio-window {
        border-radius: 14px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.09);
        box-shadow: 0 22px 44px -16px rgba(15, 23, 42, 0.14);
        overflow: hidden;
      }

      .chrome-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        padding: 0.6rem 0.95rem;
        background: #f8fafc;
        border-bottom: 1px solid rgba(15, 23, 42, 0.07);
      }

      .chrome-dots {
        display: flex;
        gap: 5px;
        span {
          width: 8px;
          height: 8px;
          border-radius: 9999px;
          background: rgba(15, 23, 42, 0.16);
        }
      }

      .chrome-badge {
        font-family: var(--font-mono);
        font-size: 0.62rem;
        font-weight: 500;
        letter-spacing: 0.04em;
        color: #475569;
        padding: 0.15rem 0.5rem;
        border-radius: 9999px;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.09);
      }

      .chrome-body {
        padding: 1.05rem;
      }

      .ui-platform {
        display: grid;
        grid-template-columns: 1fr;
        gap: 0.85rem;
      }

      @media (min-width: 640px) {
        .ui-platform {
          grid-template-columns: 148px 1fr;
        }
      }

      .platform-sidebar {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
      }

      .side-pill {
        padding: 0.44rem 0.65rem;
        border-radius: 8px;
        font-family: var(--font-mono);
        font-size: 0.66rem;
        color: var(--color-text-secondary);
        background: #f8fafc;

        &.active {
          color: #1d4ed8;
          font-weight: 500;
          background: rgba(37, 99, 235, 0.08);
          border: 1px solid rgba(37, 99, 235, 0.2);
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
        padding: 0.85rem;
        border-radius: 10px;
        background: #f8fafc;
        border: 1px solid rgba(15, 23, 42, 0.06);
      }

      .mini-waves {
        margin-top: 0.65rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        height: 28px;
        padding-inline: 0.25rem;

        span {
          flex: 0 0 4px;
          width: 4px;
          height: 22px;
          border-radius: 9999px;
          background: linear-gradient(to top, #2563eb, #0891b2);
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
        padding: 0.55rem 0.78rem;
        border-radius: 9px;
        font-size: 0.74rem;
        line-height: 1.45;
      }

      .msg-in {
        background: #f1f5f9;
        color: var(--color-text-secondary);
      }

      .msg-out {
        background: #eff6ff;
        border: 1px solid rgba(37, 99, 235, 0.16);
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
        font-size: 0.68rem;
        background: #ffffff;
        border: 1px solid rgba(15, 23, 42, 0.07);
        color: var(--color-text-secondary);
      }

      .slot-active {
        background: rgba(8, 145, 178, 0.1);
        border: 1px solid rgba(8, 145, 178, 0.35);
        color: #0e7490;
        font-weight: 600;
      }

      .hc-confirm {
        margin-top: 0.65rem;
        padding: 0.42rem 0.65rem;
        border-radius: 7px;
        background: rgba(5, 150, 105, 0.08);
        border: 1px solid rgba(5, 150, 105, 0.22);
        font-family: var(--font-mono);
        font-size: 0.66rem;
        color: #065f46;
      }

      .rag-flow {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.35rem;
      }

      .rag-stage {
        padding: 0.32rem 0.56rem;
        border-radius: 7px;
        background: rgba(79, 70, 229, 0.07);
        border: 1px solid rgba(79, 70, 229, 0.18);
        font-family: var(--font-mono);
        font-size: 0.66rem;
        color: #3730a3;
      }

      .rag-sep {
        color: #94a3b8;
        font-family: var(--font-mono);
        font-size: 0.72rem;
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
        font-size: 0.66rem;
        color: var(--color-text-secondary);
      }

      .bar {
        height: 8px;
        border-radius: 9999px;
      }

      .bar-blue {
        width: 68%;
        background: linear-gradient(90deg, #2563eb, #4f46e5);
      }

      .bar-cyan {
        width: 52%;
        margin-left: 16%;
        background: linear-gradient(90deg, #0891b2, #2563eb);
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
        border: 1px solid rgba(15, 23, 42, 0.06);
        display: flex;
        flex-direction: column;
        gap: 0.2rem;

        .label {
          font-size: 0.64rem;
          color: var(--color-text-muted);
        }
        .val {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          color: var(--color-text-primary);
          font-weight: 600;
        }
      }

      .erp-toolbar {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
      }

      .erp-pill {
        padding: 0.24rem 0.6rem;
        border-radius: 9999px;
        background: #eff6ff;
        border: 1px solid rgba(37, 99, 235, 0.2);
        font-family: var(--font-mono);
        font-size: 0.64rem;
        color: #1d4ed8;
      }

      .erp-table {
        border-radius: 9px;
        border: 1px solid rgba(15, 23, 42, 0.07);
        overflow: hidden;
      }

      .erp-row {
        display: grid;
        grid-template-columns: 1.4fr 1fr 0.8fr;
        gap: 0.5rem;
        padding: 0.5rem 0.72rem;
        font-size: 0.73rem;
        color: var(--color-text-secondary);
        border-top: 1px solid rgba(15, 23, 42, 0.05);
      }

      .erp-head {
        border-top: none;
        background: #f8fafc;
        font-family: var(--font-mono);
        font-size: 0.64rem;
        text-transform: uppercase;
        color: var(--color-text-muted);
      }
    `,
  ],
})
export class ProjectMockupComponent {
  @Input({ required: true }) variant!: ProjectVisualVariant;
  @Input({ required: true }) projectTitle!: string;
  @Input() previewBadge = 'Illustrative Preview • Simulated Data';
  @Input() thumbnailUrl?: string;

  readonly thumbnailFailed = signal(false);

  onThumbnailError(): void {
    this.thumbnailFailed.set(true);
  }
}

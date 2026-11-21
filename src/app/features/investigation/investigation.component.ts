import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MockAlertService } from '../../core/services/mock-alert.service';
import { AnalystFeedbackService } from '../../core/services/analyst-feedback.service';
import { ToastService } from '../../core/services/toast.service';
import { SecurityAlert, AnalystFeedback } from '../../core/models/security.models';

@Component({
  selector: 'app-investigation',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="space-y-6">
      <!-- Title & Switcher -->
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <div class="flex items-center gap-2">
            <span class="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
              {{ currentAlert?.id || 'INVESTIGATION' }}
            </span>
            <h1 class="text-2xl font-bold tracking-tight text-slate-900">Alert Deep Investigation</h1>
          </div>
          <p class="text-sm text-slate-600 mt-1">
            Explainable AI evaluation, feature contribution breakdown, and analyst triage feedback.
          </p>
        </div>

        <!-- Alert Switcher Dropdown -->
        <div class="flex items-center gap-3">
          <label class="text-xs text-slate-500 font-semibold uppercase">Switch Alert:</label>
          <select
            [ngModel]="currentAlert?.id"
            (ngModelChange)="onSelectAlert($event)"
            class="text-xs bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-slate-800 font-mono focus:outline-none focus:border-blue-500 shadow-xs"
          >
            <option *ngFor="let a of alertService.alerts()" [value]="a.id">
              {{ a.id }}: {{ a.name | slice:0:35 }}... ({{ a.aiClassification }})
            </option>
          </select>
        </div>
      </div>

      <div *ngIf="currentAlert" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Left 2 Columns: Telemetry, AI Model Scores & SHAP Explanations -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Alert Information Card -->
          <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div class="flex items-start justify-between gap-4 mb-4">
              <div>
                <span class="text-xs font-semibold text-slate-500 uppercase tracking-wider">Alert Name</span>
                <h2 class="text-lg font-bold text-slate-900 leading-snug mt-0.5">{{ currentAlert.name }}</h2>
              </div>
              <span
                class="px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
                [ngClass]="{
                  'bg-rose-100 text-rose-800 border border-rose-200': currentAlert.riskLevel === 'Critical',
                  'bg-amber-100 text-amber-800 border border-amber-200': currentAlert.riskLevel === 'High',
                  'bg-blue-100 text-blue-800 border border-blue-200': currentAlert.riskLevel === 'Medium',
                  'bg-emerald-100 text-emerald-800 border border-emerald-200': currentAlert.riskLevel === 'Low'
                }"
              >
                Severity: {{ currentAlert.riskLevel }}
              </span>
            </div>

            <!-- Details Grid -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-lg bg-slate-50 border border-slate-100 text-xs">
              <div>
                <span class="text-slate-500 block font-medium">Source Endpoint</span>
                <span class="font-mono font-semibold text-slate-900 text-sm mt-0.5 block">{{ currentAlert.sourceIp }}</span>
              </div>
              <div>
                <span class="text-slate-500 block font-medium">Destination Target</span>
                <span class="font-mono font-semibold text-slate-900 text-sm mt-0.5 block">{{ currentAlert.destinationIp }}</span>
              </div>
              <div>
                <span class="text-slate-500 block font-medium">Protocol / Port</span>
                <span class="font-mono font-semibold text-slate-900 text-sm mt-0.5 block">{{ currentAlert.protocol }}</span>
              </div>
              <div>
                <span class="text-slate-500 block font-medium">Event Timestamp</span>
                <span class="font-mono font-semibold text-slate-900 text-sm mt-0.5 block">{{ currentAlert.timestamp }}</span>
              </div>
            </div>

            <div class="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-600 gap-2">
              <div>
                <span class="font-semibold text-slate-500">Triggered Detection Rule:</span>
                <span class="font-mono text-slate-800 ml-1.5">{{ currentAlert.detectionRule }}</span>
              </div>
              <div class="flex items-center gap-1.5">
                <span class="font-semibold text-slate-500">Detection Type:</span>
                <span class="px-2 py-0.5 bg-slate-200 text-slate-800 rounded font-medium text-[11px]">{{ currentAlert.detectionType }}</span>
              </div>
            </div>
          </div>

          <!-- AI Pipeline Multi-Factor Analysis -->
          <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div class="flex items-center justify-between mb-4">
              <div>
                <h3 class="text-base font-semibold text-slate-900">AI Multi-Stage Risk Assessment</h3>
                <p class="text-xs text-slate-500">Composite score derived from Supervised Classification, Isolation Forest, and Behavioral Profiling</p>
              </div>
              <span
                class="px-3 py-1 rounded-full text-xs font-bold"
                [ngClass]="{
                  'bg-rose-100 text-rose-800 border border-rose-300': currentAlert.aiClassification === 'Potential Threat',
                  'bg-emerald-100 text-emerald-800 border border-emerald-300': currentAlert.aiClassification === 'Likely False Positive',
                  'bg-amber-100 text-amber-800 border border-amber-300': currentAlert.aiClassification === 'Requires Investigation'
                }"
              >
                {{ currentAlert.aiClassification }}
              </span>
            </div>

            <!-- Score Gauges -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-5">
              <div class="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 text-center">
                <span class="text-[11px] font-semibold text-slate-500 uppercase block mb-1">Threat Probability</span>
                <span class="text-2xl font-bold font-mono text-slate-900">{{ currentAlert.threatProbability }}%</span>
                <div class="w-full bg-slate-200 rounded-full h-1.5 mt-2">
                  <div class="bg-blue-600 h-1.5 rounded-full" [style.width.%]="currentAlert.threatProbability"></div>
                </div>
              </div>

              <div class="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 text-center">
                <span class="text-[11px] font-semibold text-slate-500 uppercase block mb-1">Anomaly Score</span>
                <span class="text-2xl font-bold font-mono text-slate-900">{{ currentAlert.anomalyScore }}%</span>
                <div class="w-full bg-slate-200 rounded-full h-1.5 mt-2">
                  <div class="bg-purple-600 h-1.5 rounded-full" [style.width.%]="currentAlert.anomalyScore"></div>
                </div>
              </div>

              <div class="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 text-center">
                <span class="text-[11px] font-semibold text-slate-500 uppercase block mb-1">Behavioural Risk</span>
                <span class="text-2xl font-bold font-mono text-slate-900">{{ currentAlert.behaviouralRisk }}%</span>
                <div class="w-full bg-slate-200 rounded-full h-1.5 mt-2">
                  <div class="bg-amber-500 h-1.5 rounded-full" [style.width.%]="currentAlert.behaviouralRisk"></div>
                </div>
              </div>

              <div class="p-3.5 rounded-lg border border-blue-200 bg-blue-50/50 text-center">
                <span class="text-[11px] font-semibold text-blue-700 uppercase block mb-1">Final Risk Score</span>
                <span class="text-2xl font-bold font-mono text-blue-700">{{ currentAlert.finalRiskScore }}/100</span>
                <div class="w-full bg-blue-200 rounded-full h-1.5 mt-2">
                  <div class="bg-blue-700 h-1.5 rounded-full" [style.width.%]="currentAlert.finalRiskScore"></div>
                </div>
              </div>
            </div>

            <!-- Natural Language Explanation -->
            <div class="p-4 rounded-lg bg-blue-50/70 border border-blue-200 text-xs">
              <div class="flex items-center gap-2 text-blue-900 font-semibold mb-1">
                <svg class="w-4 h-4 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="16" y2="12"/><line x1="12" x2="12.01" y1="8" y2="8"/>
                </svg>
                AI Reasoning Summary
              </div>
              <p class="text-slate-800 leading-relaxed font-sans">{{ currentAlert.explanation }}</p>
            </div>
          </div>

          <!-- Explainable AI (XAI) Section -->
          <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 pb-2 border-b border-slate-100">
              <div>
                <h3 class="text-base font-semibold text-slate-900">Explainable AI (XAI) Feature Attribution</h3>
                <p class="text-xs text-slate-500">Key variables influencing the model's triage decision</p>
              </div>
              <span class="text-[11px] px-2.5 py-1 rounded bg-slate-100 text-slate-600 font-medium">
                Simulated SHAP-style explanation
              </span>
            </div>

            <div class="space-y-4">
              <div *ngFor="let factor of currentAlert.shapFactors" class="p-3.5 rounded-lg border border-slate-100 bg-slate-50/50">
                <div class="flex items-center justify-between text-xs mb-1.5">
                  <span class="font-semibold text-slate-800">{{ factor.name }}</span>
                  <span
                    class="font-mono font-bold text-xs"
                    [ngClass]="factor.impact > 0 ? 'text-rose-600' : 'text-emerald-600'"
                  >
                    {{ factor.impact > 0 ? '+' : '' }}{{ (factor.impact * 100).toFixed(0) }}% impact
                  </span>
                </div>

                <!-- Attribution Bar -->
                <div class="w-full bg-slate-200 rounded-full h-2 overflow-hidden flex">
                  <div
                    *ngIf="factor.impact > 0"
                    class="bg-rose-500 h-2 rounded-full transition-all duration-500"
                    [style.width.%]="Math.abs(factor.impact) * 100"
                  ></div>
                  <div
                    *ngIf="factor.impact < 0"
                    class="bg-emerald-500 h-2 rounded-full transition-all duration-500"
                    [style.width.%]="Math.abs(factor.impact) * 100"
                  ></div>
                </div>

                <p class="text-[11px] text-slate-500 mt-1.5 leading-relaxed">{{ factor.description }}</p>
              </div>
            </div>

            <p class="text-[11px] text-slate-400 mt-4 italic text-right">
              * Note: Demonstrates explainable AI feature contribution visualization for research prototype validation.
            </p>
          </div>
        </div>

        <!-- Right 1 Column: Analyst Feedback Loop & Incident Actions -->
        <div class="space-y-6">
          <!-- Analyst Feedback Card -->
          <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <h3 class="text-base font-semibold text-slate-900 mb-1">Analyst Triage Decision</h3>
            <p class="text-xs text-slate-500 mb-4">
              Submit analyst feedback to reinforce continuous active learning.
            </p>

            <!-- Current Feedback Status if already submitted -->
            <div *ngIf="currentAlert.analystFeedback" class="mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs">
              <div class="font-semibold text-emerald-800 flex items-center gap-1.5 mb-1">
                <svg class="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                Feedback Recorded
              </div>
              <p class="text-slate-700"><strong>Action:</strong> {{ currentAlert.analystFeedback.action }}</p>
              <p class="text-slate-600 text-[11px] mt-0.5"><strong>Notes:</strong> {{ currentAlert.analystFeedback.notes }}</p>
              <p class="text-slate-400 text-[10px] mt-1">{{ currentAlert.analystFeedback.timestamp }} by {{ currentAlert.analystFeedback.analystName }}</p>
            </div>

            <!-- Notes Input -->
            <div class="space-y-3">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Analyst Justification / Notes:</label>
                <textarea
                  [(ngModel)]="feedbackNotes"
                  rows="3"
                  placeholder="Record investigation reasoning, host context, or remediation actions taken..."
                  class="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-blue-500 text-slate-800"
                ></textarea>
              </div>

              <!-- Action Buttons -->
              <div class="space-y-2 pt-1">
                <!-- Action 1: Confirm Threat -->
                <button
                  (click)="submitFeedback('Confirm Threat')"
                  class="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  Confirm Threat
                </button>

                <!-- Action 2: Mark as False Positive -->
                <button
                  (click)="submitFeedback('Mark as False Positive')"
                  class="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  Mark as False Positive
                </button>

                <!-- Action 3: Escalate Incident -->
                <button
                  (click)="submitFeedback('Escalate Incident')"
                  class="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
                  Escalate Incident
                </button>
              </div>
            </div>
          </div>

          <!-- Correlated Incidents Link -->
          <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <h4 class="text-xs font-semibold text-slate-900 uppercase tracking-wider mb-2">Correlated Incident Case</h4>
            <p class="text-xs text-slate-600 leading-relaxed mb-3">
              SentinelAI correlates multiple high-confidence alerts sharing common entity indicators into unified incident workflows.
            </p>
            <a
              routerLink="/incidents"
              class="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-semibold transition-colors"
            >
              Open Incident Console →
            </a>
          </div>
        </div>
      </div>

      <div *ngIf="!currentAlert" class="p-12 text-center bg-white rounded-xl border border-slate-200">
        <p class="text-sm font-semibold text-slate-700">Alert not found.</p>
        <a routerLink="/alerts" class="text-xs text-blue-600 underline mt-2 inline-block">Return to Alert List</a>
      </div>
    </div>
  `
})
export class InvestigationComponent implements OnInit {
  public alertService = inject(MockAlertService);
  private feedbackService = inject(AnalystFeedbackService);
  private toastService = inject(ToastService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  public currentAlert: SecurityAlert | undefined;
  public feedbackNotes = '';
  public Math = Math;

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const alertId = params['id'];
      if (alertId) {
        this.currentAlert = this.alertService.getAlertById(alertId);
      } else {
        // default to first alert
        this.currentAlert = this.alertService.alerts()[0];
      }
      if (this.currentAlert?.analystFeedback?.notes) {
        this.feedbackNotes = this.currentAlert.analystFeedback.notes;
      } else {
        this.feedbackNotes = '';
      }
    });
  }

  public onSelectAlert(alertId: string): void {
    this.router.navigate(['/investigation'], { queryParams: { id: alertId } });
  }

  public submitFeedback(action: 'Confirm Threat' | 'Mark as False Positive' | 'Escalate Incident'): void {
    if (!this.currentAlert) return;

    const feedback: AnalystFeedback = {
      action,
      analystName: 'SOC Analyst (Tier-2)',
      timestamp: new Date().toLocaleString(),
      notes: this.feedbackNotes.trim() || `Analyst triage action recorded: ${action}`
    };

    this.alertService.updateAlertFeedback(this.currentAlert.id, feedback);
    this.feedbackService.recordFeedback(this.currentAlert.id, feedback);

    // Refresh local copy
    this.currentAlert = this.alertService.getAlertById(this.currentAlert.id);

    this.toastService.success(
      'Triage Action Saved',
      `Alert ${this.currentAlert?.id} marked as "${action}". Stored in state.`
    );
  }
}

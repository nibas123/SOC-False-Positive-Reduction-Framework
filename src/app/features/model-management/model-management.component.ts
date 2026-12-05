import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalystFeedbackService } from '../../core/services/analyst-feedback.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-model-management',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 class="text-2xl font-bold tracking-tight text-slate-900">Model Management & Active Learning</h1>
          <p class="text-sm text-slate-600 mt-1">
            Supervised & unsupervised model pipeline registry, hyperparameter configurations, and continuous feedback retraining.
          </p>
        </div>

        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
          <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
          ENTERPRISE CLUSTER SPECIFICATION
        </span>
      </div>

      <!-- Current Model Overview Card -->
      <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="text-xs px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 font-semibold border border-blue-200">
                ACTIVE MODEL ARTIFACT
              </span>
              <span class="text-xs font-mono text-slate-500">Registered: 2026-11-20</span>
            </div>
            <h2 class="text-xl font-bold text-slate-900">SentinelAI Hybrid Decision Model</h2>
          </div>

          <div class="flex items-center gap-2">
            <span class="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
              Status: {{ currentStatus }}
            </span>
            <span class="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-mono font-bold">
              Version: {{ currentVersion }}
            </span>
          </div>
        </div>

        <!-- Architecture Breakdown Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-5">
          <div class="p-4 rounded-lg bg-slate-50 border border-slate-100">
            <span class="text-[11px] font-semibold text-slate-500 uppercase block">Classification Engine</span>
            <span class="text-sm font-bold text-slate-900 mt-0.5 block">Random Forest</span>
            <span class="text-[11px] text-slate-500 mt-1 block">150 Trees, Gini Impurity, Max Depth 16</span>
          </div>

          <div class="p-4 rounded-lg bg-slate-50 border border-slate-100">
            <span class="text-[11px] font-semibold text-slate-500 uppercase block">Anomaly Detection</span>
            <span class="text-sm font-bold text-slate-900 mt-0.5 block">Isolation Forest</span>
            <span class="text-[11px] text-slate-500 mt-1 block">100 Estimators, Contamination 0.05</span>
          </div>

          <div class="p-4 rounded-lg bg-slate-50 border border-slate-100">
            <span class="text-[11px] font-semibold text-slate-500 uppercase block">Explainability (XAI)</span>
            <span class="text-sm font-bold text-slate-900 mt-0.5 block">SHAP Feature Attribution</span>
            <span class="text-[11px] text-slate-500 mt-1 block">TreeExplainer Kernel Approximations</span>
          </div>

          <div class="p-4 rounded-lg bg-slate-50 border border-slate-100">
            <span class="text-[11px] font-semibold text-slate-500 uppercase block">Inference Execution</span>
            <span class="text-sm font-bold text-slate-900 mt-0.5 block">High-Throughput TensorRT / ONNX</span>
            <span class="text-[11px] text-slate-500 mt-1 block">Sub-10ms production latency</span>
          </div>
        </div>
      </div>

      <!-- Active Learning & Simulated Retraining -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <!-- Retraining Action Card (7 Cols) -->
        <div class="lg:col-span-7 bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
          <div>
            <h3 class="text-base font-semibold text-slate-900">Continuous Active Learning & Model Retraining</h3>
            <p class="text-xs text-slate-500 mt-0.5">
              Incorporate accumulated analyst ground truth feedback into decision boundary recalibration.
            </p>
          </div>

          <!-- Feedback Telemetry Counter -->
          <div class="p-4 rounded-lg bg-blue-50/60 border border-blue-200 flex items-center justify-between">
            <div>
              <span class="text-xs font-semibold text-blue-900 block">Pending Ground Truth Feedback</span>
              <span class="text-[11px] text-blue-700">Analyst triage decisions queued for next training epoch</span>
            </div>
            <div class="text-right">
              <span class="text-2xl font-bold font-mono text-blue-700">{{ feedbackService.totalFeedbackCount() }}</span>
              <span class="text-[10px] text-blue-600 block">labels recorded</span>
            </div>
          </div>

          <!-- Retraining Progress Bar (if in progress) -->
          <div *ngIf="isRetraining" class="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
            <div class="flex justify-between text-xs font-semibold text-slate-800">
              <span>{{ retrainingStageText }}</span>
              <span class="font-mono text-blue-600">{{ retrainingPercent }}%</span>
            </div>
            <div class="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
              <div class="bg-blue-600 h-2 rounded-full transition-all duration-300" [style.width.%]="retrainingPercent"></div>
            </div>
          </div>

          <!-- Retrain Button -->
          <div class="pt-2 flex items-center gap-3">
            <button
              [disabled]="isRetraining"
              (click)="triggerSimulatedRetraining()"
              class="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold shadow-sm transition-colors inline-flex items-center gap-2"
            >
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" [ngClass]="{ 'animate-spin': isRetraining }">
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 21h5v-5"/>
              </svg>
              <span>{{ isRetraining ? 'Retraining Decision Boundaries...' : 'Execute Model Retraining' }}</span>
            </button>

            <span class="text-xs text-slate-400 italic">
              Automated active learning incorporates analyst triage ground truth into updated gradient weights.
            </span>
          </div>
        </div>

        <!-- Recent Analyst Feedback History (5 Cols) -->
        <div class="lg:col-span-5 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
              <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-700">Analyst Feedback History</h3>
              <span class="text-[11px] font-mono text-slate-500">{{ feedbackService.totalFeedbackCount() }} Total</span>
            </div>

            <div class="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
              <div
                *ngFor="let fb of feedbackService.feedbackList()"
                class="p-2.5 rounded-lg border border-slate-100 bg-slate-50/60 text-xs"
              >
                <div class="flex items-center justify-between mb-1">
                  <span class="font-mono font-bold text-blue-700">{{ fb.alertId }}</span>
                  <span
                    class="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                    [ngClass]="{
                      'bg-emerald-100 text-emerald-800': fb.action === 'Mark as False Positive',
                      'bg-rose-100 text-rose-800': fb.action === 'Confirm Threat',
                      'bg-purple-100 text-purple-800': fb.action === 'Escalate Incident'
                    }"
                  >
                    {{ fb.action }}
                  </span>
                </div>
                <p class="text-[11px] text-slate-600 line-clamp-1">{{ fb.notes }}</p>
                <span class="text-[10px] text-slate-400 block mt-1">{{ fb.timestamp }}</span>
              </div>

              <div *ngIf="feedbackService.feedbackList().length === 0" class="py-8 text-center text-slate-400 text-xs">
                No analyst feedback records logged yet.
              </div>
            </div>
          </div>

          <div class="pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between">
            <span>Confirmed: <strong class="text-rose-600">{{ feedbackService.confirmedThreatsCount() }}</strong></span>
            <span>False Positives: <strong class="text-emerald-600">{{ feedbackService.falsePositivesMarkedCount() }}</strong></span>
            <span>Escalated: <strong class="text-purple-600">{{ feedbackService.escalatedCount() }}</strong></span>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ModelManagementComponent {
  public feedbackService = inject(AnalystFeedbackService);
  private toastService = inject(ToastService);

  public currentVersion = '1.4.0';
  public currentStatus = 'Active Production';
  public isRetraining = false;
  public retrainingPercent = 0;
  public retrainingStageText = '';

  public triggerSimulatedRetraining(): void {
    if (this.isRetraining) return;

    this.isRetraining = true;
    this.retrainingPercent = 0;
    this.retrainingStageText = 'Ingesting analyst feedback ground truth...';

    const interval = setInterval(() => {
      this.retrainingPercent += 20;

      if (this.retrainingPercent === 40) {
        this.retrainingStageText = 'Recomputing Random Forest split entropies...';
      } else if (this.retrainingPercent === 60) {
        this.retrainingStageText = 'Updating Isolation Forest anomaly centroids...';
      } else if (this.retrainingPercent === 80) {
        this.retrainingStageText = 'Calibrating dynamic probability decision thresholds...';
      } else if (this.retrainingPercent >= 100) {
        clearInterval(interval);
        this.isRetraining = false;
        this.currentVersion = '1.4.1';
        this.currentStatus = 'Active Production (Retrained)';
        this.toastService.success(
          'Model Retraining Complete',
          `SentinelAI Hybrid Model updated to version ${this.currentVersion} using ${this.feedbackService.totalFeedbackCount()} analyst feedback samples.`
        );
      }
    }, 500);
  }
}

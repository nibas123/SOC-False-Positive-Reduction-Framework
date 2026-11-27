import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { SimulationService } from '../../core/services/simulation.service';
import {
  SimulationScenario,
  SimulationSpeed,
  DatasetSource,
  SimulationEvent,
  PipelineStageInfo
} from '../../core/models/security.models';

@Component({
  selector: 'app-simulation-console',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="space-y-6">
      <!-- Title & Banner -->
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <div class="flex items-center gap-2">
            <span class="w-3 h-3 rounded-full bg-blue-600 inline-block animate-pulse"></span>
            <h1 class="text-2xl font-bold tracking-tight text-slate-900">SentinelAI Live Pipeline Console</h1>
          </div>
          <p class="text-sm text-slate-600 mt-1">
            Real-time visual monitoring of the 9-stage AI alert triage, feature extraction, and automated threat prioritization pipeline.
          </p>
        </div>

        <div class="flex items-center gap-3">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
            <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
            PIPELINE ENGINE: ACTIVE
          </span>
          <span
            class="px-3 py-1 rounded-md text-xs font-mono font-bold"
            [ngClass]="{
              'bg-blue-100 text-blue-800 border border-blue-300': simulationService.isRunning(),
              'bg-amber-100 text-amber-800 border border-amber-300': simulationService.isPaused(),
              'bg-slate-100 text-slate-700 border border-slate-200': simulationService.isIdle(),
              'bg-emerald-100 text-emerald-800 border border-emerald-300': simulationService.isCompleted()
            }"
          >
            ENGINE STATUS: {{ simulationService.status() | uppercase }}
          </span>
        </div>
      </div>

      <!-- A. STREAM CONTROL PANEL -->
      <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <!-- Main Action Buttons -->
          <div class="flex flex-wrap items-center gap-2">
            <!-- Start / Resume Button -->
            <button
              *ngIf="!simulationService.isRunning()"
              (click)="simulationService.startSimulation()"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-colors"
            >
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              <span>{{ simulationService.isPaused() ? 'Resume Stream' : 'Start Stream Ingestion' }}</span>
            </button>

            <!-- Pause Button -->
            <button
              *ngIf="simulationService.isRunning()"
              (click)="simulationService.pauseSimulation()"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-sm transition-colors"
            >
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16"/>
                <rect x="14" y="4" width="4" height="16"/>
              </svg>
              <span>Pause Stream</span>
            </button>

            <!-- Stop Button -->
            <button
              [disabled]="simulationService.isIdle() || simulationService.isCompleted()"
              (click)="simulationService.stopSimulation()"
              class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-rose-50 text-slate-700 hover:text-rose-700 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold transition-colors"
            >
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="4" width="16" height="16"/></svg>
              <span>Stop</span>
            </button>

            <!-- Reset Button -->
            <button
              (click)="simulationService.resetSimulation()"
              class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-colors"
            >
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
              <span>Reset</span>
            </button>
          </div>

          <!-- Progress Bar & Elapsed Duration -->
          <div class="flex items-center gap-4 text-xs font-medium text-slate-600">
            <div class="flex items-center gap-2 min-w-[200px]">
              <div class="flex-1 bg-slate-100 rounded-full h-2.5 overflow-hidden border border-slate-200">
                <div
                  class="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                  [style.width.%]="simulationService.progressPercentage()"
                ></div>
              </div>
              <span class="font-mono font-bold text-slate-900 w-10 text-right">
                {{ simulationService.progressPercentage() }}%
              </span>
            </div>

            <div class="hidden sm:flex items-center gap-1.5 font-mono text-slate-500 pl-3 border-l border-slate-200">
              <svg class="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>Elapsed: {{ simulationService.simulationDurationSeconds() }}s</span>
            </div>
          </div>
        </div>

        <!-- Configuration Settings Row -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-slate-100 text-xs">
          <!-- 1. Scenario Selection -->
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Threat Pattern Profile:</label>
            <select
              [ngModel]="simulationService.selectedScenario()"
              (ngModelChange)="simulationService.setScenario($event)"
              [disabled]="simulationService.isRunning()"
              class="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-800 font-medium focus:outline-none focus:border-blue-500 disabled:opacity-60"
            >
              <option value="Brute Force Attack">Profile 1: Distributed Brute Force Attack</option>
              <option value="Normal Network Activity">Profile 2: Enterprise Baseline Operations (FP Suppression)</option>
              <option value="Mixed Attack Scenario">Profile 3: Multi-Stage Threat Correlation (APT)</option>
              <option value="Port Scanning">Profile 4: Horizontal Port Sweep Reconnaissance</option>
              <option value="Suspicious Data Transfer">Profile 5: Anomalous Data Exfiltration</option>
              <option value="Unusual Login Behaviour">Profile 6: Impossible Travel & Credential Anomaly</option>
            </select>
          </div>

          <!-- 2. Generation Speed -->
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Stream Cadence:</label>
            <div class="flex items-center gap-1">
              <button
                *ngFor="let spd of speeds"
                (click)="simulationService.setSpeed(spd)"
                [ngClass]="simulationService.selectedSpeed() === spd ? 'bg-blue-600 text-white font-bold' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'"
                class="flex-1 py-1.5 rounded-md text-xs font-medium transition-colors"
              >
                {{ spd }}
              </button>
            </div>
          </div>

          <!-- 3. Target Number of Events -->
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Stream Buffer Size:</label>
            <div class="flex items-center gap-1">
              <button
                *ngFor="let cnt of [10, 25, 50, 100]"
                (click)="simulationService.setTargetEvents(cnt)"
                [disabled]="simulationService.isRunning()"
                [ngClass]="simulationService.selectedTargetEvents() === cnt ? 'bg-blue-600 text-white font-bold' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-60'"
                class="flex-1 py-1.5 rounded-md text-xs font-mono font-medium transition-colors"
              >
                {{ cnt }}
              </button>
            </div>
          </div>

          <!-- 4. Dataset Source -->
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Telemetry Sensor Feed:</label>
            <select
              [ngModel]="simulationService.selectedDatasetSource()"
              (ngModelChange)="simulationService.setDatasetSource($event)"
              [disabled]="simulationService.isRunning()"
              class="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-800 font-medium focus:outline-none focus:border-blue-500 disabled:opacity-60"
            >
              <option value="CICIDS2017">CICIDS2017 Benchmark Feed</option>
              <option value="UNSW-NB15">UNSW-NB15 Security Stream</option>
              <option value="Synthetic Events">Enterprise Core SOC Telemetry</option>
            </select>
          </div>
        </div>
      </div>

      <!-- B. VISUAL PROCESSING PIPELINE (9 CONNECTED STAGES) -->
      <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h2 class="text-base font-semibold text-slate-900">AI Event Processing Pipeline (9 Stages)</h2>
            <p class="text-xs text-slate-500">Live visualization of event ingestion, feature extraction, anomaly evaluation, and prioritization</p>
          </div>
          <span class="text-xs text-slate-400 font-mono hidden md:inline">
            Active: Stage {{ simulationService.currentStageId() }} of 9
          </span>
        </div>

        <!-- Horizontal Pipeline Grid -->
        <div class="overflow-x-auto pb-2">
          <div class="flex items-center justify-between min-w-[980px] gap-2">
            <ng-container *ngFor="let stage of simulationService.pipelineStages(); let idx = index; let last = last">
              <!-- Stage Card -->
              <div
                class="flex-1 min-w-[95px] p-2.5 rounded-lg border text-center transition-all duration-200 relative flex flex-col justify-between"
                [ngClass]="{
                  'bg-blue-50/80 border-blue-500 shadow-sm ring-2 ring-blue-500/20 scale-102': stage.status === 'active',
                  'bg-emerald-50/50 border-emerald-300': stage.status === 'completed',
                  'bg-slate-50 border-slate-200 opacity-80': stage.status === 'idle'
                }"
              >
                <!-- Stage Number & Count Badge -->
                <div class="flex items-center justify-between text-[10px] mb-1">
                  <span
                    class="w-4 h-4 rounded-full flex items-center justify-center font-bold text-[10px]"
                    [ngClass]="{
                      'bg-blue-600 text-white': stage.status === 'active',
                      'bg-emerald-600 text-white': stage.status === 'completed',
                      'bg-slate-300 text-slate-700': stage.status === 'idle'
                    }"
                  >
                    {{ stage.id }}
                  </span>
                  <span class="font-mono font-bold text-slate-700 bg-white/80 px-1 rounded border border-slate-200">
                    {{ stage.processedCount }}
                  </span>
                </div>

                <!-- Stage Name -->
                <div class="font-bold text-[11px] text-slate-800 leading-tight my-1 truncate" [title]="stage.name">
                  {{ stage.shortName }}
                </div>

                <!-- Status indicator -->
                <div class="mt-1 flex items-center justify-center gap-1 text-[10px] font-semibold uppercase">
                  <span
                    *ngIf="stage.status === 'active'"
                    class="inline-flex items-center gap-1 text-blue-700"
                  >
                    <span class="w-1.5 h-1.5 rounded-full bg-blue-600 animate-ping"></span>
                    Running
                  </span>
                  <span *ngIf="stage.status === 'completed'" class="text-emerald-700">✓ Done</span>
                  <span *ngIf="stage.status === 'idle'" class="text-slate-400">Standby</span>
                </div>
              </div>

              <!-- Connecting Animated Line / Arrow between stages -->
              <div *ngIf="!last" class="flex items-center justify-center w-6 text-slate-300 flex-shrink-0">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <line x1="5" y1="12" x2="19" y2="12" [ngClass]="{ 'text-blue-600 flow-anim': stage.status === 'active' }"/>
                  <polyline points="12 5 19 12 12 19" [ngClass]="{ 'text-blue-600': stage.status === 'active' }"/>
                </svg>
              </div>
            </ng-container>
          </div>
        </div>
      </div>

      <!-- C & D: LIVE EVENT STREAM & AI DECISION PANEL -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <!-- Live Event Stream Table (Left 7 Cols) -->
        <div class="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[520px]">
          <div class="p-4 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="relative flex h-2 w-2">
                <span *ngIf="simulationService.isRunning()" class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-700">Live Ingested Event Feed</h3>
            </div>
            <span class="text-[11px] text-slate-500 font-mono">
              {{ simulationService.liveEventsFeed().length }} processed
            </span>
          </div>

          <div class="overflow-y-auto flex-1">
            <table class="w-full text-left text-xs text-slate-700">
              <thead class="bg-slate-50/90 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider text-[10px] sticky top-0 z-10">
                <tr>
                  <th class="py-2.5 px-3">Event ID</th>
                  <th class="py-2.5 px-3">Time</th>
                  <th class="py-2.5 px-3">Endpoints</th>
                  <th class="py-2.5 px-3">Event Description</th>
                  <th class="py-2.5 px-3">AI Classification</th>
                  <th class="py-2.5 px-3 text-right">Risk</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 font-sans">
                <tr
                  *ngFor="let evt of simulationService.liveEventsFeed()"
                  (click)="simulationService.selectEventForInspection(evt)"
                  class="hover:bg-slate-50 cursor-pointer transition-colors"
                  [ngClass]="{ 'bg-blue-50/60 font-semibold': simulationService.activeInspectedEvent()?.id === evt.id }"
                >
                  <td class="py-2.5 px-3 font-mono font-bold text-blue-700 whitespace-nowrap">
                    {{ evt.id }}
                  </td>
                  <td class="py-2.5 px-3 font-mono text-slate-500 whitespace-nowrap text-[11px]">
                    {{ evt.timestamp }}
                  </td>
                  <td class="py-2.5 px-3 font-mono text-[11px] whitespace-nowrap">
                    <span class="text-slate-800">{{ evt.sourceIp }}</span>
                    <span class="text-slate-400"> → </span>
                    <span class="text-slate-600">{{ evt.destinationIp }}</span>
                  </td>
                  <td class="py-2.5 px-3 text-slate-800 max-w-xs truncate" [title]="evt.eventType">
                    {{ evt.eventType }}
                  </td>
                  <td class="py-2.5 px-3 whitespace-nowrap">
                    <span
                      class="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold"
                      [ngClass]="{
                        'bg-emerald-100 text-emerald-800 border border-emerald-200': evt.aiClassification === 'Likely False Positive',
                        'bg-rose-100 text-rose-800 border border-rose-200': evt.aiClassification === 'Potential Threat',
                        'bg-amber-100 text-amber-800 border border-amber-200': evt.aiClassification === 'Requires Investigation'
                      }"
                    >
                      {{ evt.aiClassification }}
                    </span>
                  </td>
                  <td class="py-2.5 px-3 text-right font-mono font-bold whitespace-nowrap text-[11px]" [ngClass]="evt.riskLevel === 'Critical' ? 'text-rose-600' : (evt.riskLevel === 'High' ? 'text-amber-600' : 'text-slate-600')">
                    {{ evt.finalRiskScore }}
                  </td>
                </tr>

                <tr *ngIf="simulationService.liveEventsFeed().length === 0">
                  <td colspan="6" class="py-16 text-center text-slate-400">
                    <div class="flex flex-col items-center justify-center gap-2">
                      <svg class="w-8 h-8 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <polygon points="5 3 19 12 5 21 5 3"/>
                      </svg>
                      <p class="text-xs font-medium">Pipeline idle. Click "Start Simulation" to stream events.</p>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- D. AI DECISION PANEL (Right 5 Cols) -->
        <div class="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between h-[520px]">
          <div>
            <div class="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
              <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-700">Real-Time AI Decision Panel</h3>
              <span class="text-[10px] px-2 py-0.5 bg-slate-100 rounded text-slate-600 font-medium font-mono">Live Model Inference</span>
            </div>

            <!-- If inspected event exists -->
            <div *ngIf="simulationService.activeInspectedEvent() as evt; else noInspectedTpl" class="space-y-4">
              <!-- Event Header -->
              <div class="flex items-start justify-between">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="font-mono text-sm font-bold text-blue-700">{{ evt.id }}</span>
                    <span class="text-xs font-mono text-slate-500">{{ evt.timestamp }}</span>
                  </div>
                  <h4 class="text-xs font-semibold text-slate-900 mt-0.5">{{ evt.eventType }}</h4>
                </div>

                <span
                  class="px-2.5 py-1 rounded-full text-xs font-bold"
                  [ngClass]="{
                    'bg-rose-100 text-rose-800 border border-rose-300': evt.aiClassification === 'Potential Threat',
                    'bg-emerald-100 text-emerald-800 border border-emerald-300': evt.aiClassification === 'Likely False Positive',
                    'bg-amber-100 text-amber-800 border border-amber-300': evt.aiClassification === 'Requires Investigation'
                  }"
                >
                  {{ evt.aiClassification }}
                </span>
              </div>

              <!-- 4 Diagnostic Metric Bars -->
              <div class="space-y-2.5 bg-slate-50 p-3.5 rounded-lg border border-slate-100 text-xs">
                <div>
                  <div class="flex justify-between text-[11px] font-semibold text-slate-700 mb-0.5">
                    <span>Threat Probability</span>
                    <span class="font-mono text-blue-700 font-bold">{{ evt.threatProbability }}%</span>
                  </div>
                  <div class="w-full bg-slate-200 rounded-full h-1.5">
                    <div class="bg-blue-600 h-1.5 rounded-full" [style.width.%]="evt.threatProbability"></div>
                  </div>
                </div>

                <div>
                  <div class="flex justify-between text-[11px] font-semibold text-slate-700 mb-0.5">
                    <span>Anomaly Score (Isolation Forest)</span>
                    <span class="font-mono text-purple-700 font-bold">{{ evt.anomalyScore }}%</span>
                  </div>
                  <div class="w-full bg-slate-200 rounded-full h-1.5">
                    <div class="bg-purple-600 h-1.5 rounded-full" [style.width.%]="evt.anomalyScore"></div>
                  </div>
                </div>

                <div>
                  <div class="flex justify-between text-[11px] font-semibold text-slate-700 mb-0.5">
                    <span>Behavioural Risk (Baseline Drift)</span>
                    <span class="font-mono text-amber-700 font-bold">{{ evt.behaviouralRisk }}%</span>
                  </div>
                  <div class="w-full bg-slate-200 rounded-full h-1.5">
                    <div class="bg-amber-500 h-1.5 rounded-full" [style.width.%]="evt.behaviouralRisk"></div>
                  </div>
                </div>

                <div class="pt-1 border-t border-slate-200">
                  <div class="flex justify-between text-xs font-bold text-slate-900 mb-0.5">
                    <span>Final Risk Score</span>
                    <span class="font-mono text-base font-extrabold" [ngClass]="evt.finalRiskScore >= 70 ? 'text-rose-600' : (evt.finalRiskScore >= 40 ? 'text-amber-600' : 'text-emerald-600')">
                      {{ evt.finalRiskScore }}/100
                    </span>
                  </div>
                  <div class="w-full bg-slate-200 rounded-full h-2">
                    <div
                      class="h-2 rounded-full"
                      [ngClass]="evt.finalRiskScore >= 70 ? 'bg-rose-600' : (evt.finalRiskScore >= 40 ? 'bg-amber-500' : 'bg-emerald-500')"
                      [style.width.%]="evt.finalRiskScore"
                    ></div>
                  </div>
                </div>
              </div>

              <!-- Recommendation & Reason -->
              <div class="space-y-2">
                <div class="text-xs">
                  <span class="font-semibold text-slate-700">Recommended Action:</span>
                  <span
                    class="ml-2 font-bold px-2 py-0.5 rounded text-[11px]"
                    [ngClass]="{
                      'bg-rose-50 text-rose-700 border border-rose-200': evt.aiClassification === 'Potential Threat',
                      'bg-emerald-50 text-emerald-700 border border-emerald-200': evt.aiClassification === 'Likely False Positive',
                      'bg-amber-50 text-amber-700 border border-amber-200': evt.aiClassification === 'Requires Investigation'
                    }"
                  >
                    {{ evt.aiClassification === 'Potential Threat' ? 'Immediate Containment & Incident Escalation' : (evt.aiClassification === 'Likely False Positive' ? 'Auto-Dismiss & Suppress Alert Noise' : 'Manual Triage Required') }}
                  </span>
                </div>

                <div class="p-3 rounded-lg bg-blue-50/70 border border-blue-200 text-xs">
                  <span class="font-semibold text-blue-900 block mb-0.5">Model Reason:</span>
                  <p class="text-slate-800 leading-relaxed">{{ evt.reason }}</p>
                </div>
              </div>
            </div>

            <ng-template #noInspectedTpl>
              <div class="py-24 text-center text-slate-400">
                <p class="text-xs font-medium">Select an event from the feed to inspect AI decision factors.</p>
              </div>
            </ng-template>
          </div>

          <!-- Bottom Footer Note -->
          <div class="pt-3 border-t border-slate-100 text-[10px] text-slate-400 text-center">
            SentinelAI Multi-Stage Decision Engine • High-Throughput Pipeline Inference
          </div>
        </div>
      </div>

      <!-- E. STREAM PROCESSING SUMMARY MODAL / CALLOUT (When Completed) -->
      <div *ngIf="simulationService.simulationSummary() as sum" class="bg-white p-6 rounded-xl border border-emerald-200 shadow-md">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div class="flex items-center gap-2">
              <span class="w-3 h-3 rounded-full bg-emerald-500"></span>
              <h3 class="text-lg font-bold text-slate-900">Telemetry Stream Processing Summary</h3>
            </div>
            <p class="text-xs text-slate-600 mt-0.5">
              Automated analysis completed for profile: <strong>{{ simulationService.selectedScenario() }}</strong>
            </p>
          </div>

          <div class="flex items-center gap-3">
            <a
              routerLink="/alerts"
              class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors shadow-xs"
            >
              Investigate Ingested Alerts in SOC Queue →
            </a>
            <a
              routerLink="/overview"
              class="px-3.5 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
            >
              View Updated Dashboard
            </a>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pt-4 text-center">
          <div class="p-3 rounded-lg bg-slate-50 border border-slate-100">
            <span class="text-[11px] font-semibold text-slate-500 uppercase block">Total Generated</span>
            <span class="text-xl font-bold font-mono text-slate-900 mt-1 block">{{ sum.totalGenerated }}</span>
          </div>

          <div class="p-3 rounded-lg bg-slate-50 border border-slate-100">
            <span class="text-[11px] font-semibold text-slate-500 uppercase block">Processed Stages</span>
            <span class="text-xl font-bold font-mono text-blue-600 mt-1 block">{{ sum.totalProcessed }}</span>
          </div>

          <div class="p-3 rounded-lg bg-emerald-50/60 border border-emerald-100">
            <span class="text-[11px] font-semibold text-emerald-800 uppercase block">False Positives Filtered</span>
            <span class="text-xl font-bold font-mono text-emerald-700 mt-1 block">{{ sum.likelyFalsePositives }}</span>
          </div>

          <div class="p-3 rounded-lg bg-rose-50/60 border border-rose-100">
            <span class="text-[11px] font-semibold text-rose-800 uppercase block">Potential Threats</span>
            <span class="text-xl font-bold font-mono text-rose-700 mt-1 block">{{ sum.potentialThreats }}</span>
          </div>

          <div class="p-3 rounded-lg bg-amber-50/60 border border-amber-100">
            <span class="text-[11px] font-semibold text-amber-800 uppercase block">Needs Investigation</span>
            <span class="text-xl font-bold font-mono text-amber-700 mt-1 block">{{ sum.requiresInvestigation }}</span>
          </div>

          <div class="p-3 rounded-lg bg-slate-50 border border-slate-100">
            <span class="text-[11px] font-semibold text-slate-500 uppercase block">Duration</span>
            <span class="text-xl font-bold font-mono text-slate-800 mt-1 block">{{ sum.durationSeconds }}s</span>
          </div>
        </div>
      </div>
    </div>
  `
})
export class SimulationConsoleComponent {
  public simulationService = inject(SimulationService);
  public speeds: SimulationSpeed[] = ['Slow', 'Normal', 'Fast'];
}

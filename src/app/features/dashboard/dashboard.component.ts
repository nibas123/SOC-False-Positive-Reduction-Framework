import { Component, inject, OnInit, AfterViewInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { DashboardService } from '../../core/services/dashboard.service';
import { MockAlertService } from '../../core/services/mock-alert.service';
import { MockIncidentService } from '../../core/services/mock-incident.service';
import { SecurityAlert, RiskLevel, AIClassification } from '../../core/models/security.models';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="space-y-6">
      <!-- Title & Subtitle Section -->
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 class="text-2xl font-bold tracking-tight text-slate-900">Security Operations Overview</h1>
          <p class="text-sm text-slate-600 mt-1">
            Monitor, analyze, and prioritize security events using AI-driven intelligence.
          </p>
        </div>
        <div class="flex items-center gap-3">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium">
            <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
            INGESTION ENGINE: ACTIVE • REAL-TIME TELEMETRY
          </span>
          <a
            routerLink="/simulation"
            class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors shadow-sm"
          >
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polygon points="5 3 19 12 5 21 5 3"/>
            </svg>
            Live Pipeline Stream
          </a>
        </div>
      </div>

      <!-- KPI Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <!-- Card 1: Total Security Alerts -->
        <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm transition-all hover:border-slate-300">
          <div class="flex items-center justify-between text-slate-500 mb-2">
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">Total Security Alerts</span>
            <div class="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="text-2xl font-bold text-slate-900 font-mono">{{ dashboardService.totalAlerts() | number }}</span>
            <span class="text-xs text-slate-500 font-medium">ingested</span>
          </div>
          <div class="mt-3 flex items-center gap-1.5 text-xs text-slate-600">
            <span class="inline-flex items-center text-emerald-600 font-semibold">
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 15-6-6-6 6"/></svg>
              +4.2%
            </span>
            <span class="text-slate-500">vs historical baseline</span>
          </div>
        </div>

        <!-- Card 2: Likely False Positives -->
        <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm transition-all hover:border-slate-300">
          <div class="flex items-center justify-between text-slate-500 mb-2">
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">Likely False Positives</span>
            <div class="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="text-2xl font-bold text-emerald-600 font-mono">{{ dashboardService.likelyFalsePositives() | number }}</span>
            <span class="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              {{ dashboardService.fpReductionRate() }}% Filtered
            </span>
          </div>
          <div class="mt-3 flex items-center gap-1.5 text-xs text-slate-600">
            <span class="text-slate-700 font-medium">Auto-suppressed benign noise</span>
          </div>
        </div>

        <!-- Card 3: Potential Threats -->
        <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm transition-all hover:border-slate-300">
          <div class="flex items-center justify-between text-slate-500 mb-2">
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">Potential Threats</span>
            <div class="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center text-rose-600">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" x2="12" y1="8" y2="12"/>
                <line x1="12" x2="12.01" y1="16" y2="16"/>
              </svg>
            </div>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="text-2xl font-bold text-rose-600 font-mono">{{ dashboardService.potentialThreats() | number }}</span>
            <span class="text-xs text-rose-700 font-semibold px-1.5 py-0.5 bg-rose-50 rounded border border-rose-200">
              High Priority
            </span>
          </div>
          <div class="mt-3 flex items-center gap-1.5 text-xs text-slate-600">
            <span class="text-rose-600 font-semibold">2.4%</span>
            <span class="text-slate-500">of total ingest volume</span>
          </div>
        </div>

        <!-- Card 4: Correlated Incidents -->
        <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm transition-all hover:border-slate-300">
          <div class="flex items-center justify-between text-slate-500 mb-2">
            <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">Correlated Incidents</span>
            <div class="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
              </svg>
            </div>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="text-2xl font-bold text-amber-600 font-mono">{{ dashboardService.correlatedIncidents() }}</span>
            <span class="text-xs text-slate-500 font-medium">active cases</span>
          </div>
          <div class="mt-3 flex items-center gap-1.5 text-xs text-slate-600">
            <span class="font-semibold text-slate-800">3 Critical</span>
            <span class="text-slate-500">require immediate triage</span>
          </div>
        </div>
      </div>

      <!-- Charts Row -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Chart 1: Security Alert Trends (Span 2 cols on large) -->
        <div class="lg:col-span-2 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h2 class="text-base font-semibold text-slate-900">Security Alert Trends – Last 7 Days</h2>
              <p class="text-xs text-slate-500">Comparison of raw telemetry volume vs. AI-filtered actionable alerts</p>
            </div>
            <div class="flex items-center gap-3 text-xs font-medium">
              <span class="flex items-center gap-1.5 text-slate-600">
                <span class="w-3 h-3 rounded bg-slate-300 inline-block"></span> Raw Ingested
              </span>
              <span class="flex items-center gap-1.5 text-blue-700 font-semibold">
                <span class="w-3 h-3 rounded bg-blue-600 inline-block"></span> AI Prioritized
              </span>
            </div>
          </div>
          <div class="h-64 relative">
            <canvas #trendChartCanvas></canvas>
          </div>
        </div>

        <!-- Chart 2 & 3: Risk & Classification Breakdown -->
        <div class="space-y-6">
          <!-- Risk Distribution Card -->
          <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div class="flex items-center justify-between mb-3">
              <h2 class="text-sm font-semibold text-slate-900">Risk Distribution</h2>
              <span class="text-[11px] font-mono text-slate-500">Severity Breakdown</span>
            </div>
            <div class="h-40 relative">
              <canvas #riskChartCanvas></canvas>
            </div>
            <div class="grid grid-cols-4 gap-2 pt-3 border-t border-slate-100 text-center text-xs">
              <div>
                <span class="block text-[11px] font-medium text-rose-600">Critical</span>
                <span class="font-mono font-bold text-slate-800">{{ dashboardService.metrics().riskDistribution.critical }}</span>
              </div>
              <div>
                <span class="block text-[11px] font-medium text-amber-600">High</span>
                <span class="font-mono font-bold text-slate-800">{{ dashboardService.metrics().riskDistribution.high }}</span>
              </div>
              <div>
                <span class="block text-[11px] font-medium text-blue-600">Medium</span>
                <span class="font-mono font-bold text-slate-800">{{ dashboardService.metrics().riskDistribution.medium }}</span>
              </div>
              <div>
                <span class="block text-[11px] font-medium text-emerald-600">Low</span>
                <span class="font-mono font-bold text-slate-800">{{ dashboardService.metrics().riskDistribution.low }}</span>
              </div>
            </div>
          </div>

          <!-- Alert Classification Card -->
          <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div class="flex items-center justify-between mb-2">
              <h2 class="text-sm font-semibold text-slate-900">AI Alert Classification</h2>
              <span class="text-[11px] text-slate-500">Triage Outcomes</span>
            </div>
            <div class="space-y-2.5 pt-1">
              <div>
                <div class="flex justify-between text-xs font-medium mb-1">
                  <span class="text-slate-700">Likely False Positive</span>
                  <span class="font-mono font-semibold text-emerald-700">{{ dashboardService.likelyFalsePositives() | number }}</span>
                </div>
                <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div class="bg-emerald-500 h-2 rounded-full" [style.width.%]="dashboardService.fpReductionRate()"></div>
                </div>
              </div>

              <div>
                <div class="flex justify-between text-xs font-medium mb-1">
                  <span class="text-slate-700">Requires Investigation</span>
                  <span class="font-mono font-semibold text-amber-700">{{ dashboardService.metrics().classificationCounts.requiresInvestigation | number }}</span>
                </div>
                <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div class="bg-amber-500 h-2 rounded-full" style="width: 26.1%"></div>
                </div>
              </div>

              <div>
                <div class="flex justify-between text-xs font-medium mb-1">
                  <span class="text-slate-700">Potential Threat</span>
                  <span class="font-mono font-semibold text-rose-700">{{ dashboardService.potentialThreats() | number }}</span>
                </div>
                <div class="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div class="bg-rose-500 h-2 rounded-full" style="width: 2.4%"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Critical Incidents Highlight Section -->
      <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h2 class="text-base font-semibold text-slate-900">High-Priority Security Incidents</h2>
            <p class="text-xs text-slate-500">Correlated multi-alert sequences requiring analyst intervention</p>
          </div>
          <a
            routerLink="/incidents"
            class="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors inline-flex items-center gap-1"
          >
            View All Incidents
            <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            *ngFor="let inc of incidentService.incidents().slice(0, 3)"
            class="p-4 rounded-lg border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-slate-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center justify-between mb-2">
                <span class="font-mono text-xs font-bold text-blue-700">{{ inc.id }}</span>
                <span
                  class="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full"
                  [ngClass]="{
                    'bg-rose-100 text-rose-700 border border-rose-200': inc.severity === 'Critical',
                    'bg-amber-100 text-amber-700 border border-amber-200': inc.severity === 'High',
                    'bg-blue-100 text-blue-700 border border-blue-200': inc.severity === 'Medium'
                  }"
                >
                  {{ inc.severity }}
                </span>
              </div>
              <h3 class="text-xs font-semibold text-slate-900 line-clamp-1 leading-snug">{{ inc.title }}</h3>
              <p class="text-[11px] text-slate-600 line-clamp-2 mt-1 leading-relaxed">{{ inc.summary }}</p>
            </div>

            <div class="mt-3 pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
              <span class="font-medium text-slate-700">{{ inc.correlatedAlertCount }} alerts correlated</span>
              <a [routerLink]="['/incidents']" class="text-blue-600 font-semibold hover:underline">Review Incident →</a>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Security Alerts Table Section -->
      <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <!-- Table Header & Filter Bar -->
        <div class="p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 class="text-base font-semibold text-slate-900">Recent Security Alerts</h2>
            <p class="text-xs text-slate-500">Live operational alerts triaged by SentinelAI</p>
          </div>

          <!-- Controls -->
          <div class="flex flex-wrap items-center gap-2.5">
            <!-- Search -->
            <div class="relative">
              <input
                type="text"
                [(ngModel)]="searchQuery"
                (ngModelChange)="onFilterChange()"
                placeholder="Search alert, IP, ID..."
                class="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-blue-500 w-48 transition-all"
              />
              <svg class="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
              </svg>
            </div>

            <!-- Risk Filter -->
            <select
              [(ngModel)]="selectedRiskFilter"
              (ngModelChange)="onFilterChange()"
              class="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 focus:outline-none focus:border-blue-500"
            >
              <option value="ALL">All Risk Levels</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <!-- Classification Filter -->
            <select
              [(ngModel)]="selectedClassificationFilter"
              (ngModelChange)="onFilterChange()"
              class="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 focus:outline-none focus:border-blue-500"
            >
              <option value="ALL">All Classifications</option>
              <option value="Likely False Positive">Likely False Positive</option>
              <option value="Potential Threat">Potential Threat</option>
              <option value="Requires Investigation">Requires Investigation</option>
            </select>
          </div>
        </div>

        <!-- Table -->
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs text-slate-700">
            <thead class="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
              <tr>
                <th class="py-3 px-4">Alert ID</th>
                <th class="py-3 px-4">Alert Name</th>
                <th class="py-3 px-4">Source IP</th>
                <th class="py-3 px-4">Destination IP</th>
                <th class="py-3 px-4">Detection Type</th>
                <th class="py-3 px-4">AI Classification</th>
                <th class="py-3 px-4">Risk Level</th>
                <th class="py-3 px-4">Timestamp</th>
                <th class="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr *ngFor="let alert of paginatedAlerts" class="hover:bg-slate-50/60 transition-colors">
                <!-- ID -->
                <td class="py-3 px-4 font-mono font-semibold text-blue-600 whitespace-nowrap">
                  {{ alert.id }}
                </td>

                <!-- Name -->
                <td class="py-3 px-4 font-medium text-slate-900 max-w-xs truncate" [title]="alert.name">
                  {{ alert.name }}
                </td>

                <!-- Source IP -->
                <td class="py-3 px-4 font-mono text-slate-600 whitespace-nowrap">
                  {{ alert.sourceIp }}
                </td>

                <!-- Destination IP -->
                <td class="py-3 px-4 font-mono text-slate-600 whitespace-nowrap">
                  {{ alert.destinationIp }}
                </td>

                <!-- Detection Type -->
                <td class="py-3 px-4 text-slate-600 whitespace-nowrap">
                  <span class="inline-block px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px]">
                    {{ alert.detectionType }}
                  </span>
                </td>

                <!-- AI Classification -->
                <td class="py-3 px-4 whitespace-nowrap">
                  <span
                    class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold"
                    [ngClass]="{
                      'bg-emerald-100 text-emerald-800 border border-emerald-200': alert.aiClassification === 'Likely False Positive',
                      'bg-rose-100 text-rose-800 border border-rose-200': alert.aiClassification === 'Potential Threat',
                      'bg-amber-100 text-amber-800 border border-amber-200': alert.aiClassification === 'Requires Investigation'
                    }"
                  >
                    <span
                      class="w-1.5 h-1.5 rounded-full"
                      [ngClass]="{
                        'bg-emerald-500': alert.aiClassification === 'Likely False Positive',
                        'bg-rose-500': alert.aiClassification === 'Potential Threat',
                        'bg-amber-500': alert.aiClassification === 'Requires Investigation'
                      }"
                    ></span>
                    {{ alert.aiClassification }}
                  </span>
                </td>

                <!-- Risk Level -->
                <td class="py-3 px-4 whitespace-nowrap">
                  <span
                    class="font-semibold text-[11px]"
                    [ngClass]="{
                      'text-rose-600 font-bold': alert.riskLevel === 'Critical',
                      'text-amber-600': alert.riskLevel === 'High',
                      'text-blue-600': alert.riskLevel === 'Medium',
                      'text-slate-500': alert.riskLevel === 'Low'
                    }"
                  >
                    {{ alert.riskLevel }} ({{ alert.finalRiskScore }})
                  </span>
                </td>

                <!-- Timestamp -->
                <td class="py-3 px-4 font-mono text-slate-500 whitespace-nowrap text-[11px]">
                  {{ alert.timestamp }}
                </td>

                <!-- Action -->
                <td class="py-3 px-4 text-right whitespace-nowrap">
                  <button
                    (click)="investigateAlert(alert.id)"
                    class="px-2.5 py-1 rounded bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-600 hover:text-white transition-colors text-xs font-semibold"
                  >
                    Investigate
                  </button>
                </td>
              </tr>

              <tr *ngIf="paginatedAlerts.length === 0">
                <td colspan="9" class="py-8 text-center text-slate-400">
                  No alerts match your filter criteria.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination Controls -->
        <div class="p-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 bg-slate-50/50">
          <div>
            Showing <span class="font-semibold text-slate-800">{{ (currentPage - 1) * pageSize + 1 }}</span> to
            <span class="font-semibold text-slate-800">{{ Math.min(currentPage * pageSize, filteredAlerts.length) }}</span> of
            <span class="font-semibold text-slate-800">{{ filteredAlerts.length }}</span> alerts
          </div>

          <div class="flex items-center gap-1.5">
            <button
              [disabled]="currentPage === 1"
              (click)="currentPage = currentPage - 1; updatePagination()"
              class="px-2.5 py-1 rounded border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed font-medium"
            >
              Previous
            </button>
            <span class="px-2 font-mono font-medium text-slate-700">Page {{ currentPage }} of {{ totalPages }}</span>
            <button
              [disabled]="currentPage >= totalPages"
              (click)="currentPage = currentPage + 1; updatePagination()"
              class="px-2.5 py-1 rounded border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed font-medium"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit, AfterViewInit, OnDestroy {
  public dashboardService = inject(DashboardService);
  public alertService = inject(MockAlertService);
  public incidentService = inject(MockIncidentService);
  private router = inject(Router);

  @ViewChild('trendChartCanvas') trendChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('riskChartCanvas') riskChartRef!: ElementRef<HTMLCanvasElement>;

  private trendChart?: Chart;
  private riskChart?: Chart;

  public searchQuery = '';
  public selectedRiskFilter = 'ALL';
  public selectedClassificationFilter = 'ALL';

  public filteredAlerts: SecurityAlert[] = [];
  public paginatedAlerts: SecurityAlert[] = [];
  public currentPage = 1;
  public pageSize = 6;
  public totalPages = 1;
  public Math = Math;

  ngOnInit(): void {
    this.applyFilters();
  }

  ngAfterViewInit(): void {
    this.initTrendChart();
    this.initRiskChart();
  }

  ngOnDestroy(): void {
    this.trendChart?.destroy();
    this.riskChart?.destroy();
  }

  public onFilterChange(): void {
    this.currentPage = 1;
    this.applyFilters();
  }

  public applyFilters(): void {
    let list = this.alertService.alerts();

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase().trim();
      list = list.filter(a =>
        a.id.toLowerCase().includes(q) ||
        a.name.toLowerCase().includes(q) ||
        a.sourceIp.toLowerCase().includes(q) ||
        a.destinationIp.toLowerCase().includes(q)
      );
    }

    if (this.selectedRiskFilter !== 'ALL') {
      list = list.filter(a => a.riskLevel === this.selectedRiskFilter);
    }

    if (this.selectedClassificationFilter !== 'ALL') {
      list = list.filter(a => a.aiClassification === this.selectedClassificationFilter);
    }

    this.filteredAlerts = list;
    this.totalPages = Math.max(1, Math.ceil(this.filteredAlerts.length / this.pageSize));
    this.updatePagination();
  }

  public updatePagination(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    this.paginatedAlerts = this.filteredAlerts.slice(start, start + this.pageSize);
  }

  public investigateAlert(alertId: string): void {
    this.router.navigate(['/investigation'], { queryParams: { id: alertId } });
  }

  private initTrendChart(): void {
    if (!this.trendChartRef?.nativeElement) return;
    const ctx = this.trendChartRef.nativeElement.getContext('2d');
    if (!ctx) return;

    const data = this.dashboardService.metrics().alertsTrend;

    this.trendChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: data.dates,
        datasets: [
          {
            label: 'Raw Alerts Ingested',
            data: data.rawAlerts,
            borderColor: '#94A3B8',
            backgroundColor: 'rgba(148, 163, 184, 0.1)',
            fill: true,
            tension: 0.35,
            borderWidth: 2,
            pointRadius: 3
          },
          {
            label: 'AI-Prioritized Alerts',
            data: data.aiPrioritized,
            borderColor: '#2563EB',
            backgroundColor: 'rgba(37, 99, 235, 0.15)',
            fill: true,
            tension: 0.35,
            borderWidth: 2.5,
            pointRadius: 4,
            pointBackgroundColor: '#2563EB'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#0F172A',
            titleColor: '#F8FAFC',
            bodyColor: '#E2E8F0',
            padding: 10,
            cornerRadius: 6
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#64748B', font: { size: 11 } }
          },
          y: {
            grid: { color: '#F1F5F9' },
            ticks: { color: '#64748B', font: { size: 11 } }
          }
        }
      }
    });
  }

  private initRiskChart(): void {
    if (!this.riskChartRef?.nativeElement) return;
    const ctx = this.riskChartRef.nativeElement.getContext('2d');
    if (!ctx) return;

    const risk = this.dashboardService.metrics().riskDistribution;

    this.riskChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Critical', 'High', 'Medium', 'Low'],
        datasets: [
          {
            data: [risk.critical, risk.high, risk.medium, risk.low],
            backgroundColor: ['#E11D48', '#F59E0B', '#3B82F6', '#10B981'],
            borderWidth: 2,
            borderColor: '#FFFFFF'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#0F172A',
            padding: 8,
            cornerRadius: 6
          }
        },
        cutout: '72%'
      }
    });
  }
}

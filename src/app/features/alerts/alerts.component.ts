import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MockAlertService } from '../../core/services/mock-alert.service';
import { SecurityAlert, RiskLevel, AIClassification } from '../../core/models/security.models';

@Component({
  selector: 'app-alerts',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="space-y-6">
      <!-- Title & Header -->
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 class="text-2xl font-bold tracking-tight text-slate-900">Security Alert Management</h1>
          <p class="text-sm text-slate-600 mt-1">
            Enterprise alert triage catalog filtered by AI multi-stage classification.
          </p>
        </div>

        <div class="flex items-center gap-3">
          <span class="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-medium">
            Total Alerts: <strong class="text-slate-900 font-mono">{{ alertService.alerts().length }}</strong>
          </span>
          <a
            routerLink="/simulation"
            class="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-100 transition-colors inline-flex items-center gap-1.5"
          >
            <span>+ Stream Telemetry Batch</span>
          </a>
        </div>
      </div>

      <!-- Filters & Search Toolbar -->
      <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <!-- Search bar -->
        <div class="relative flex-1 min-w-[260px]">
          <input
            type="text"
            [(ngModel)]="searchQuery"
            (ngModelChange)="onFilterChange()"
            placeholder="Search by Alert Name, ID, or IP address..."
            class="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-blue-500 transition-all text-slate-800"
          />
          <svg class="w-4 h-4 text-slate-400 absolute left-3 top-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
        </div>

        <!-- Filter Dropdowns -->
        <div class="flex flex-wrap items-center gap-2.5">
          <!-- Risk Level Filter -->
          <div class="flex items-center gap-1.5">
            <label class="text-[11px] font-semibold text-slate-500 uppercase">Risk:</label>
            <select
              [(ngModel)]="selectedRiskFilter"
              (ngModelChange)="onFilterChange()"
              class="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 focus:outline-none focus:border-blue-500"
            >
              <option value="ALL">All Levels</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <!-- Classification Filter -->
          <div class="flex items-center gap-1.5">
            <label class="text-[11px] font-semibold text-slate-500 uppercase">AI Class:</label>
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

          <!-- Detection Type Filter -->
          <div class="flex items-center gap-1.5">
            <label class="text-[11px] font-semibold text-slate-500 uppercase">Detection:</label>
            <select
              [(ngModel)]="selectedDetectionFilter"
              (ngModelChange)="onFilterChange()"
              class="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 focus:outline-none focus:border-blue-500"
            >
              <option value="ALL">All Types</option>
              <option value="Behavioral Threshold">Behavioral Threshold</option>
              <option value="ML Anomaly">ML Anomaly</option>
              <option value="Signature Heuristic">Signature Heuristic</option>
              <option value="Rule-Based SIEM">Rule-Based SIEM</option>
              <option value="Threat Intel Match">Threat Intel Match</option>
              <option value="Simulated AI Pipeline">Simulated AI Pipeline</option>
            </select>
          </div>

          <!-- Sort Selector -->
          <div class="flex items-center gap-1.5">
            <label class="text-[11px] font-semibold text-slate-500 uppercase">Sort:</label>
            <select
              [(ngModel)]="selectedSort"
              (ngModelChange)="onFilterChange()"
              class="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 focus:outline-none focus:border-blue-500"
            >
              <option value="risk-desc">Risk Score (High to Low)</option>
              <option value="risk-asc">Risk Score (Low to High)</option>
              <option value="time-desc">Timestamp (Newest)</option>
              <option value="id-asc">Alert ID</option>
            </select>
          </div>

          <button
            (click)="resetFilters()"
            class="text-xs text-slate-500 hover:text-slate-800 px-2 py-1.5 font-medium underline"
          >
            Reset
          </button>
        </div>
      </div>

      <!-- Alerts Data Table -->
      <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs text-slate-700">
            <thead class="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
              <tr>
                <th class="py-3 px-4">Alert ID</th>
                <th class="py-3 px-4">Alert Name</th>
                <th class="py-3 px-4">Telemetry Endpoints</th>
                <th class="py-3 px-4">Detection Mechanism</th>
                <th class="py-3 px-4">AI Classification</th>
                <th class="py-3 px-4">Risk Level & Score</th>
                <th class="py-3 px-4">Timestamp</th>
                <th class="py-3 px-4">Status</th>
                <th class="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr *ngFor="let alert of paginatedAlerts" class="hover:bg-slate-50/80 transition-colors">
                <!-- ID -->
                <td class="py-3.5 px-4 font-mono font-bold text-blue-700 whitespace-nowrap">
                  {{ alert.id }}
                </td>

                <!-- Alert Name -->
                <td class="py-3.5 px-4 max-w-sm">
                  <div class="font-semibold text-slate-900 truncate" [title]="alert.name">{{ alert.name }}</div>
                  <div class="text-[11px] text-slate-500 truncate font-mono mt-0.5">{{ alert.detectionRule }}</div>
                </td>

                <!-- Endpoints -->
                <td class="py-3.5 px-4 whitespace-nowrap font-mono text-[11px]">
                  <div class="text-slate-800"><span class="text-slate-400">Src:</span> {{ alert.sourceIp }}</div>
                  <div class="text-slate-600"><span class="text-slate-400">Dst:</span> {{ alert.destinationIp }} ({{ alert.protocol }})</div>
                </td>

                <!-- Detection Type -->
                <td class="py-3.5 px-4 whitespace-nowrap">
                  <span class="inline-block px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-medium border border-slate-200">
                    {{ alert.detectionType }}
                  </span>
                </td>

                <!-- AI Classification -->
                <td class="py-3.5 px-4 whitespace-nowrap">
                  <span
                    class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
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

                <!-- Risk Score -->
                <td class="py-3.5 px-4 whitespace-nowrap">
                  <div class="flex items-center gap-2">
                    <span
                      class="font-semibold text-[11px]"
                      [ngClass]="{
                        'text-rose-600 font-bold': alert.riskLevel === 'Critical',
                        'text-amber-600': alert.riskLevel === 'High',
                        'text-blue-600': alert.riskLevel === 'Medium',
                        'text-slate-500': alert.riskLevel === 'Low'
                      }"
                    >
                      {{ alert.riskLevel }}
                    </span>
                    <span class="font-mono font-bold text-xs bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 text-slate-800">
                      {{ alert.finalRiskScore }}/100
                    </span>
                  </div>
                </td>

                <!-- Timestamp -->
                <td class="py-3.5 px-4 font-mono text-slate-500 text-[11px] whitespace-nowrap">
                  {{ alert.timestamp }}
                </td>

                <!-- Status -->
                <td class="py-3.5 px-4 whitespace-nowrap">
                  <span
                    class="text-[11px] font-medium px-2 py-0.5 rounded"
                    [ngClass]="{
                      'bg-slate-100 text-slate-600': alert.status === 'New',
                      'bg-blue-50 text-blue-700': alert.status === 'Under Investigation',
                      'bg-rose-50 text-rose-700 font-semibold': alert.status === 'Confirmed Threat',
                      'bg-emerald-50 text-emerald-700': alert.status === 'Dismissed (False Positive)',
                      'bg-purple-50 text-purple-700 font-semibold': alert.status === 'Escalated'
                    }"
                  >
                    {{ alert.status }}
                  </span>
                </td>

                <!-- Action Button -->
                <td class="py-3.5 px-4 text-right whitespace-nowrap">
                  <button
                    (click)="openInvestigation(alert.id)"
                    class="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-600 hover:text-white transition-colors text-xs font-semibold shadow-xs"
                  >
                    Investigate →
                  </button>
                </td>
              </tr>

              <tr *ngIf="paginatedAlerts.length === 0">
                <td colspan="9" class="py-12 text-center text-slate-400">
                  <p class="text-sm font-medium">No alerts matched your filter criteria.</p>
                  <button (click)="resetFilters()" class="mt-2 text-xs text-blue-600 font-semibold underline">Reset filters</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination Bar -->
        <div class="p-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 bg-slate-50/50">
          <div>
            Showing <span class="font-semibold text-slate-800">{{ (currentPage - 1) * pageSize + 1 }}</span> to
            <span class="font-semibold text-slate-800">{{ Math.min(currentPage * pageSize, filteredAlerts.length) }}</span> of
            <span class="font-semibold text-slate-800">{{ filteredAlerts.length }}</span> alerts
          </div>

          <div class="flex items-center gap-2">
            <button
              [disabled]="currentPage === 1"
              (click)="currentPage = currentPage - 1; updatePagination()"
              class="px-3 py-1 rounded-md border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed font-medium"
            >
              Previous
            </button>
            <span class="px-2 font-mono font-medium text-slate-700">Page {{ currentPage }} of {{ totalPages }}</span>
            <button
              [disabled]="currentPage >= totalPages"
              (click)="currentPage = currentPage + 1; updatePagination()"
              class="px-3 py-1 rounded-md border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed font-medium"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AlertsComponent implements OnInit {
  public alertService = inject(MockAlertService);
  private router = inject(Router);

  public searchQuery = '';
  public selectedRiskFilter = 'ALL';
  public selectedClassificationFilter = 'ALL';
  public selectedDetectionFilter = 'ALL';
  public selectedSort = 'time-desc';

  public filteredAlerts: SecurityAlert[] = [];
  public paginatedAlerts: SecurityAlert[] = [];
  public currentPage = 1;
  public pageSize = 8;
  public totalPages = 1;
  public Math = Math;

  ngOnInit(): void {
    this.applyFilters();
  }

  public onFilterChange(): void {
    this.currentPage = 1;
    this.applyFilters();
  }

  public resetFilters(): void {
    this.searchQuery = '';
    this.selectedRiskFilter = 'ALL';
    this.selectedClassificationFilter = 'ALL';
    this.selectedDetectionFilter = 'ALL';
    this.selectedSort = 'time-desc';
    this.onFilterChange();
  }

  public applyFilters(): void {
    let list = this.alertService.alerts();

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase().trim();
      list = list.filter(a =>
        a.id.toLowerCase().includes(q) ||
        a.name.toLowerCase().includes(q) ||
        a.sourceIp.toLowerCase().includes(q) ||
        a.destinationIp.toLowerCase().includes(q) ||
        a.detectionRule.toLowerCase().includes(q)
      );
    }

    if (this.selectedRiskFilter !== 'ALL') {
      list = list.filter(a => a.riskLevel === this.selectedRiskFilter);
    }

    if (this.selectedClassificationFilter !== 'ALL') {
      list = list.filter(a => a.aiClassification === this.selectedClassificationFilter);
    }

    if (this.selectedDetectionFilter !== 'ALL') {
      list = list.filter(a => a.detectionType === this.selectedDetectionFilter);
    }

    // Sort
    if (this.selectedSort === 'risk-desc') {
      list.sort((a, b) => b.finalRiskScore - a.finalRiskScore);
    } else if (this.selectedSort === 'risk-asc') {
      list.sort((a, b) => a.finalRiskScore - b.finalRiskScore);
    } else if (this.selectedSort === 'time-desc') {
      list.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    } else if (this.selectedSort === 'id-asc') {
      list.sort((a, b) => a.id.localeCompare(b.id));
    }

    this.filteredAlerts = list;
    this.totalPages = Math.max(1, Math.ceil(this.filteredAlerts.length / this.pageSize));
    this.updatePagination();
  }

  public updatePagination(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    this.paginatedAlerts = this.filteredAlerts.slice(start, start + this.pageSize);
  }

  public openInvestigation(alertId: string): void {
    this.router.navigate(['/investigation'], { queryParams: { id: alertId } });
  }
}

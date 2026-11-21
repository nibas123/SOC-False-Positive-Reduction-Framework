import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MockIncidentService } from '../../core/services/mock-incident.service';
import { MockAlertService } from '../../core/services/mock-alert.service';
import { ToastService } from '../../core/services/toast.service';
import { Incident, SecurityAlert } from '../../core/models/security.models';

@Component({
  selector: 'app-incidents',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="space-y-6">
      <!-- Page Header -->
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h1 class="text-2xl font-bold tracking-tight text-slate-900">Security Incidents Management</h1>
          <p class="text-sm text-slate-600 mt-1">
            Correlated multi-vector threat campaigns with MITRE ATT&CK mapping and timeline analysis.
          </p>
        </div>

        <div class="flex items-center gap-3">
          <span class="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-medium">
            Active Incidents: <strong class="font-mono text-slate-900">{{ incidentService.incidents().length }}</strong>
          </span>
          <span class="text-xs px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 font-semibold border border-rose-200">
            {{ incidentService.criticalIncidents().length }} Critical
          </span>
        </div>
      </div>

      <!-- Main Master-Detail Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <!-- Incident Table List (Left 5 Cols) -->
        <div class="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[740px]">
          <div class="p-4 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between">
            <h2 class="text-xs font-semibold uppercase tracking-wider text-slate-700">Correlated Cases</h2>
            <span class="text-[11px] text-slate-500">Select case to view details</span>
          </div>

          <div class="divide-y divide-slate-100 overflow-y-auto flex-1">
            <div
              *ngFor="let inc of incidentService.incidents()"
              (click)="selectedIncident = inc"
              class="p-4 cursor-pointer transition-colors hover:bg-slate-50"
              [ngClass]="{ 'bg-blue-50/60 border-l-4 border-blue-600': selectedIncident?.id === inc.id }"
            >
              <div class="flex items-center justify-between mb-1.5">
                <span class="font-mono text-xs font-bold text-blue-700">{{ inc.id }}</span>
                <span
                  class="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full"
                  [ngClass]="{
                    'bg-rose-100 text-rose-800 border border-rose-200': inc.severity === 'Critical',
                    'bg-amber-100 text-amber-800 border border-amber-200': inc.severity === 'High',
                    'bg-blue-100 text-blue-800 border border-blue-200': inc.severity === 'Medium'
                  }"
                >
                  {{ inc.severity }}
                </span>
              </div>

              <h3 class="text-xs font-semibold text-slate-900 leading-snug">{{ inc.title }}</h3>

              <div class="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                <span>{{ inc.correlatedAlertCount }} alerts correlated</span>
                <span
                  class="font-medium"
                  [ngClass]="{
                    'text-rose-600': inc.status === 'Open',
                    'text-amber-600': inc.status === 'Investigating',
                    'text-emerald-600': inc.status === 'Contained' || inc.status === 'Closed'
                  }"
                >
                  ● {{ inc.status }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Incident Detail Drawer (Right 7 Cols) -->
        <div class="lg:col-span-7 space-y-6">
          <div *ngIf="selectedIncident" class="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-6">
            <!-- Header -->
            <div class="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <div class="flex items-center gap-2 mb-1">
                  <span class="font-mono text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                    {{ selectedIncident.id }}
                  </span>
                  <span class="text-xs text-slate-500">First Detected: {{ selectedIncident.firstDetected }}</span>
                </div>
                <h2 class="text-lg font-bold text-slate-900 leading-snug">{{ selectedIncident.title }}</h2>
              </div>

              <!-- Status Dropdown -->
              <div class="flex flex-col items-end gap-1.5">
                <select
                  [(ngModel)]="selectedIncident.status"
                  (ngModelChange)="onStatusChange(selectedIncident.id, $event)"
                  class="text-xs bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 font-semibold text-slate-800 focus:outline-none focus:border-blue-500 shadow-xs"
                >
                  <option value="Open">Status: Open</option>
                  <option value="Investigating">Status: Investigating</option>
                  <option value="Contained">Status: Contained</option>
                  <option value="Closed">Status: Closed</option>
                </select>
              </div>
            </div>

            <!-- Summary & Common Entity -->
            <div class="space-y-3">
              <div class="p-3.5 rounded-lg bg-slate-50 border border-slate-100 text-xs">
                <span class="text-slate-500 font-semibold block mb-1 uppercase text-[10px]">Incident Summary</span>
                <p class="text-slate-800 leading-relaxed font-sans">{{ selectedIncident.summary }}</p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div class="p-3 rounded-lg border border-slate-100 bg-slate-50/50">
                  <span class="text-slate-500 font-semibold block uppercase text-[10px]">Common Pivoting Entity</span>
                  <span class="font-mono text-slate-900 font-medium text-xs mt-0.5 block">{{ selectedIncident.commonEntity }}</span>
                </div>

                <!-- MITRE ATT&CK Technique -->
                <div class="p-3 rounded-lg border border-blue-100 bg-blue-50/50">
                  <div class="flex items-center justify-between">
                    <span class="text-blue-800 font-semibold uppercase text-[10px]">MITRE ATT&CK Mapping</span>
                    <span class="font-mono font-bold text-[11px] text-blue-700">{{ selectedIncident.mitreTechnique.id }}</span>
                  </div>
                  <div class="font-semibold text-slate-900 text-xs mt-0.5">{{ selectedIncident.mitreTechnique.name }}</div>
                  <div class="text-[11px] text-slate-600">Tactic: {{ selectedIncident.mitreTechnique.tactic }}</div>
                </div>
              </div>
            </div>

            <!-- Event Timeline -->
            <div>
              <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-700 mb-3">Correlated Attack Timeline</h3>
              <div class="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                <div *ngFor="let item of selectedIncident.timeline" class="relative">
                  <!-- Timeline dot -->
                  <div
                    class="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full border-2 border-white shadow-xs"
                    [ngClass]="{
                      'bg-rose-600': item.severity === 'Critical',
                      'bg-amber-500': item.severity === 'High',
                      'bg-blue-600': item.severity === 'Medium'
                    }"
                  ></div>

                  <div class="p-3 rounded-lg border border-slate-100 bg-slate-50/50 text-xs">
                    <div class="flex items-center justify-between mb-1">
                      <span class="font-semibold text-slate-900">{{ item.event }}</span>
                      <span class="font-mono text-[11px] text-slate-500">{{ item.time }}</span>
                    </div>
                    <p class="text-[11px] text-slate-600">{{ item.details }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Related Alerts -->
            <div>
              <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">Correlated Alerts In Scope</h3>
              <div class="flex flex-wrap gap-2">
                <a
                  *ngFor="let alertId of selectedIncident.correlatedAlertIds"
                  [routerLink]="['/investigation']"
                  [queryParams]="{ id: alertId }"
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-blue-700 text-xs font-mono font-medium border border-slate-200 transition-colors"
                >
                  <svg class="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                  <span>{{ alertId }}</span>
                </a>
              </div>
            </div>

            <!-- Analyst Notes & Add Note -->
            <div class="pt-3 border-t border-slate-100">
              <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">Analyst Investigation Notes</h3>
              <div class="space-y-2 mb-3">
                <div *ngFor="let note of selectedIncident.analystNotes" class="p-2.5 rounded bg-slate-50 text-xs text-slate-700 border border-slate-200/80">
                  {{ note }}
                </div>
              </div>

              <!-- Add note input -->
              <div class="flex gap-2">
                <input
                  type="text"
                  [(ngModel)]="newNote"
                  (keyup.enter)="addNote()"
                  placeholder="Append triage note to incident log..."
                  class="flex-1 text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-blue-500"
                />
                <button
                  (click)="addNote()"
                  class="px-3 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors shadow-xs"
                >
                  Add Note
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class IncidentsComponent implements OnInit {
  public incidentService = inject(MockIncidentService);
  private toastService = inject(ToastService);

  public selectedIncident: Incident | undefined;
  public newNote = '';

  ngOnInit(): void {
    const list = this.incidentService.incidents();
    if (list.length > 0) {
      this.selectedIncident = list[0];
    }
  }

  public onStatusChange(id: string, newStatus: any): void {
    this.incidentService.updateStatus(id, newStatus);
    this.toastService.info('Incident Updated', `Incident ${id} status set to ${newStatus}`);
  }

  public addNote(): void {
    if (!this.newNote.trim() || !this.selectedIncident) return;
    this.incidentService.addNote(this.selectedIncident.id, this.newNote.trim());
    this.selectedIncident = this.incidentService.getIncidentById(this.selectedIncident.id);
    this.toastService.success('Note Appended', 'Triage note logged successfully.');
    this.newNote = '';
  }
}

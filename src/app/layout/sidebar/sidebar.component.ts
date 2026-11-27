import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { SimulationService } from '../../core/services/simulation.service';
import { MockAlertService } from '../../core/services/mock-alert.service';
import { MockIncidentService } from '../../core/services/mock-incident.service';

interface NavItem {
  label: string;
  path: string;
  icon: string;
  badge?: () => number | string | null;
  badgeColor?: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen border-r border-slate-800 select-none flex-shrink-0 z-30">
      <!-- Brand Header -->
      <div class="p-5 border-b border-slate-800/80 flex items-center gap-3">
        <div class="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 flex-shrink-0">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <path d="m9 12 2 2 4-4"/>
          </svg>
        </div>
        <div>
          <div class="flex items-center gap-2">
            <span class="text-base font-bold text-white tracking-tight">SentinelAI</span>
            <span class="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">Enterprise</span>
          </div>
          <p class="text-[11px] text-slate-400 font-medium leading-none mt-1">AI-Powered Security Intelligence</p>
        </div>
      </div>

      <!-- Navigation Menu -->
      <nav class="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        <div class="px-3 pb-2 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
          Operations & Intelligence
        </div>

        <a
          *ngFor="let item of navItems"
          [routerLink]="item.path"
          routerLinkActive="bg-blue-600 text-white font-semibold shadow-sm"
          [routerLinkActiveOptions]="{ exact: item.path === '/overview' }"
          class="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group text-slate-300 hover:bg-slate-800/80 hover:text-white"
        >
          <div class="flex items-center gap-3">
            <span [innerHTML]="item.icon" class="w-4 h-4 flex-shrink-0 opacity-80 group-hover:opacity-100"></span>
            <span>{{ item.label }}</span>
          </div>

          <span
            *ngIf="item.badge && item.badge() !== null"
            [ngClass]="item.badgeColor || 'bg-slate-800 text-slate-300'"
            class="text-[11px] font-semibold px-2 py-0.5 rounded-full"
          >
            {{ item.badge() }}
          </span>
        </a>
      </nav>

      <!-- Live Pipeline Status Callout if Running -->
      <div *ngIf="simulationService.isRunning()" class="mx-3 mb-3 p-3 rounded-lg bg-blue-950/60 border border-blue-800/60 text-xs">
        <div class="flex items-center justify-between text-blue-300 font-semibold mb-1">
          <span class="flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-blue-400 animate-ping"></span>
            Pipeline Ingestion
          </span>
          <span>{{ simulationService.progressPercentage() }}%</span>
        </div>
        <p class="text-[11px] text-slate-400 truncate">{{ simulationService.selectedScenario() }}</p>
      </div>

      <!-- Sidebar Footer -->
      <div class="p-4 border-t border-slate-800/80 bg-slate-950/40 space-y-2">
        <div class="flex items-center justify-between text-xs">
          <div class="flex items-center gap-2">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span class="text-slate-300 font-medium">Operational</span>
          </div>
          <span class="text-[11px] text-slate-300">SOC Analyst</span>
        </div>
        <div class="pt-1 flex items-center justify-between text-[11px] text-slate-400">
          <span>Engine Core</span>
          <span class="font-mono text-slate-300">v1.4.2 – Production Cluster</span>
        </div>
      </div>
    </aside>
  `
})
export class SidebarComponent {
  public simulationService = inject(SimulationService);
  private alertService = inject(MockAlertService);
  private incidentService = inject(MockIncidentService);

  public navItems: NavItem[] = [
    {
      label: 'Overview',
      path: '/overview',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`
    },
    {
      label: 'Security Alerts',
      path: '/alerts',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/></svg>`,
      badge: () => this.alertService.totalAlertsCount(),
      badgeColor: 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
    },
    {
      label: 'Alert Investigation',
      path: '/investigation',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>`
    },
    {
      label: 'Incidents',
      path: '/incidents',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"/><path d="m17 5-5-3-5 3"/><path d="m17 19-5 3-5-3"/><path d="M2 12h20"/></svg>`,
      badge: () => this.incidentService.totalIncidentsCount(),
      badgeColor: 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
    },
    {
      label: 'Live Pipeline Console',
      path: '/simulation',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/><line x1="19" x2="19" y1="5" y2="19"/></svg>`,
      badge: () => this.simulationService.isRunning() ? 'Active' : null,
      badgeColor: 'bg-blue-500 text-white animate-pulse'
    },
    {
      label: 'AI Analytics',
      path: '/analytics',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`
    },
    {
      label: 'Model Management',
      path: '/models',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" x2="12" y1="22" y2="12"/></svg>`
    }
  ];
}

import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, RouterModule } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { MockAlertService } from '../../core/services/mock-alert.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-20">
      <!-- Breadcrumbs and Route Title -->
      <div class="flex items-center gap-3">
        <div class="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <span class="text-slate-400">SentinelAI</span>
          <span class="text-slate-300">/</span>
          <span class="text-blue-600 font-semibold">{{ currentBreadcrumb }}</span>
        </div>
      </div>

      <!-- Center Enterprise Status Pill -->
      <div class="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold tracking-wide">
        <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span>ENTERPRISE SOC CLUSTER: ONLINE • LIVE MONITORING</span>
      </div>

      <!-- Right Header Tools -->
      <div class="flex items-center gap-4">
        <!-- Date Display -->
        <div class="hidden lg:flex items-center gap-1.5 text-xs text-slate-500 font-medium">
          <svg class="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
            <line x1="16" x2="16" y1="2" y2="6"/>
            <line x1="8" x2="8" y1="2" y2="6"/>
            <line x1="3" x2="10" y1="10" y2="10"/>
          </svg>
          <span>{{ currentDateFormatted }}</span>
        </div>

        <!-- Quick Notification Bell -->
        <button
          (click)="onNotificationClick()"
          class="relative p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          title="Recent System Alerts"
          aria-label="View system alerts"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
          </svg>
          <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full"></span>
        </button>

        <!-- SOC Analyst User Profile -->
        <div class="flex items-center gap-3 pl-3 border-l border-slate-200">
          <div class="w-8 h-8 rounded-full bg-slate-800 text-white font-semibold flex items-center justify-center text-xs shadow-sm">
            SA
          </div>
          <div class="hidden sm:block text-left">
            <div class="text-xs font-semibold text-slate-800 leading-tight">SOC Analyst</div>
            <div class="text-[10px] text-slate-500">Tier-2 Incident Response</div>
          </div>
        </div>
      </div>
    </header>
  `
})
export class HeaderComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  private toastService = inject(ToastService);
  private alertService = inject(MockAlertService);

  public currentBreadcrumb = 'Overview';
  public currentDateFormatted = '';
  private routerSub?: Subscription;

  ngOnInit(): void {
    const now = new Date();
    this.currentDateFormatted = now.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });

    this.updateBreadcrumb(this.router.url);

    this.routerSub = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.updateBreadcrumb(event.urlAfterRedirects || event.url);
      });
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  private updateBreadcrumb(url: string): void {
    if (url.includes('alerts')) this.currentBreadcrumb = 'Security Alerts';
    else if (url.includes('investigation')) this.currentBreadcrumb = 'Alert Investigation';
    else if (url.includes('incidents')) this.currentBreadcrumb = 'Incidents';
    else if (url.includes('simulation')) this.currentBreadcrumb = 'Live Pipeline Console';
    else if (url.includes('analytics')) this.currentBreadcrumb = 'AI Analytics';
    else if (url.includes('models')) this.currentBreadcrumb = 'Model Management';
    else this.currentBreadcrumb = 'Overview';
  }

  public onNotificationClick(): void {
    const unreadThreats = this.alertService.potentialThreatsCount();
    this.toastService.info(
      'SOC Telemetry Notice',
      `${unreadThreats} high-confidence threat alerts requiring review. Automated prioritization active.`
    );
  }
}

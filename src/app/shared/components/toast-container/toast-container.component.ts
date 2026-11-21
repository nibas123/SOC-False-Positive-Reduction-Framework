import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none">
      <div
        *ngFor="let toast of toastService.toasts()"
        class="pointer-events-auto flex items-start gap-3 p-4 rounded-lg border shadow-lg transition-all duration-300 bg-white"
        [ngClass]="{
          'border-emerald-200 text-slate-800': toast.type === 'success',
          'border-blue-200 text-slate-800': toast.type === 'info',
          'border-amber-200 text-slate-800': toast.type === 'warning',
          'border-rose-200 text-slate-800': toast.type === 'error'
        }"
      >
        <!-- Icon indicator -->
        <div class="mt-0.5 flex-shrink-0">
          <span *ngIf="toast.type === 'success'" class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 text-xs font-bold">✓</span>
          <span *ngIf="toast.type === 'info'" class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-blue-100 text-blue-600 text-xs font-bold">i</span>
          <span *ngIf="toast.type === 'warning'" class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-amber-100 text-amber-600 text-xs font-bold">!</span>
          <span *ngIf="toast.type === 'error'" class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-rose-100 text-rose-600 text-xs font-bold">✕</span>
        </div>

        <div class="flex-1">
          <h4 class="text-sm font-semibold text-slate-900">{{ toast.title }}</h4>
          <p class="text-xs text-slate-600 mt-0.5 leading-relaxed">{{ toast.message }}</p>
        </div>

        <button
          (click)="toastService.dismiss(toast.id)"
          class="text-slate-400 hover:text-slate-600 text-sm font-semibold p-1"
          aria-label="Dismiss toast"
        >
          ×
        </button>
      </div>
    </div>
  `
})
export class ToastContainerComponent {
  public toastService = inject(ToastService);
}

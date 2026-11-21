import { Injectable, signal } from '@angular/core';
import { ToastMessage } from '../models/security.models';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private toastsSignal = signal<ToastMessage[]>([]);
  public toasts = this.toastsSignal.asReadonly();

  public show(type: 'success' | 'info' | 'warning' | 'error', title: string, message: string, duration: number = 4000): void {
    const id = 'toast-' + Math.random().toString(36).substring(2, 9);
    const toast: ToastMessage = { id, type, title, message, duration };

    this.toastsSignal.update(items => [...items, toast]);

    if (duration > 0) {
      setTimeout(() => {
        this.dismiss(id);
      }, duration);
    }
  }

  public success(title: string, message: string): void {
    this.show('success', title, message);
  }

  public info(title: string, message: string): void {
    this.show('info', title, message);
  }

  public warning(title: string, message: string): void {
    this.show('warning', title, message);
  }

  public error(title: string, message: string): void {
    this.show('error', title, message);
  }

  public dismiss(id: string): void {
    this.toastsSignal.update(items => items.filter(t => t.id !== id));
  }
}

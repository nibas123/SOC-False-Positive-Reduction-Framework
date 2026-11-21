import { Injectable, signal, computed } from '@angular/core';
import { AnalystFeedback } from '../models/security.models';

export interface FeedbackRecord extends AnalystFeedback {
  id: string;
  alertId: string;
}

@Injectable({
  providedIn: 'root'
})
export class AnalystFeedbackService {
  private feedbackSignal = signal<FeedbackRecord[]>([
    {
      id: 'fb-001',
      alertId: 'ALT-1083',
      action: 'Mark as False Positive',
      analystName: 'SOC Analyst (Tier-2)',
      timestamp: '2026-11-21 21:18:04',
      notes: 'Confirmed authorized Nessus vulnerability scanner routine maintenance sweep on subnet 10.0.1.0/24.'
    },
    {
      id: 'fb-002',
      alertId: 'ALT-1082',
      action: 'Confirm Threat',
      analystName: 'SOC Analyst (Tier-2)',
      timestamp: '2026-11-21 21:49:12',
      notes: 'Active brute-force SSH credential stuffing confirmed. Perimeter blackholed.'
    },
    {
      id: 'fb-003',
      alertId: 'ALT-1087',
      action: 'Mark as False Positive',
      analystName: 'SOC Analyst (Tier-1)',
      timestamp: '2026-11-21 19:05:40',
      notes: 'Routine database daily backup cron job.'
    }
  ]);

  public feedbackList = this.feedbackSignal.asReadonly();

  public totalFeedbackCount = computed(() => this.feedbackSignal().length);

  public confirmedThreatsCount = computed(() =>
    this.feedbackSignal().filter(f => f.action === 'Confirm Threat').length
  );

  public falsePositivesMarkedCount = computed(() =>
    this.feedbackSignal().filter(f => f.action === 'Mark as False Positive').length
  );

  public escalatedCount = computed(() =>
    this.feedbackSignal().filter(f => f.action === 'Escalate Incident').length
  );

  public recordFeedback(alertId: string, feedback: AnalystFeedback): void {
    const record: FeedbackRecord = {
      id: 'fb-' + Math.random().toString(36).substring(2, 8),
      alertId,
      ...feedback
    };
    this.feedbackSignal.update(items => [record, ...items]);
  }

  public resetFeedback(): void {
    this.feedbackSignal.set([]);
  }
}

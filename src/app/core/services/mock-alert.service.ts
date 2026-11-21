import { Injectable, signal, computed } from '@angular/core';
import { SecurityAlert, AnalystFeedback, RiskLevel, AIClassification, AlertStatus } from '../models/security.models';
import { INITIAL_ALERTS } from '../../mock-data/mock-security-data';

@Injectable({
  providedIn: 'root'
})
export class MockAlertService {
  private alertsSignal = signal<SecurityAlert[]>([...INITIAL_ALERTS]);
  public alerts = this.alertsSignal.asReadonly();

  public totalAlertsCount = computed(() => this.alertsSignal().length);

  public likelyFalsePositivesCount = computed(() =>
    this.alertsSignal().filter(a => a.aiClassification === 'Likely False Positive').length
  );

  public potentialThreatsCount = computed(() =>
    this.alertsSignal().filter(a => a.aiClassification === 'Potential Threat').length
  );

  public requiresInvestigationCount = computed(() =>
    this.alertsSignal().filter(a => a.aiClassification === 'Requires Investigation').length
  );

  public getAlertById(id: string): SecurityAlert | undefined {
    return this.alertsSignal().find(a => a.id.toLowerCase() === id.toLowerCase());
  }

  public addAlert(alert: SecurityAlert): void {
    this.alertsSignal.update(existing => [alert, ...existing]);
  }

  public addAlerts(newAlerts: SecurityAlert[]): void {
    this.alertsSignal.update(existing => [...newAlerts, ...existing]);
  }

  public updateAlertFeedback(id: string, feedback: AnalystFeedback): void {
    this.alertsSignal.update(alerts =>
      alerts.map(alert => {
        if (alert.id.toLowerCase() === id.toLowerCase()) {
          let updatedStatus: AlertStatus = alert.status;
          let updatedClassification: AIClassification = alert.aiClassification;

          if (feedback.action === 'Confirm Threat') {
            updatedStatus = 'Confirmed Threat';
            updatedClassification = 'Potential Threat';
          } else if (feedback.action === 'Mark as False Positive') {
            updatedStatus = 'Dismissed (False Positive)';
            updatedClassification = 'Likely False Positive';
          } else if (feedback.action === 'Escalate Incident') {
            updatedStatus = 'Escalated';
          }

          return {
            ...alert,
            status: updatedStatus,
            aiClassification: updatedClassification,
            analystFeedback: feedback
          };
        }
        return alert;
      })
    );
  }

  public resetToInitial(): void {
    this.alertsSignal.set([...INITIAL_ALERTS]);
  }
}

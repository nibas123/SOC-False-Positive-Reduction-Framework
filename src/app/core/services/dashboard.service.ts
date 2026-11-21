import { Injectable, signal, computed } from '@angular/core';
import { DashboardMetrics } from '../models/security.models';
import { INITIAL_DASHBOARD_METRICS } from '../../mock-data/mock-security-data';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private metricsSignal = signal<DashboardMetrics>({ ...INITIAL_DASHBOARD_METRICS });
  public metrics = this.metricsSignal.asReadonly();

  // Dynamic KPI getters
  public totalAlerts = computed(() => this.metricsSignal().totalAlerts);
  public likelyFalsePositives = computed(() => this.metricsSignal().likelyFalsePositives);
  public potentialThreats = computed(() => this.metricsSignal().potentialThreats);
  public correlatedIncidents = computed(() => this.metricsSignal().correlatedIncidents);
  public fpReductionRate = computed(() => {
    const total = this.metricsSignal().totalAlerts;
    const fp = this.metricsSignal().likelyFalsePositives;
    return total > 0 ? ((fp / total) * 100).toFixed(1) : '71.5';
  });

  public incrementSimulationResults(stats: {
    totalAdded: number;
    falsePositivesAdded: number;
    threatsAdded: number;
    investigationsAdded: number;
    criticalAdded: number;
    incidentsAdded?: number;
  }): void {
    this.metricsSignal.update(current => {
      const newTotal = current.totalAlerts + stats.totalAdded;
      const newFp = current.likelyFalsePositives + stats.falsePositivesAdded;
      const newThreats = current.potentialThreats + stats.threatsAdded;
      const newIncidents = current.correlatedIncidents + (stats.incidentsAdded || 0);

      // Update risk distribution
      const risk = { ...current.riskDistribution };
      risk.critical += stats.criticalAdded;
      risk.high += stats.threatsAdded > stats.criticalAdded ? stats.threatsAdded - stats.criticalAdded : 0;
      risk.medium += stats.investigationsAdded;
      risk.low += stats.falsePositivesAdded;

      // Update trend last day
      const trend = { ...current.alertsTrend };
      const rawCopy = [...trend.rawAlerts];
      const aiCopy = [...trend.aiPrioritized];
      rawCopy[rawCopy.length - 1] += stats.totalAdded;
      aiCopy[aiCopy.length - 1] += (stats.threatsAdded + stats.investigationsAdded);

      return {
        ...current,
        totalAlerts: newTotal,
        likelyFalsePositives: newFp,
        potentialThreats: newThreats,
        correlatedIncidents: newIncidents,
        riskDistribution: risk,
        classificationCounts: {
          likelyFalsePositive: newFp,
          potentialThreat: newThreats,
          requiresInvestigation: current.classificationCounts.requiresInvestigation + stats.investigationsAdded
        },
        alertsTrend: {
          ...trend,
          rawAlerts: rawCopy,
          aiPrioritized: aiCopy
        }
      };
    });
  }

  public resetToInitial(): void {
    this.metricsSignal.set({ ...INITIAL_DASHBOARD_METRICS });
  }
}

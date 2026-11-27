import { Injectable, signal, computed, inject } from '@angular/core';
import {
  SimulationEvent,
  SimulationScenario,
  SimulationSpeed,
  DatasetSource,
  PipelineStageInfo,
  PipelineStageId,
  SimulationSummary,
  SecurityAlert,
  RiskLevel,
  AIClassification,
  Incident
} from '../models/security.models';
import { SCENARIO_DEFINITIONS } from '../../mock-data/simulation-scenarios.data';
import { MockAlertService } from './mock-alert.service';
import { DashboardService } from './dashboard.service';
import { MockIncidentService } from './mock-incident.service';
import { ToastService } from './toast.service';

export const PIPELINE_STAGES: Omit<PipelineStageInfo, 'processedCount' | 'status'>[] = [
  { id: 1, name: 'Security Event Ingestion', shortName: 'Ingestion', description: 'Raw streaming event intake, timestamp synchronization, and protocol header decoding.' },
  { id: 2, name: 'Event Normalization', shortName: 'Normalize', description: 'Standardizing telemetry into unified Open Cybersecurity Schema Framework (OCSF).' },
  { id: 3, name: 'Feature Extraction', shortName: 'Features', description: 'Calculating velocity, entropy, IP reputation scores, and temporal delta attributes.' },
  { id: 4, name: 'ML Classification', shortName: 'ML Classify', description: 'Random Forest multi-class model evaluating threat likelihood vs benign patterns.' },
  { id: 5, name: 'Anomaly Detection', shortName: 'Anomaly', description: 'Isolation Forest scoring statistical distance from baseline cluster centroids.' },
  { id: 6, name: 'Behavioural Analysis', shortName: 'Behavior', description: 'Heuristic profiling of historical user/host peer group activity baselines.' },
  { id: 7, name: 'Risk Scoring', shortName: 'Scoring', description: 'Context-aware composite weighting: 0.40(ML) + 0.35(Anomaly) + 0.25(Behavior).' },
  { id: 8, name: 'Alert Prioritization', shortName: 'Prioritize', description: 'Auto-dismissing likely false positives and escalating high-confidence threats.' },
  { id: 9, name: 'Analyst Feedback', shortName: 'Feedback Loop', description: 'Telemetry ingestion into continuous active learning and threshold recalibration.' }
];

@Injectable({
  providedIn: 'root'
})
export class SimulationService {
  private alertService = inject(MockAlertService);
  private dashboardService = inject(DashboardService);
  private incidentService = inject(MockIncidentService);
  private toastService = inject(ToastService);

  // Configuration signals
  public selectedScenario = signal<SimulationScenario>('Brute Force Attack');
  public selectedSpeed = signal<SimulationSpeed>('Normal');
  public selectedTargetEvents = signal<number>(25);
  public selectedDatasetSource = signal<DatasetSource>('CICIDS2017');

  // Execution state signals
  public status = signal<'idle' | 'running' | 'paused' | 'stopped' | 'completed'>('idle');
  public currentStageId = signal<PipelineStageId>(1);
  public pipelineStages = signal<PipelineStageInfo[]>(
    PIPELINE_STAGES.map(s => ({ ...s, processedCount: 0, status: 'idle' }))
  );

  public liveEventsFeed = signal<SimulationEvent[]>([]);
  public activeInspectedEvent = signal<SimulationEvent | null>(null);
  public simulationSummary = signal<SimulationSummary | null>(null);
  public simulationDurationSeconds = signal<number>(0);

  // Internal queue and timer controls
  private pendingEventsQueue: SimulationEvent[] = [];
  private currentEventIndex = 0;
  private currentEventStage: PipelineStageId = 1;
  private simulationTimer: any = null;
  private durationInterval: any = null;
  private startTime = 0;

  // Computed state
  public isRunning = computed(() => this.status() === 'running');
  public isPaused = computed(() => this.status() === 'paused');
  public isIdle = computed(() => this.status() === 'idle');
  public isCompleted = computed(() => this.status() === 'completed');

  public progressPercentage = computed(() => {
    const target = this.selectedTargetEvents();
    const processed = this.liveEventsFeed().length;
    if (target === 0) return 0;
    return Math.min(Math.round((processed / target) * 100), 100);
  });

  public getSpeedDelayMs(): number {
    switch (this.selectedSpeed()) {
      case 'Fast': return 250;
      case 'Normal': return 650;
      case 'Slow': return 1300;
      default: return 650;
    }
  }

  public setScenario(scenario: SimulationScenario): void {
    if (this.isRunning()) return;
    this.selectedScenario.set(scenario);
  }

  public setSpeed(speed: SimulationSpeed): void {
    this.selectedSpeed.set(speed);
    if (this.isRunning()) {
      this.pauseTimer();
      this.startTimer();
    }
  }

  public setTargetEvents(count: number): void {
    if (this.isRunning()) return;
    this.selectedTargetEvents.set(count);
  }

  public setDatasetSource(source: DatasetSource): void {
    if (this.isRunning()) return;
    this.selectedDatasetSource.set(source);
  }

  public selectEventForInspection(event: SimulationEvent): void {
    this.activeInspectedEvent.set(event);
  }

  /**
   * Start or Restart the simulation
   */
  public startSimulation(): void {
    if (this.status() === 'paused') {
      this.resumeSimulation();
      return;
    }

    this.resetSimulationState();

    const scenario = SCENARIO_DEFINITIONS[this.selectedScenario()];
    const count = this.selectedTargetEvents();
    this.pendingEventsQueue = scenario.generateEvents(count, this.selectedDatasetSource());

    this.status.set('running');
    this.startTime = Date.now();
    this.toastService.info('Stream Ingestion Started', `Executing ${this.selectedScenario()} stream (${count} events)`);

    this.startDurationTracker();
    this.startTimer();
  }

  public pauseSimulation(): void {
    if (!this.isRunning()) return;
    this.pauseTimer();
    this.status.set('paused');
    this.toastService.warning('Stream Paused', 'Pipeline execution paused by operator.');
  }

  public resumeSimulation(): void {
    if (this.status() !== 'paused') return;
    this.status.set('running');
    this.startTimer();
    this.toastService.info('Stream Resumed', 'Continuing real-time pipeline processing.');
  }

  public stopSimulation(): void {
    this.pauseTimer();
    this.status.set('stopped');
    this.toastService.warning('Stream Halted', 'Pipeline processing stopped by operator.');
  }

  public resetSimulation(): void {
    this.pauseTimer();
    this.resetSimulationState();
    this.status.set('idle');
    this.toastService.info('Pipeline Buffer Flushed', 'Pipeline reset to ready standby state.');
  }

  private resetSimulationState(): void {
    this.pauseTimer();
    this.pendingEventsQueue = [];
    this.currentEventIndex = 0;
    this.currentEventStage = 1;
    this.currentStageId.set(1);
    this.liveEventsFeed.set([]);
    this.activeInspectedEvent.set(null);
    this.simulationSummary.set(null);
    this.simulationDurationSeconds.set(0);

    this.pipelineStages.set(
      PIPELINE_STAGES.map(s => ({ ...s, processedCount: 0, status: 'idle' }))
    );
  }

  private startDurationTracker(): void {
    if (this.durationInterval) clearInterval(this.durationInterval);
    this.durationInterval = setInterval(() => {
      if (this.isRunning()) {
        const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
        this.simulationDurationSeconds.set(elapsed);
      }
    }, 1000);
  }

  private startTimer(): void {
    this.pauseTimer();
    const delay = this.getSpeedDelayMs();

    this.simulationTimer = setInterval(() => {
      this.tickPipeline();
    }, delay);
  }

  private pauseTimer(): void {
    if (this.simulationTimer) {
      clearInterval(this.simulationTimer);
      this.simulationTimer = null;
    }
  }

  /**
   * Main pipeline progression step.
   * Advances the current event from Stage 1 through Stage 9.
   */
  private tickPipeline(): void {
    if (this.currentEventIndex >= this.pendingEventsQueue.length) {
      this.completeSimulation();
      return;
    }

    const currentEvent = this.pendingEventsQueue[this.currentEventIndex];
    currentEvent.currentStage = this.currentEventStage;
    this.currentStageId.set(this.currentEventStage);

    // Update active inspected event during live flight
    this.activeInspectedEvent.set({ ...currentEvent });

    // Update pipeline stage counts and visual status
    this.pipelineStages.update(stages =>
      stages.map(stage => {
        if (stage.id === this.currentEventStage) {
          return {
            ...stage,
            processedCount: stage.processedCount + 1,
            status: 'active'
          };
        } else if (stage.id < this.currentEventStage) {
          return { ...stage, status: 'completed' };
        } else {
          return { ...stage, status: 'idle' };
        }
      })
    );

    // If event reached Stage 9, finalize it
    if (this.currentEventStage === 9) {
      // Completed full pipeline
      const finishedEvent = { ...currentEvent, currentStage: 9 as PipelineStageId };
      this.liveEventsFeed.update(feed => [finishedEvent, ...feed]);

      // Move to next event
      this.currentEventIndex++;
      this.currentEventStage = 1;
    } else {
      // Advance to next stage for current event
      this.currentEventStage = (this.currentEventStage + 1) as PipelineStageId;
    }
  }

  /**
   * Finalize complete simulation run:
   * 1. Compute summary
   * 2. Push simulated alerts into MockAlertService
   * 3. Update DashboardService metrics
   * 4. Trigger incident correlation if scenario generated correlated threats
   */
  private completeSimulation(): void {
    this.pauseTimer();
    if (this.durationInterval) {
      clearInterval(this.durationInterval);
      this.durationInterval = null;
    }

    this.status.set('completed');
    const processedEvents = this.liveEventsFeed();

    const likelyFalsePositives = processedEvents.filter(e => e.aiClassification === 'Likely False Positive').length;
    const potentialThreats = processedEvents.filter(e => e.aiClassification === 'Potential Threat').length;
    const requiresInvestigation = processedEvents.filter(e => e.aiClassification === 'Requires Investigation').length;
    const criticalAlerts = processedEvents.filter(e => e.riskLevel === 'Critical').length;
    const duration = this.simulationDurationSeconds() || 12;

    const summary: SimulationSummary = {
      totalGenerated: processedEvents.length,
      totalProcessed: processedEvents.length,
      likelyFalsePositives,
      potentialThreats,
      requiresInvestigation,
      criticalAlerts,
      durationSeconds: duration
    };

    this.simulationSummary.set(summary);

    // Convert stream events to real SecurityAlerts in MockAlertService
    const newAlerts: SecurityAlert[] = processedEvents.slice(0, 10).map((evt, idx) => ({
      id: `ALT-${evt.id.replace('EVT-', '7')}`,
      name: `${evt.scenario}: ${evt.eventType}`,
      sourceIp: evt.sourceIp,
      destinationIp: evt.destinationIp,
      protocol: evt.protocol,
      detectionType: 'SentinelAI Deep Inspection Pipeline',
      detectionRule: `SENTINEL-AI-CORE-${evt.scenario.toUpperCase().replace(/\s+/g, '-')}`,
      aiClassification: evt.aiClassification,
      riskLevel: evt.riskLevel,
      timestamp: `2026-11-21 ${evt.timestamp}`,
      threatProbability: evt.threatProbability,
      anomalyScore: evt.anomalyScore,
      behaviouralRisk: evt.behaviouralRisk,
      finalRiskScore: evt.finalRiskScore,
      explanation: evt.reason,
      shapFactors: [
        { name: 'Temporal Burst Velocity', impact: evt.isSimulatedThreat ? 0.35 : -0.30, description: 'Rate of event occurrences relative to baseline' },
        { name: 'Asset Sensitivity Weight', impact: evt.riskLevel === 'Critical' ? 0.28 : -0.20, description: 'Evaluation of target destination criticality' },
        { name: 'Protocol Heuristic Drift', impact: evt.isSimulatedThreat ? 0.22 : -0.25, description: 'Deviation from learned protocol payload distributions' }
      ],
      status: evt.aiClassification === 'Potential Threat' ? 'New' : (evt.aiClassification === 'Likely False Positive' ? 'Dismissed (False Positive)' : 'Under Investigation'),
      scenarioOrigin: evt.scenario
    }));

    this.alertService.addAlerts(newAlerts);

    // Check if we should correlate into an incident
    let newIncidentCreated = 0;
    if (this.selectedScenario() === 'Brute Force Attack' && potentialThreats > 0) {
      newIncidentCreated = 1;
      const simIncident: Incident = {
        id: `INC-2024-${Math.floor(Math.random() * 900 + 100)}`,
        title: `Correlated ${this.selectedScenario()} Campaign`,
        severity: 'Critical',
        correlatedAlertCount: potentialThreats,
        firstDetected: `2026-11-21 ${processedEvents[processedEvents.length - 1]?.timestamp || '21:00:00'}`,
        lastActivity: `2026-11-21 ${processedEvents[0]?.timestamp || '21:05:00'}`,
        status: 'Open',
        summary: `Automated correlation of ${potentialThreats} related events from source ${processedEvents[0]?.sourceIp} targeting internal host ${processedEvents[0]?.destinationIp}.`,
        commonEntity: `IP: ${processedEvents[0]?.sourceIp}`,
        mitreTechnique: {
          id: 'T1110',
          name: 'Brute Force Credential Exhaustion',
          tactic: 'Credential Access',
          url: 'https://attack.mitre.org/techniques/T1110/'
        },
        analystNotes: ['Correlated by SentinelAI Real-Time Detection Engine'],
        correlatedAlertIds: newAlerts.slice(0, 3).map(a => a.id),
        timeline: [
          { time: processedEvents[0]?.timestamp || '21:05:00', event: 'Brute force credential exhaustion sequence finalized', severity: 'Critical', details: 'Automated correlation threshold reached' }
        ]
      };
      this.incidentService.addIncident(simIncident);
    }

    // Dynamic Dashboard update
    this.dashboardService.incrementSimulationResults({
      totalAdded: processedEvents.length,
      falsePositivesAdded: likelyFalsePositives,
      threatsAdded: potentialThreats,
      investigationsAdded: requiresInvestigation,
      criticalAdded: criticalAlerts,
      incidentsAdded: newIncidentCreated
    });

    this.toastService.success(
      'Stream Ingestion Complete',
      `Processed ${processedEvents.length} events: ${likelyFalsePositives} False Positives suppressed, ${potentialThreats} Threats prioritized.`
    );
  }
}

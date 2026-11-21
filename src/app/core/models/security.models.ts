export type RiskLevel = 'Critical' | 'High' | 'Medium' | 'Low';

export type AIClassification = 'Likely False Positive' | 'Potential Threat' | 'Requires Investigation';

export type AlertStatus = 'New' | 'Under Investigation' | 'Confirmed Threat' | 'Dismissed (False Positive)' | 'Escalated';

export interface ShapFactor {
  name: string;
  impact: number; // positive = pushes toward threat, negative = pushes toward benign/FP
  description: string;
}

export interface AnalystFeedback {
  action: 'Confirm Threat' | 'Mark as False Positive' | 'Escalate Incident';
  analystName: string;
  timestamp: string;
  notes: string;
}

export interface SecurityAlert {
  id: string;
  name: string;
  sourceIp: string;
  destinationIp: string;
  protocol: string;
  detectionType: string;
  detectionRule: string;
  aiClassification: AIClassification;
  riskLevel: RiskLevel;
  timestamp: string;
  threatProbability: number;
  anomalyScore: number;
  behaviouralRisk: number;
  finalRiskScore: number;
  explanation: string;
  shapFactors: ShapFactor[];
  status: AlertStatus;
  analystFeedback?: AnalystFeedback;
  scenarioOrigin?: string;
}

export interface MitreTechnique {
  id: string;
  name: string;
  tactic: string;
  url: string;
}

export interface IncidentTimelineEvent {
  time: string;
  event: string;
  severity: RiskLevel;
  details: string;
}

export interface Incident {
  id: string;
  title: string;
  severity: RiskLevel;
  correlatedAlertCount: number;
  firstDetected: string;
  lastActivity: string;
  status: 'Open' | 'Investigating' | 'Contained' | 'Closed';
  summary: string;
  commonEntity: string;
  mitreTechnique: MitreTechnique;
  analystNotes: string[];
  correlatedAlertIds: string[];
  timeline: IncidentTimelineEvent[];
}

export type PipelineStageId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface PipelineStageInfo {
  id: PipelineStageId;
  name: string;
  shortName: string;
  description: string;
  processedCount: number;
  status: 'idle' | 'active' | 'completed';
}

export interface SimulationEvent {
  id: string;
  timestamp: string;
  sourceIp: string;
  destinationIp: string;
  eventType: string;
  protocol: string;
  payloadSize?: string;
  currentStage: PipelineStageId;
  aiClassification: AIClassification;
  threatProbability: number;
  anomalyScore: number;
  behaviouralRisk: number;
  finalRiskScore: number;
  reason: string;
  riskLevel: RiskLevel;
  isSimulatedThreat: boolean;
  scenario: string;
}

export interface SimulationSummary {
  totalGenerated: number;
  totalProcessed: number;
  likelyFalsePositives: number;
  potentialThreats: number;
  requiresInvestigation: number;
  criticalAlerts: number;
  durationSeconds: number;
}

export type SimulationScenario =
  | 'Brute Force Attack'
  | 'Port Scanning'
  | 'Suspicious Data Transfer'
  | 'Unusual Login Behaviour'
  | 'Normal Network Activity'
  | 'Mixed Attack Scenario';

export type SimulationSpeed = 'Slow' | 'Normal' | 'Fast';

export type DatasetSource = 'CICIDS2017' | 'UNSW-NB15' | 'Synthetic Events';

export interface DashboardMetrics {
  totalAlerts: number;
  likelyFalsePositives: number;
  potentialThreats: number;
  correlatedIncidents: number;
  falsePositiveReductionRate: number; // percentage, e.g. 71.5
  alertsTrend: {
    dates: string[];
    rawAlerts: number[];
    aiPrioritized: number[];
  };
  riskDistribution: {
    critical: number;
    high: number;
    medium: number;
    low: number;
  };
  classificationCounts: {
    likelyFalsePositive: number;
    potentialThreat: number;
    requiresInvestigation: number;
  };
}

export interface ModelMetricDetails {
  precision: number;
  recall: number;
  f1Score: number;
  falsePositiveRate: number;
  aucRoc: number;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
  duration?: number;
}

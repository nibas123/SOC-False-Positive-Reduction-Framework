import { SimulationEvent, SimulationScenario } from '../core/models/security.models';

export interface ScenarioDefinition {
  name: SimulationScenario;
  description: string;
  defaultEventCount: number;
  generateEvents: (count: number, sourceName: string) => SimulationEvent[];
}

export const SCENARIO_DEFINITIONS: Record<SimulationScenario, ScenarioDefinition> = {
  'Brute Force Attack': {
    name: 'Brute Force Attack',
    description: 'Generates repeated rapid authentication failures against an internal SSH/RDP server followed by an anomalous successful login, demonstrating behavioral velocity scoring and potential threat classification.',
    defaultEventCount: 25,
    generateEvents: (count: number, sourceName: string) => {
      const events: SimulationEvent[] = [];
      const attackerIp = '185.220.101.42';
      const targetIp = '10.0.1.15';
      const now = Date.now();

      for (let i = 0; i < count; i++) {
        const timeOffset = (count - i) * 1200;
        const timeStr = new Date(now - timeOffset).toTimeString().split(' ')[0];
        const isSuccessLogin = i === count - 1; // Last event is successful compromise
        const isHighAttempt = i > count - 6;

        if (isSuccessLogin) {
          events.push({
            id: `EVT-${1000 + i}`,
            timestamp: timeStr,
            sourceIp: attackerIp,
            destinationIp: targetIp,
            eventType: 'SSH Authentication Success (root)',
            protocol: 'SSH / 22',
            payloadSize: '1.4 KB',
            currentStage: 1,
            aiClassification: 'Potential Threat',
            threatProbability: 94,
            anomalyScore: 92,
            behaviouralRisk: 96,
            finalRiskScore: 95,
            reason: 'Successful privileged root login immediately preceded by 24 authentication failures from unverified Tor exit node.',
            riskLevel: 'Critical',
            isSimulatedThreat: true,
            scenario: 'Brute Force Attack'
          });
        } else {
          events.push({
            id: `EVT-${1000 + i}`,
            timestamp: timeStr,
            sourceIp: attackerIp,
            destinationIp: targetIp,
            eventType: `SSH Authentication Failure (attempt #${i + 1})`,
            protocol: 'SSH / 22',
            payloadSize: '840 B',
            currentStage: 1,
            aiClassification: isHighAttempt ? 'Potential Threat' : 'Requires Investigation',
            threatProbability: Math.min(45 + i * 2, 90),
            anomalyScore: Math.min(50 + i * 2, 88),
            behaviouralRisk: Math.min(40 + i * 2.5, 92),
            finalRiskScore: Math.min(48 + i * 2, 89),
            reason: `Repeated sequential credential challenge failures exceeding baseline threshold (${i + 1} retries/sec).`,
            riskLevel: isHighAttempt ? 'High' : 'Medium',
            isSimulatedThreat: true,
            scenario: 'Brute Force Attack'
          });
        }
      }
      return events;
    }
  },

  'Normal Network Activity': {
    name: 'Normal Network Activity',
    description: 'Simulates legitimate enterprise traffic including vulnerability auditing, database replication, NTP drift sync, and internal DNS queries, proving high-accuracy false-positive filtering.',
    defaultEventCount: 25,
    generateEvents: (count: number, sourceName: string) => {
      const normalTypes = [
        { type: 'Nessus Vulnerability Audit Probe', proto: 'TCP / 443', src: '10.0.4.50', dst: '10.0.1.20', reason: 'Verified enterprise security scanner during approved weekly maintenance window.' },
        { type: 'PostgreSQL Nightly Backup Sync', proto: 'TCP / 5432', src: '10.0.3.12', dst: '10.0.9.40', reason: 'Authorized database replication daemon running on scheduled cron timetable.' },
        { type: 'Internal Active Directory Sync', proto: 'LDAP / 389', src: '10.0.1.10', dst: '10.0.1.15', reason: 'Periodic domain directory replication between Primary and Backup domain controllers.' },
        { type: 'NTP Time Daemon Sync', proto: 'UDP / 123', src: '10.0.2.101', dst: '10.0.1.1', reason: 'Sub-millisecond hardware clock calibration; packet payload complies with RFC 5905.' },
        { type: 'Internal Intranet Web Request', proto: 'HTTP / 80', src: '10.0.2.45', dst: '10.0.5.10', reason: 'Routine employee intranet portal access; valid session cookie and user agent.' }
      ];

      const events: SimulationEvent[] = [];
      const now = Date.now();

      for (let i = 0; i < count; i++) {
        const item = normalTypes[i % normalTypes.length];
        const timeOffset = (count - i) * 1500;
        const timeStr = new Date(now - timeOffset).toTimeString().split(' ')[0];

        events.push({
          id: `EVT-${2000 + i}`,
          timestamp: timeStr,
          sourceIp: item.src,
          destinationIp: item.dst,
          eventType: item.type,
          protocol: item.proto,
          payloadSize: `${Math.floor(Math.random() * 500 + 120)} B`,
          currentStage: 1,
          aiClassification: 'Likely False Positive',
          threatProbability: Math.floor(Math.random() * 8 + 3),
          anomalyScore: Math.floor(Math.random() * 10 + 4),
          behaviouralRisk: Math.floor(Math.random() * 6 + 2),
          finalRiskScore: Math.floor(Math.random() * 9 + 4),
          reason: item.reason,
          riskLevel: 'Low',
          isSimulatedThreat: false,
          scenario: 'Normal Network Activity'
        });
      }
      return events;
    }
  },

  'Mixed Attack Scenario': {
    name: 'Mixed Attack Scenario',
    description: 'Synthesizes realistic operational SOC conditions containing background benign events, reconnaissance port sweeps, command & control beaconing, and privilege escalation.',
    defaultEventCount: 25,
    generateEvents: (count: number, sourceName: string) => {
      const events: SimulationEvent[] = [];
      const now = Date.now();

      const templates = [
        { type: 'Internal Active Directory Kerberos Sync', proto: 'TCP / 88', src: '10.0.1.10', dst: '10.0.1.15', threat: false, cls: 'Likely False Positive' as const, risk: 'Low' as const, prob: 5, rsk: 6, reason: 'Valid periodic domain ticket synchronization.' },
        { type: 'Rapid SYN Sweep on Gateway Ports', proto: 'TCP SYN', src: '45.33.32.156', dst: '10.0.1.10', threat: true, cls: 'Requires Investigation' as const, risk: 'Medium' as const, prob: 64, rsk: 66, reason: 'Sequential reconnaissance probe across ports 21, 22, 80, and 443.' },
        { type: 'Internal NTP Sync Check', proto: 'UDP / 123', src: '10.0.2.14', dst: '10.0.1.1', threat: false, cls: 'Likely False Positive' as const, risk: 'Low' as const, prob: 4, rsk: 5, reason: 'Legitimate RFC compliant time calibration.' },
        { type: 'Kerberoast Service Ticket Extraction', proto: 'Kerberos / 88', src: '10.0.2.88', dst: '10.0.1.10', threat: true, cls: 'Potential Threat' as const, risk: 'Critical' as const, prob: 96, rsk: 95, reason: 'Mass SPN ticket requests with legacy RC4 cipher from standard desktop.' },
        { type: 'High-Volume Encrypted Data Transfer', proto: 'HTTPS / 443', src: '10.0.2.88', dst: '198.51.100.120', threat: true, cls: 'Potential Threat' as const, risk: 'High' as const, prob: 88, rsk: 89, reason: '4.8 GB outbound egress to unclassified exterior host within 10 minutes.' }
      ];

      for (let i = 0; i < count; i++) {
        const item = templates[i % templates.length];
        const timeOffset = (count - i) * 1100;
        const timeStr = new Date(now - timeOffset).toTimeString().split(' ')[0];

        events.push({
          id: `EVT-${3000 + i}`,
          timestamp: timeStr,
          sourceIp: item.src,
          destinationIp: item.dst,
          eventType: item.type,
          protocol: item.proto,
          payloadSize: `${Math.floor(Math.random() * 1200 + 200)} B`,
          currentStage: 1,
          aiClassification: item.cls,
          threatProbability: item.prob,
          anomalyScore: Math.min(item.prob + Math.floor(Math.random() * 6 - 3), 98),
          behaviouralRisk: Math.min(item.prob + Math.floor(Math.random() * 8 - 4), 99),
          finalRiskScore: item.rsk,
          reason: item.reason,
          riskLevel: item.risk,
          isSimulatedThreat: item.threat,
          scenario: 'Mixed Attack Scenario'
        });
      }
      return events;
    }
  },

  'Port Scanning': {
    name: 'Port Scanning',
    description: 'Rapid sequential SYN packets probing common ports (21, 22, 23, 25, 80, 443, 8080, 3389) across an enterprise IP block.',
    defaultEventCount: 25,
    generateEvents: (count: number, sourceName: string) => {
      const ports = [21, 22, 23, 25, 53, 80, 110, 135, 139, 143, 443, 445, 993, 1433, 1521, 3306, 3389, 5432, 5900, 8080];
      const events: SimulationEvent[] = [];
      const attackerIp = '45.33.32.156';
      const targetIp = '10.0.1.10';
      const now = Date.now();

      for (let i = 0; i < count; i++) {
        const port = ports[i % ports.length];
        const timeOffset = (count - i) * 400;
        const timeStr = new Date(now - timeOffset).toTimeString().split(' ')[0];

        events.push({
          id: `EVT-${4000 + i}`,
          timestamp: timeStr,
          sourceIp: attackerIp,
          destinationIp: targetIp,
          eventType: `TCP SYN Probe on Port ${port}`,
          protocol: `TCP / ${port}`,
          payloadSize: '40 B',
          currentStage: 1,
          aiClassification: i > 12 ? 'Potential Threat' : 'Requires Investigation',
          threatProbability: Math.min(50 + i * 2, 86),
          anomalyScore: Math.min(55 + i * 2, 90),
          behaviouralRisk: Math.min(48 + i * 2, 84),
          finalRiskScore: Math.min(52 + i * 2, 87),
          reason: `High cadence SYN scanning sequence detected without completing 3-way handshake (Target Port: ${port}).`,
          riskLevel: i > 12 ? 'High' : 'Medium',
          isSimulatedThreat: true,
          scenario: 'Port Scanning'
        });
      }
      return events;
    }
  },

  'Suspicious Data Transfer': {
    name: 'Suspicious Data Transfer',
    description: 'Simulates abnormal high-volume encrypted egress to unclassified external IP destinations outside standard operational baselines.',
    defaultEventCount: 25,
    generateEvents: (count: number, sourceName: string) => {
      const events: SimulationEvent[] = [];
      const srcHost = '10.0.2.88';
      const destHost = '198.51.100.120';
      const now = Date.now();

      for (let i = 0; i < count; i++) {
        const timeOffset = (count - i) * 1200;
        const timeStr = new Date(now - timeOffset).toTimeString().split(' ')[0];
        const isExfil = i > 15;

        events.push({
          id: `EVT-${5000 + i}`,
          timestamp: timeStr,
          sourceIp: srcHost,
          destinationIp: destHost,
          eventType: isExfil ? 'High-Bandwidth Encrypted Socket Stream' : 'Outbound Connection Initialization',
          protocol: 'HTTPS / 443',
          payloadSize: isExfil ? '256 MB' : '4.2 KB',
          currentStage: 1,
          aiClassification: isExfil ? 'Potential Threat' : 'Requires Investigation',
          threatProbability: isExfil ? 89 : 62,
          anomalyScore: isExfil ? 94 : 68,
          behaviouralRisk: isExfil ? 88 : 58,
          finalRiskScore: isExfil ? 91 : 65,
          reason: isExfil ? 'Continuous unthrottled egress volume exceeding 3.5 standard deviations above department profile.' : 'Initial socket establishment to uncatalogued external ASN.',
          riskLevel: isExfil ? 'Critical' : 'Medium',
          isSimulatedThreat: true,
          scenario: 'Suspicious Data Transfer'
        });
      }
      return events;
    }
  },

  'Unusual Login Behaviour': {
    name: 'Unusual Login Behaviour',
    description: 'Simulates impossible travel velocities, unusual login hours, anomalous user agents, and administrative privilege escalation attempts.',
    defaultEventCount: 25,
    generateEvents: (count: number, sourceName: string) => {
      const events: SimulationEvent[] = [];
      const now = Date.now();

      const items = [
        { desc: 'IAM Console Login from Singapore (Valid IP)', threat: false, cls: 'Likely False Positive' as const, risk: 'Low' as const, prob: 8, rsk: 9, reason: 'Valid MFA authenticated developer session in home office territory.' },
        { desc: 'API Token AssumeRole: ReadOnlyAccess', threat: false, cls: 'Likely False Positive' as const, risk: 'Low' as const, prob: 12, rsk: 14, reason: 'Standard development audit query.' },
        { desc: 'Impossible Velocity: London Login Attempt (22 min later)', threat: true, cls: 'Potential Threat' as const, risk: 'High' as const, prob: 89, rsk: 91, reason: 'Physical travel velocity impossible between consecutive authenticated tokens.' },
        { desc: 'AssumeRole: SecurityAudit and AdministratorAccess', threat: true, cls: 'Potential Threat' as const, risk: 'Critical' as const, prob: 95, rsk: 96, reason: 'High-privilege escalation request from anomalous geographic origin.' }
      ];

      for (let i = 0; i < count; i++) {
        const item = items[i % items.length];
        const timeOffset = (count - i) * 1400;
        const timeStr = new Date(now - timeOffset).toTimeString().split(' ')[0];

        events.push({
          id: `EVT-${6000 + i}`,
          timestamp: timeStr,
          sourceIp: item.threat ? '194.26.29.112' : '103.252.118.24',
          destinationIp: 'AWS-Auth-Service',
          eventType: item.desc,
          protocol: 'HTTPS / 443',
          payloadSize: '2.1 KB',
          currentStage: 1,
          aiClassification: item.cls,
          threatProbability: item.prob,
          anomalyScore: Math.min(item.prob + 4, 98),
          behaviouralRisk: Math.min(item.prob + 6, 99),
          finalRiskScore: item.rsk,
          reason: item.reason,
          riskLevel: item.risk,
          isSimulatedThreat: item.threat,
          scenario: 'Unusual Login Behaviour'
        });
      }
      return events;
    }
  }
};

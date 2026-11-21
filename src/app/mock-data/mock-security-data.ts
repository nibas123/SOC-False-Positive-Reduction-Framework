import { SecurityAlert, Incident, DashboardMetrics } from '../core/models/security.models';

export const INITIAL_DASHBOARD_METRICS: DashboardMetrics = {
  totalAlerts: 12482,
  likelyFalsePositives: 8921,
  potentialThreats: 304,
  correlatedIncidents: 27,
  falsePositiveReductionRate: 71.5,
  alertsTrend: {
    dates: ['Nov 15', 'Nov 16', 'Nov 17', 'Nov 18', 'Nov 19', 'Nov 20', 'Nov 21'],
    rawAlerts: [1780, 1850, 1690, 1920, 1740, 1810, 1692],
    aiPrioritized: [490, 510, 470, 540, 480, 500, 485]
  },
  riskDistribution: {
    critical: 128,
    high: 476,
    medium: 2957,
    low: 8921
  },
  classificationCounts: {
    likelyFalsePositive: 8921,
    potentialThreat: 304,
    requiresInvestigation: 3257
  }
};

export const INITIAL_ALERTS: SecurityAlert[] = [
  {
    id: 'ALT-1082',
    name: 'Repeated Authentication Failures followed by Admin Login',
    sourceIp: '185.220.101.42',
    destinationIp: '10.0.1.15',
    protocol: 'SSH / 22',
    detectionType: 'Behavioral Threshold',
    detectionRule: 'SIEM-RULE-SEC-4029: Multiple Failed Logins from External Subnet',
    aiClassification: 'Potential Threat',
    riskLevel: 'Critical',
    timestamp: '2026-11-21 21:42:15',
    threatProbability: 91,
    anomalyScore: 88,
    behaviouralRisk: 84,
    finalRiskScore: 91,
    explanation: 'The source IP generated 47 authentication failures within 120 seconds followed immediately by a successful root session. This pattern sharply deviates from baseline SSH administrative behaviors.',
    shapFactors: [
      { name: 'Login Failure Velocity', impact: 0.38, description: 'Rapid sequential authentication bursts exceeding normal user retry threshold (+38%)' },
      { name: 'Unusual Geolocation ASN', impact: 0.24, description: 'Public Tor Exit Node ASN unobserved in past 90 days (+24%)' },
      { name: 'Off-Hours Administrative Access', impact: 0.19, description: 'Session initiated at 03:12 UTC on production domain controller (+19%)' },
      { name: 'Internal Host Criticality', impact: 0.10, description: 'Target system hosts central Kerberos KDC database (+10%)' }
    ],
    status: 'Confirmed Threat',
    scenarioOrigin: 'Brute Force Attack'
  },
  {
    id: 'ALT-1083',
    name: 'Scheduled Vulnerability Scanner Internal Sweep',
    sourceIp: '10.0.4.50',
    destinationIp: '10.0.1.0/24',
    protocol: 'TCP / Multi',
    detectionType: 'Signature Heuristic',
    detectionRule: 'SIEM-RULE-NET-1102: Port Scan Burst on Subnet',
    aiClassification: 'Likely False Positive',
    riskLevel: 'Low',
    timestamp: '2026-11-21 21:15:00',
    threatProbability: 8,
    anomalyScore: 12,
    behaviouralRisk: 5,
    finalRiskScore: 9,
    explanation: 'Traffic matches registered Nessus security scanner appliance fingerprint during pre-approved Thursday maintenance window. Benign internal scanning activity.',
    shapFactors: [
      { name: 'Known Scanner Whitelist Asset', impact: -0.45, description: 'Source IP registered as authorized vulnerability auditing engine (-45%)' },
      { name: 'Maintenance Schedule Match', impact: -0.32, description: 'Temporal alignment with approved IT Operations scan window (-32%)' },
      { name: 'Predictable Synthetic Headers', impact: -0.15, description: 'TCP flags conform to Nessus audit banner signatures (-15%)' }
    ],
    status: 'Dismissed (False Positive)',
    scenarioOrigin: 'Normal Network Activity'
  },
  {
    id: 'ALT-1084',
    name: 'High-Volume Encrypted Outbound Data Stream',
    sourceIp: '10.0.2.88',
    destinationIp: '198.51.100.120',
    protocol: 'HTTPS / 443',
    detectionType: 'ML Anomaly',
    detectionRule: 'SIEM-RULE-EXF-8812: Anomalous Outbound Transfer Volume',
    aiClassification: 'Potential Threat',
    riskLevel: 'High',
    timestamp: '2026-11-21 20:58:33',
    threatProbability: 84,
    anomalyScore: 89,
    behaviouralRisk: 81,
    finalRiskScore: 86,
    explanation: 'Workstation transmitted 4.8 GB of encrypted payloads to an unclassified external IP with no historical reputation within 15 minutes.',
    shapFactors: [
      { name: 'Data Transfer Volume Z-Score', impact: 0.42, description: 'Outbound bytes 4.6 standard deviations above departmental baseline (+42%)' },
      { name: 'Uncategorized External IP Destination', impact: 0.26, description: 'Destination lacks CDN or cloud provider verification (+26%)' },
      { name: 'Non-Standard Process Owner', impact: 0.18, description: 'Data egress spawned by PowerShell sub-process (+18%)' }
    ],
    status: 'New',
    scenarioOrigin: 'Suspicious Data Transfer'
  },
  {
    id: 'ALT-1085',
    name: 'Rapid Horizontal Port Reconnaissance',
    sourceIp: '45.33.32.156',
    destinationIp: '10.0.1.10',
    protocol: 'TCP SYN',
    detectionType: 'Rule-Based SIEM',
    detectionRule: 'SIEM-RULE-REC-2041: TCP SYN Port Sweep Detected',
    aiClassification: 'Requires Investigation',
    riskLevel: 'Medium',
    timestamp: '2026-11-21 20:30:11',
    threatProbability: 62,
    anomalyScore: 68,
    behaviouralRisk: 55,
    finalRiskScore: 64,
    explanation: 'Sequential probes against ports 21, 22, 80, 443, 3389, and 8080. External firewall dropped majority of packets; correlation with perimeter sensors recommended.',
    shapFactors: [
      { name: 'Multi-Port Scanning Cadence', impact: 0.35, description: 'High-frequency SYN probes across privileged service ports (+35%)' },
      { name: 'Firewall Drop Efficacy', impact: -0.20, description: 'Perimeter ACL successfully blocked ingress connection states (-20%)' },
      { name: 'Host Public Exposure Status', impact: 0.15, description: 'Target gateway is configured in DMZ segment (+15%)' }
    ],
    status: 'Under Investigation',
    scenarioOrigin: 'Port Scanning'
  },
  {
    id: 'ALT-1086',
    name: 'Cloud Infrastructure API Access from Anomalous City',
    sourceIp: '194.26.29.112',
    destinationIp: 'AWS-API-Gateway',
    protocol: 'HTTPS / 443',
    detectionType: 'Threat Intel Match',
    detectionRule: 'SIEM-RULE-CLD-9102: Impossible Travel Detected on IAM User',
    aiClassification: 'Potential Threat',
    riskLevel: 'High',
    timestamp: '2026-11-21 19:44:02',
    threatProbability: 87,
    anomalyScore: 91,
    behaviouralRisk: 78,
    finalRiskScore: 89,
    explanation: 'IAM Principal "dev-admin-sam" assumed role from London 22 minutes after an active session in Singapore, indicating impossible physical travel velocity.',
    shapFactors: [
      { name: 'Impossible Velocity Index', impact: 0.44, description: 'Physical travel velocity calculated at 6,200 km/h between login tokens (+44%)' },
      { name: 'MFA Status Bypassed', impact: 0.22, description: 'Session initiated via programmatic STS session token (+22%)' },
      { name: 'Sensitive IAM Role Invocation', impact: 0.23, description: 'AssumeRole called for SecurityAudit and BillingMaster policies (+23%)' }
    ],
    status: 'New',
    scenarioOrigin: 'Unusual Login Behaviour'
  },
  {
    id: 'ALT-1087',
    name: 'Automated Database Backup Archive Sync',
    sourceIp: '10.0.3.12',
    destinationIp: '10.0.9.40',
    protocol: 'TCP / 5432',
    detectionType: 'Behavioral Threshold',
    detectionRule: 'SIEM-RULE-DB-3301: Heavy Query Load on PostgreSQL Cluster',
    aiClassification: 'Likely False Positive',
    riskLevel: 'Low',
    timestamp: '2026-11-21 19:00:10',
    threatProbability: 6,
    anomalyScore: 9,
    behaviouralRisk: 4,
    finalRiskScore: 7,
    explanation: 'Nightly incremental backup replication job executed by verified cron daemon `pg_dump_service`.',
    shapFactors: [
      { name: 'Consistent Daily Timing', impact: -0.48, description: 'Transaction start matches 19:00 daily cron table (-48%)' },
      { name: 'Internal Service Account Credential', impact: -0.30, description: 'Service certificate validated by local CA (-30%)' }
    ],
    status: 'Dismissed (False Positive)',
    scenarioOrigin: 'Normal Network Activity'
  },
  {
    id: 'ALT-1088',
    name: 'Kerberoast Service Ticket Request Burst',
    sourceIp: '10.0.2.14',
    destinationIp: '10.0.1.10',
    protocol: 'Kerberos / 88',
    detectionType: 'ML Anomaly',
    detectionRule: 'SIEM-RULE-AD-7740: TGS Request for RC4 SPN Accounts',
    aiClassification: 'Potential Threat',
    riskLevel: 'Critical',
    timestamp: '2026-11-21 18:22:50',
    threatProbability: 95,
    anomalyScore: 92,
    behaviouralRisk: 88,
    finalRiskScore: 94,
    explanation: 'Standard workstation requested Kerberos TGS tickets with legacy RC4_HMAC encryption for 14 privileged Service Principal Names simultaneously.',
    shapFactors: [
      { name: 'Legacy RC4 Encryption Request', impact: 0.39, description: 'Down-negotiation to weak RC4 cipher typical of ticket cracking tools (+39%)' },
      { name: 'SPN Enumeration Velocity', impact: 0.31, description: '14 service principal requests in under 4 seconds (+31%)' },
      { name: 'Standard User Account Context', impact: 0.24, description: 'Request originated from non-administrative employee workstation (+24%)' }
    ],
    status: 'Escalated',
    scenarioOrigin: 'Mixed Attack Scenario'
  },
  {
    id: 'ALT-1089',
    name: 'Domain NTP Time Synchronization Jitter',
    sourceIp: '10.0.2.204',
    destinationIp: '10.0.1.1',
    protocol: 'UDP / 123',
    detectionType: 'Signature Heuristic',
    detectionRule: 'SIEM-RULE-NET-0082: Anomalous UDP Spike on Port 123',
    aiClassification: 'Likely False Positive',
    riskLevel: 'Low',
    timestamp: '2026-11-21 17:55:04',
    threatProbability: 4,
    anomalyScore: 8,
    behaviouralRisk: 3,
    finalRiskScore: 5,
    explanation: 'Slight clock drift recalibration following virtual host hypervisor vMotion. Standard protocol adherence verified.',
    shapFactors: [
      { name: 'Packet Size Compliance', impact: -0.50, description: 'Standard 48-byte NTP packet payload verified (-50%)' },
      { name: 'Internal Domain NTP Server', impact: -0.35, description: 'Target is designated Active Directory PDC Emulator (-35%)' }
    ],
    status: 'Dismissed (False Positive)',
    scenarioOrigin: 'Normal Network Activity'
  },
  {
    id: 'ALT-1090',
    name: 'Suspicious Base64 Encoded PowerShell Execution',
    sourceIp: '10.0.2.45',
    destinationIp: '10.0.2.1',
    protocol: 'WMI / 135',
    detectionType: 'Behavioral Threshold',
    detectionRule: 'SIEM-RULE-EDR-5521: Obfuscated PowerShell Command',
    aiClassification: 'Requires Investigation',
    riskLevel: 'High',
    timestamp: '2026-11-21 17:10:45',
    threatProbability: 76,
    anomalyScore: 82,
    behaviouralRisk: 74,
    finalRiskScore: 78,
    explanation: 'Endpoint executed powershell.exe with flags `-NoP -NonI -W Hidden -Enc`. Deobfuscated payload retrieved software inventory for internal IT asset tool.',
    shapFactors: [
      { name: 'Command-Line Entropy', impact: 0.40, description: 'High Shannon entropy in base64 payload string (+40%)' },
      { name: 'Hidden Window Invocation', impact: 0.25, description: 'Process spawned with hidden window attributes (+25%)' },
      { name: 'Known Parent Process', impact: -0.15, description: 'Parent binary is verified IT asset agent agent.exe (-15%)' }
    ],
    status: 'Under Investigation',
    scenarioOrigin: 'Suspicious Data Transfer'
  }
];

export const INITIAL_INCIDENTS: Incident[] = [
  {
    id: 'INC-2024-001',
    title: 'Coordinated Multi-Vector Authentication Attack on Active Directory',
    severity: 'Critical',
    correlatedAlertCount: 8,
    firstDetected: '2026-11-21 18:22:50',
    lastActivity: '2026-11-21 21:42:15',
    status: 'Investigating',
    summary: 'Correlated attack sequence initiating with external brute-force credential stuffing (185.220.101.42), successful admin compromise, followed by internal Kerberoasting ticket extraction on domain controllers.',
    commonEntity: 'IP: 185.220.101.42 & Host: 10.0.1.15 (DC-PROD-01)',
    mitreTechnique: {
      id: 'T1110.001',
      name: 'Password Guessing & Brute Force',
      tactic: 'Credential Access',
      url: 'https://attack.mitre.org/techniques/T1110/001/'
    },
    analystNotes: [
      'Source IP added to perimeter blackhole list at 21:48 UTC.',
      'Administrator account `svc_admin_kdc` credentials revoked and forced rotated.',
      'Active Directory security event 4769 audited for compromised service tickets.'
    ],
    correlatedAlertIds: ['ALT-1082', 'ALT-1088'],
    timeline: [
      { time: '18:22:50', event: 'Kerberoasting ticket requests burst detected', severity: 'Critical', details: '14 service ticket requests submitted via RC4 encryption' },
      { time: '20:30:11', event: 'Reconnaissance port sweep on perimeter', severity: 'Medium', details: 'Scanning targeting administrative SSH/RDP ports' },
      { time: '21:42:15', event: 'SSH Brute Force credential success', severity: 'Critical', details: '47 failed attempts followed by root session instantiation' }
    ]
  },
  {
    id: 'INC-2024-002',
    title: 'Anomalous Cloud Privilege Escalation & Impossible Travel',
    severity: 'High',
    correlatedAlertCount: 4,
    firstDetected: '2026-11-21 19:44:02',
    lastActivity: '2026-11-21 20:15:30',
    status: 'Open',
    summary: 'Identity threat detected on IAM principal `dev-admin-sam`. API keys assumed high-privilege audit roles from Eastern Europe 22 minutes after APAC developer console activity.',
    commonEntity: 'User: dev-admin-sam / IP: 194.26.29.112',
    mitreTechnique: {
      id: 'T1078.004',
      name: 'Valid Accounts: Cloud Accounts',
      tactic: 'Defense Evasion / Initial Access',
      url: 'https://attack.mitre.org/techniques/T1078/004/'
    },
    analystNotes: [
      'AWS Session tokens invalidated via AWS CLI admin revoke command.',
      'Developer confirmed they did not travel or use foreign proxy services.'
    ],
    correlatedAlertIds: ['ALT-1086'],
    timeline: [
      { time: '19:44:02', event: 'Impossible Travel Alert Triggered', severity: 'High', details: 'London API call 22 min post Singapore login' },
      { time: '20:02:18', event: 'AssumeRole: SecurityAudit Policy', severity: 'High', details: 'Role permission escalation attempted' }
    ]
  },
  {
    id: 'INC-2024-003',
    title: 'Suspicious Workstation Data Staging & Exfiltration Attempt',
    severity: 'High',
    correlatedAlertCount: 3,
    firstDetected: '2026-11-21 17:10:45',
    lastActivity: '2026-11-21 20:58:33',
    status: 'Open',
    summary: 'Finance subnet workstation exhibited obfuscated script execution followed by multi-gigabyte encrypted egress to an unclassified foreign destination.',
    commonEntity: 'Host: 10.0.2.88 (FIN-WS-088)',
    mitreTechnique: {
      id: 'T1048.003',
      name: 'Exfiltration Over Alternative Protocol: Encrypted Stream',
      tactic: 'Exfiltration',
      url: 'https://attack.mitre.org/techniques/T1048/003/'
    },
    analystNotes: [
      'Host isolated from local VLAN pending memory acquisition and forensics.',
      'Firewall connection table flushed for destination IP 198.51.100.120.'
    ],
    correlatedAlertIds: ['ALT-1084', 'ALT-1090'],
    timeline: [
      { time: '17:10:45', event: 'Obfuscated PowerShell Execution', severity: 'High', details: 'Encoded script executed from temp user folder' },
      { time: '20:58:33', event: 'High-Volume Egress Burst (4.8 GB)', severity: 'High', details: 'Encrypted transfer over port 443 to external node' }
    ]
  }
];

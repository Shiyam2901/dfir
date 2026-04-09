export const incidentsData = [
  {
    id: "INC-001",
    resource: "k8s-pod-xyz",
    severity: "High",
    status: "Active",
    time: "10 mins ago",
    actions: ["Isolated", "Snapshot Created"],
    logs: [
      "[10:01:23] [CRITICAL] Suspicious process detected: /tmp/crypto_miner", 
      "[10:02:15] [WARN] Outbound traffic spike on port 4444 to 192.168.1.100", 
      "[10:02:50] [INFO] Container isolation triggered automatically"
    ],
    metrics: { cpu: "99%", memory: "85%" }
  },
  {
    id: "INC-002",
    resource: "db-vm-04",
    severity: "Medium",
    status: "Isolated",
    time: "2 hours ago",
    actions: ["Network Isolated", "DB Access Revoked"],
    logs: [
      "[08:15:00] [WARN] Multiple failed login attempts for user 'admin'", 
      "[08:15:30] [INFO] Rate limiting applied to IP 203.0.113.45",
      "[08:20:10] [WARN] Unexpected geographic login location detected (Non-US)"
    ],
    metrics: { cpu: "45%", memory: "60%" }
  },
  {
    id: "INC-003",
    resource: "web-pod-alpha",
    severity: "Low",
    status: "Resolved",
    time: "1 day ago",
    actions: ["Pod Restarted"],
    logs: [
      "[YDAY 14:00:23] [INFO] Memory limits exceeded (95%)",
      "[YDAY 14:05:00] [INFO] OOM kill triggered by Kubernetes",
      "[YDAY 14:05:10] [INFO] Pod successfully restarted and healthy"
    ],
    metrics: { cpu: "10%", memory: "100%" }
  }
];

export const threatTrends = [
  { name: 'Mon', active: 4, resolved: 3 },
  { name: 'Tue', active: 3, resolved: 5 },
  { name: 'Wed', active: 5, resolved: 4 },
  { name: 'Thu', active: 7, resolved: 6 },
  { name: 'Fri', active: 2, resolved: 8 },
  { name: 'Sat', active: 1, resolved: 5 },
  { name: 'Sun', active: 3, resolved: 4 },
];

export const mockLogs = [
  { id: 1, time: "2026-04-09 10:15:00", level: "CRITICAL", source: "falco", message: "Terminal shell in container (user=root pod=api-server-123)" },
  { id: 2, time: "2026-04-09 10:14:22", level: "WARN", source: "vpc-flow", message: "Unusual traffic spike to external IP 185.15.x.x" },
  { id: 3, time: "2026-04-09 10:12:05", level: "INFO", source: "k8s-audit", message: "Secret 'db-credentials' accessed by serviceaccount 'default'" },
  { id: 4, time: "2026-04-09 10:10:00", level: "CRITICAL", source: "falco", message: "File modification in /etc/ (user=root pod=proxy-55)" },
  { id: 5, time: "2026-04-09 10:05:11", level: "INFO", source: "auth", message: "User 'jdoe' logged into AWS Console" },
  { id: 6, time: "2026-04-09 09:55:40", level: "WARN", source: "guardduty", message: "EC2 instance querying known malicious domain" },
];

export const DashboardTableData = [
  {
    name: "Web App Scan",
    type: "Full",
    status: "Completed",
    progress: 100,
    vulnerabilities: { Critical: 2, High: 5, Medium: 10, Low: 15 },
    lastScan: "4",
  },
  {
    name: "API Scan",
    type: "Quick",
    status: "Scheduled",
    progress: 50,
    vulnerabilities: { Critical: 0, High: 0, Medium: 0, Low: 0 },
    lastScan: "4",
  },
  {
    name: "Database Security Scan",
    type: "Greybox",
    status: "Completed",
    progress: 100,
    vulnerabilities: { Critical: 1, High: 3, Medium: 5, Low: 8 },
    lastScan: "3",
  },
  {
    name: "Network Scan",
    type: "Blackbox",
    status: "Failed",
    progress: 20,
    vulnerabilities: { Critical: 0, High: 1, Medium: 2, Low: 4 },
    lastScan: "2",
  },
  {
    name: "Mobile App Scan",
    type: "Incomplete",
    status: "Completed",
    progress: 100,
    vulnerabilities: { Critical: 0, High: 2, Medium: 4, Low: 7 },
    lastScan: "1",
  },
  {
    name: "Cloud Security Scan",
    type: "Bluebox",
    status: "Scheduled",
    progress: 70,
    vulnerabilities: { Critical: 0, High: 0, Medium: 0, Low: 0 },
    lastScan: "5",
  },
  {
    name: "IoT Device Scan",
    type: "Quick",
    status: "Completed",
    progress: 100,
    vulnerabilities: { Critical: 1, High: 0, Medium: 3, Low: 5 },
    lastScan: "8",
  },
  {
    name: "Firewall Config Scan",
    type: "Fail",
    status: "Failed",
    progress: 10,
    vulnerabilities: { Critical: 0, High: 2, Medium: 1, Low: 0 },
    lastScan: "9",
  },
  {
    name: "Penetration Test Scan",
    type: "Full",
    status: "Completed",
    progress: 100,
    vulnerabilities: { Critical: 3, High: 4, Medium: 7, Low: 6 },
    lastScan: "2",
  },
  {
    name: "Server Hardening Scan",
    type: "Quick",
    status: "Completed",
    progress: 100,
    vulnerabilities: { Critical: 0, High: 1, Medium: 2, Low: 3 },
    lastScan: "5",
  },
  {
    name: "Container Security Scan",
    type: "Failed",
    status: "Scheduled",
    progress: 60,
    vulnerabilities: { Critical: 0, High: 0, Medium: 0, Low: 0 },
    lastScan: "1",
  },
  {
    name: "Endpoint Security Scan",
    type: "Redbox",
    status: "Completed",
    progress: 100,
    vulnerabilities: { Critical: 2, High: 3, Medium: 5, Low: 7 },
    lastScan: "6",
  },
];

export const orgInfoData = [
  {
  org: "Project X",
  owner: "Nammagiri",
  totalScans: 10,
  schedule: 1000,
  rescan: 100,
  failedScan: 40,
  lastUpdated: "10 mins ago",
}];

export const orgStatsData = [{
  Critical: { count: 86, change: "+2% Today" },
  High: { count: 60, change: "+0.9% Yesterday" },
  Medium: { count: 45, change: "+1% Yesterday" },
  Low: { count: 55, change: "+1.5% Today" },
}];


export const scanBarData = {
  progress: 40,
  status: "Running...",
  scanDetails: {
    type: "Grey Box",
    target: "google.com",
    startTime: "Nov 22, 09:00AM",
    credentials: "2 Active",
    files: "Control.pdf",
    checklists: "40/350"
  },
  activityLogs: [
    { time: "09:01:02", text: "I'll begin a systematic penetration test on helpdesk. democorp.com. Let me start with reconnaissance and enumeration." },
    { time: "09:05:12", text: "Good! target is online. Now let me perform port scanning to identify running services." },
    { time: "09:10:33", text: "Good! target is online. Now let me perform port scanning to identify running services." },
    { time: "09:15:42", text: `Great! I found a login page for a Help Desk Platform. I can see a useful comment: "TODO: Delete the testing account (test: test)". Let me test this credential. The login redirects to /password/test. Let me follow that path and explore it.` },
    { time: "04:15:30", text: `The POST method is not allowed on /password/test. Let me check what the JavaScript does - it posts to '#' which means the current page. Let me try a different approach.` },
    { time: "01:09:42", text: `It redirects back to /password/test. Let me check if there's an /api endpoint or look for other paths. Let me also try exploring with the test:test password directly on other endpoints.` },
    { time: "07:35:55", text: `'X-UserId: 10032' The dashboard shows "Welcome, John Doe". This suggests an ** IDOR vulnerability ** - I can access any user's dashboard by just changing the X-UserId header. Let me explore more of the application ... Great! I can access the dashboard using the header.` }
  ],
  findings: [
    { severity: "Critical", severityColor: "bg-red-600", time: "09:12AM", title: "SQL Injection", path: "/login" },
    { severity: "High", severityColor: "bg-orange-500", time: "09:14AM", title: "XSS Vulnerability", path: "/search" },
    { severity: "Medium", severityColor: "bg-yellow-400", time: "09:16AM", title: "Open Redirect", path: "/redirect" },
    { severity: "Low", severityColor: "bg-green-500", time: "09:18AM", title: "HTTP Header Missing", path: "/home" }
  ]
};


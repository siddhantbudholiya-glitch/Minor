// Demo data with the SAME shape the FastAPI backend returns from POST /analyze.
// Lets you build and test the UI without running the backend.

export const MOCK_PHISHING = {
  evidence: { sha256: "1b680f34359ccf7743f1fd4f512ed6eac56a2f3c58a88b355ef23c0c102321e5", size_bytes: 2410 },
  headers: {
    from_name: "SBI Bank Support",
    from_addr: "alert@sbi-secure-login.xyz",
    from_domain: "sbi-secure-login.xyz",
    reply_to_domain: "gmail-support-team.click",
    return_path_domain: "mailer-x77.top",
    to: "student@example.com",
    subject: "URGENT: Your account will be blocked within 24 hours - verify now",
    date: "Mon, 12 Oct 2026 04:45:00 +0000",
    message_id: "<fake-001@sbi-secure-login.xyz>",
  },
  authentication: { spf: "fail", dkim: "none", dmarc: "fail" },
  forensics: {
    hops: [
      { from_host: "localhost", by_host: "mail.sbi-secure-login.xyz", ips: ["192.168.1.10"], public_ips: [], timestamp: "2026-10-12T04:45:00+00:00" },
      { from_host: "mail.sbi-secure-login.xyz", by_host: "relay.hostingco.net", ips: ["203.0.113.45"], public_ips: ["203.0.113.45"], timestamp: "2026-10-12T04:45:01+00:00" },
      { from_host: "relay.hostingco.net", by_host: "mx.google.com", ips: ["198.51.100.20"], public_ips: ["198.51.100.20"], timestamp: "2026-10-12T04:45:05+00:00" },
      { from_host: "mx.google.com", by_host: "mail.example-victim.in", ips: ["142.250.0.1"], public_ips: ["142.250.0.1"], timestamp: "2026-10-12T04:45:09+00:00" },
    ],
    origin: { ip: "203.0.113.45", hop_index: 1, from_host: "mail.sbi-secure-login.xyz" },
    spoofing: {
      from_returnpath_mismatch: true,
      from_replyto_mismatch: true,
      suspicious_tld: true,
      display_name_spoof: true,
      lookalike_domain: true,
      brand_claimed: "sbi",
    },
  },
  // When the backend has no GeoLite2 database it returns { available: false, reason: "..." }.
  geolocation: {
    available: true,
    ip: "203.0.113.45",
    country: "Russia",
    country_code: "RU",
    city: "Moscow",
    latitude: 55.7558,
    longitude: 37.6173,
    asn: 64500,
    org: "Example Hosting Ltd (demo)",
  },
  urls: ["http://bit.ly/3xKyc99", "http://203.0.113.99/login.php"],
  attachments: [
    {
      filename: "KYC_Form.pdf.exe",
      content_type: "application/octet-stream",
      size: 28,
      sha256: "9f2b3c1a7d5e48a6b0c4e1f27a8d93b5c6e0f1a2b3c4d5e6f708192a3b4c5d6e",
      risky_extension: true,
      double_extension: true,
    },
  ],
  features: {},
  risk: {
    score: 100,
    level: "Critical",
    reasons: [
      { points: 18, reason: "SPF check failed (sender server not authorised for this domain)" },
      { points: 15, reason: "Display name claims a brand but the sending domain is not the brand's" },
      { points: 15, reason: "Sender domain imitates a well-known brand" },
      { points: 15, reason: "Link text shows one site but the link goes to another" },
      { points: 15, reason: "Attachment with double extension (e.g. file.pdf.exe)" },
      { points: 15, reason: "Urgency / pressure language (6 phrase(s)): urgent, immediately, within 24 hours" },
      { points: 12, reason: "DMARC check failed" },
      { points: 10, reason: "From domain does not match Return-Path domain" },
      { points: 10, reason: "Contains URL(s) that use a raw IP address" },
      { points: 8, reason: "Contains shortened URL(s) that hide the real destination" },
    ],
  },
};

export const MOCK_LEGIT = {
  evidence: { sha256: "ead5698c57f2b41fc589d8beeada353d900ed4505205837b2f184a78b002c0d8", size_bytes: 905 },
  headers: {
    from_name: "Priya Sharma",
    from_addr: "priya@college.edu",
    from_domain: "college.edu",
    reply_to_domain: "",
    return_path_domain: "college.edu",
    to: "student@example.com",
    subject: "Project review meeting on Friday",
    date: "Mon, 12 Oct 2026 05:32:00 +0000",
    message_id: "<fake-002@college.edu>",
  },
  authentication: { spf: "pass", dkim: "pass", dmarc: "pass" },
  forensics: {
    hops: [
      { from_host: "mail.college.edu", by_host: "mx.google.com", ips: ["198.51.100.77"], public_ips: ["198.51.100.77"], timestamp: "2026-10-12T05:32:08+00:00" },
      { from_host: "mx.google.com", by_host: "mail.example-user.in", ips: ["142.250.0.1"], public_ips: ["142.250.0.1"], timestamp: "2026-10-12T05:32:10+00:00" },
    ],
    origin: { ip: "198.51.100.77", hop_index: 0, from_host: "mail.college.edu" },
    spoofing: {
      from_returnpath_mismatch: false,
      from_replyto_mismatch: false,
      suspicious_tld: false,
      display_name_spoof: false,
      lookalike_domain: false,
      brand_claimed: null,
    },
  },
  geolocation: { available: false, reason: "GeoLite2-City.mmdb not found in data/ (or geoip2 not installed)" },
  urls: [],
  attachments: [],
  features: {},
  risk: { score: 0, level: "Low", reasons: [] },
};

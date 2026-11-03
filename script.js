const projectData = {
  soc: {
    kicker: "LAB OUTLINE / SOC",
    title: "Security Alert Investigation",
    description: "Practice triaging a simulated burst of failed logins. The goal is to reach a defensible conclusion from available evidence, not to label every unusual event as an attack.",
    steps: [
      "Use a clearly labeled sample dataset or generate fictional events locally; do not use real personal or company logs.",
      "Group events by timestamp, username, source IP, and result. Look for patterns such as repeated failures followed by a success.",
      "Write down the alert, supporting evidence, alternative explanations, severity rationale, and what additional data you would request.",
      "Create a short analyst handoff with a timeline, conclusion, and recommended next steps."
    ],
    evidence: "A sanitized sample of your query or table, a timeline, a one-page investigation report, and a screenshot of your own results."
  },
  wireshark: {
    kicker: "LAB OUTLINE / NETWORK",
    title: "Wireshark Traffic Review",
    description: "Learn to describe what a packet capture shows while separating observable facts from assumptions. Use a training capture or traffic you are authorized to inspect.",
    steps: [
      "Open a training PCAP from a reputable learning source or capture traffic from your own lab.",
      "Identify endpoints and protocols; inspect DNS queries, TCP handshakes, and connection patterns.",
      "Use display filters such as dns, tcp, or ip.addr == YOUR_LAB_IP after replacing the placeholder.",
      "Document normal observations and anything that deserves further investigation. A suspicious-looking packet alone does not prove compromise."
    ],
    evidence: "A few annotated screenshots, filters used, protocol observations, and a short findings-and-limitations summary."
  },
  splunk: {
    kicker: "LAB OUTLINE / SIEM",
    title: "Splunk Monitoring Dashboard",
    description: "Build a small dashboard from sample authentication logs to practise searches, event counting, and explaining what an analyst should investigate next.",
    steps: [
      "Install or access a permitted Splunk learning environment and import a safe sample dataset.",
      "Check the time range and field extraction before writing searches.",
      "Create searches for event totals, failed logins by user, and failures over time. Adapt field names to your dataset.",
      "Build a simple dashboard and explain what it reveals, what it does not prove, and which additional logs would help."
    ],
    evidence: "Your SPL searches, dashboard screenshot, sample data source, and a brief explanation of each panel."
  },
  phishing: {
    kicker: "LAB OUTLINE / THREAT ANALYSIS",
    title: "Phishing Email Triage",
    description: "Practise identifying indicators in a safely prepared sample email and communicating risk without clicking suspicious links or opening unexpected attachments.",
    steps: [
      "Use a training email sample or a clearly fictional message. Do not forward real sensitive emails to public analysis services.",
      "Inspect sender display name and address, reply-to, language, urgency, link destination, and header details where available.",
      "Record indicators and benign explanations; do not visit a suspicious URL to test it.",
      "Recommend reporting, blocking or containment through the appropriate process, and user communication."
    ],
    evidence: "A redacted email sample, indicator table, risk assessment, and recommended response steps."
  }
};

const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const modal = document.getElementById('projectModal');
const closeModal = () => { modal.hidden = true; document.body.style.overflow = ''; };
document.querySelectorAll('.project-detail-btn').forEach(button => {
  button.addEventListener('click', () => {
    const data = projectData[button.dataset.project];
    if (!data) return;
    document.getElementById('modalKicker').textContent = data.kicker;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalDescription').textContent = data.description;
    const list = document.getElementById('modalSteps');
    list.replaceChildren();
    data.steps.forEach(step => {
      const li = document.createElement('li');
      li.textContent = step;
      list.appendChild(li);
    });
    document.getElementById('modalEvidence').textContent = data.evidence;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('modalClose').focus();
  });
});
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalDone').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !modal.hidden) closeModal(); });

// CUSTOMIZE THESE LINKS before publishing. Keep the mailto address aligned with your public email.
const portfolioContact = {
  email: 'your.email@example.com',
  linkedin: 'https://www.linkedin.com/',
  github: 'https://github.com/'
};
document.getElementById('emailLink').href = `mailto:${portfolioContact.email}`;

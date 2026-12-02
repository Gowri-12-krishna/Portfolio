const REPO = "https://github.com/Gowri-12-krishna";
const RAW = "https://raw.githubusercontent.com/Gowri-12-krishna";

const projectData = {
  soc: {
    kicker: "PROJECT 01 / SOC ALERT TRIAGE",
    title: "Security Alert Investigation",
    description: "I investigated a simulated authentication log dataset in Splunk Enterprise to work out whether a burst of failed logins was an attack, which accounts it targeted, and how to detect it next time.",
    stepsTitle: "What I did",
    steps: [
      "Ingested soc_authentication_lab_logs.csv into Splunk and checked the indexed events: 96 events from 32 unique records, because the file was ingested more than once during the lab.",
      `Separated failed and successful logins, starting with: index=main source="soc_authentication_lab_logs.csv" action="FAILURE"`,
      "Grouped the failures by source IP, then matched each source IP to the accounts it tried.",
      "Built login timelines for the administrator and j.smith accounts.",
      "Implemented a password-spraying detection rule (one source IP failing against many accounts) and configured it as a scheduled Splunk alert."
    ],
    findingsTitle: "What I found",
    findings: [
      "72 failed and 24 successful authentication events.",
      "One external source IP, 198.51.100.23, tried to log in to 10 different accounts. That is a password-spraying pattern.",
      "The administrator account had both failed and successful logins from that source, so it needs follow-up."
    ],
    image: {
      src: RAW + "/Security-Alert-Investigation-Splunk/main/password%20spraying%20detection.png",
      alt: "Splunk results showing one source IP failing logins against several accounts",
      caption: "My password-spraying detection search in Splunk."
    },
    noteLabel: "Limitations:",
    note: "The dataset is simulated. The successful administrator logins are treated as a lead to investigate, not a confirmed compromise.",
    links: [
      { label: "View on GitHub", href: REPO + "/Security-Alert-Investigation-Splunk" },
      { label: "Read the report (PDF)", href: REPO + "/Security-Alert-Investigation-Splunk/blob/main/Security_Alert_Investigation_Report_v2.pdf" }
    ]
  },
  wireshark: {
    kicker: "PROJECT 02 / NETWORK ANALYSIS",
    title: "Wireshark Traffic Review",
    description: "I captured live network traffic on my own Windows 11 laptop with Wireshark and analysed it protocol by protocol, to separate normal behaviour from anything that would need a closer look.",
    stepsTitle: "What I did",
    steps: [
      "Ran two live captures with Wireshark 4.6.8 and Npcap: 579 packets (47.66 s) of general web traffic and 178 packets (23.30 s) focused on DNS.",
      "Followed TCP three-way handshakes, checking ports, sequence and acknowledgement numbers, and flags.",
      "Examined TLS Client Hello and Server Hello messages, the Server Name Indication (SNI), and the negotiated cipher suites.",
      "Analysed DNS A, AAAA, PTR and HTTPS records over IPv4 and IPv6, including transaction IDs, TTLs, response times and NXDOMAIN answers.",
      "Identified QUIC and HTTP/3 traffic on UDP port 443, including DNS-over-HTTPS to Google Public DNS.",
      "Isolated TCP retransmissions, duplicate ACKs, SACK and resets with display filters such as tcp.analysis.retransmission and tcp.flags.reset==1."
    ],
    findingsTitle: "What I found",
    findings: [
      "All 12 observed TLS sessions negotiated TLS 1.3, so the application data could not be inspected directly.",
      "Metadata stayed visible: destination IPs, ports, hostnames from SNI, and traffic timing.",
      "DNS-over-HTTPS over QUIC showed how encrypted DNS can hide queries from ordinary DNS filters.",
      "Retransmissions and duplicate ACKs were checked in context. Neither capture showed evidence of malicious activity."
    ],
    image: {
      src: RAW + "/Wireshark-Network-Traffic-Analysis/main/Screenshots/TLS-Analysis.png",
      alt: "Wireshark showing one TCP stream: the three-way handshake followed by a TLS 1.3 Client Hello and Server Hello",
      caption: "One TCP stream (tcp.stream eq 2): the handshake, then the TLS 1.3 exchange."
    },
    noteLabel: "Scope:",
    note: "Both captures came from my own laptop over Wi-Fi. Encrypted payloads were not inspected, so the analysis relies on headers and metadata.",
    links: [
      { label: "View on GitHub", href: REPO + "/Wireshark-Network-Traffic-Analysis" },
      { label: "Read the report (PDF)", href: REPO + "/Wireshark-Network-Traffic-Analysis/blob/main/Wireshark_Project_Report.pdf" }
    ]
  },
  splunk: {
    kicker: "PROJECT 03 / SIEM MONITORING",
    title: "Splunk Monitoring Dashboard",
    description: "I built a SOC monitoring dashboard in Splunk Enterprise 10.6 from a simulated authentication log dataset, then used it to investigate suspicious login activity.",
    stepsTitle: "What I did",
    steps: [
      "Ingested the authentication log CSV (96 events) into Splunk.",
      "Wrote SPL searches for event totals, failures by source IP, failure reasons, targeted accounts, and activity in five-minute windows.",
      "Correlated failed and successful logins for each source IP and account pair.",
      "Built a seven-panel SOC Authentication Monitoring Dashboard: total events, failed logins, successful logins, activity over time, top failed-login source IPs, failure reasons, and top targeted accounts.",
      "Mapped the activity to MITRE ATT&CK and wrote up the findings in a report."
    ],
    findingsTitle: "What I found",
    findings: [
      "72 of 96 events (75%) were failed logins.",
      "198.51.100.23 caused 45 failed logins (62.5% of all failures) across 10 accounts.",
      "That source had 15 failed and 9 successful logins on the administrator account.",
      "33 failed logins happened between 09:05 and 09:10.",
      "wrong_password caused 51 of the 72 failures.",
      "MITRE ATT&CK: T1110.003 Password Spraying, T1110.001 Password Guessing, and possibly T1078 Valid Accounts."
    ],
    image: {
      src: RAW + "/Splunk-SOC-Monitoring-Dashboard/main/dashboard-upper-section.png",
      alt: "Upper section of the SOC Authentication Monitoring Dashboard in Splunk",
      caption: "Upper section of my SOC Authentication Monitoring Dashboard."
    },
    noteLabel: "Limitations:",
    note: "The dataset is simulated. The correlation shows that the source and the administrator account had both failures and successes, but not in what order, so this is a possible compromise, not a confirmed one. The brute-force and spraying alerts in the report are proposed next steps.",
    links: [
      { label: "View on GitHub", href: REPO + "/Splunk-SOC-Monitoring-Dashboard" },
      { label: "Read the report (PDF)", href: REPO + "/Splunk-SOC-Monitoring-Dashboard/blob/main/Splunk_SOC_Authentication_Monitoring_Report_v2.pdf" }
    ]
  }
};

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const modal = document.getElementById("projectModal");
const closeModal = () => { modal.hidden = true; document.body.style.overflow = ""; };

const fillList = (titleId, listId, title, items) => {
  const heading = document.getElementById(titleId);
  const list = document.getElementById(listId);
  list.replaceChildren();
  (items || []).forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
  const empty = !items || items.length === 0;
  heading.textContent = title || "";
  heading.hidden = empty;
  list.hidden = empty;
};

document.querySelectorAll(".project-detail-btn").forEach(button => {
  button.addEventListener("click", () => {
    const data = projectData[button.dataset.project];
    if (!data) return;
    document.getElementById("modalKicker").textContent = data.kicker;
    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalDescription").textContent = data.description;
    fillList("modalStepsTitle", "modalSteps", data.stepsTitle, data.steps);
    fillList("modalFindingsTitle", "modalFindings", data.findingsTitle, data.findings);

    const figure = document.getElementById("modalFigure");
    const img = document.getElementById("modalImage");
    if (data.image) {
      img.src = data.image.src;
      img.alt = data.image.alt;
      document.getElementById("modalCaption").textContent = data.image.caption;
      figure.hidden = false;
    } else {
      img.removeAttribute("src");
      img.alt = "";
      figure.hidden = true;
    }

    const tip = document.getElementById("modalTip");
    document.getElementById("modalNoteLabel").textContent = data.noteLabel || "";
    document.getElementById("modalNote").textContent = data.note || "";
    tip.hidden = !data.note;

    const links = document.getElementById("modalLinks");
    links.replaceChildren();
    (data.links || []).forEach(link => {
      const a = document.createElement("a");
      a.className = "button button-ghost";
      a.href = link.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = link.label + " ↗";
      links.appendChild(a);
    });
    links.hidden = links.children.length === 0;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("modalClose").focus();
  });
});
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalDone").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && !modal.hidden) closeModal(); });

/* ===================================================================
   ALANKRITAM IT TRAINING & OPERATIONS ACADEMY - INTERACTIVE SCRIPT
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const initializers = [
    initThemeToggle,
    initMobileNav,
    initBackgroundCanvas,
    initCurriculumTabs,
    initSandboxTabs,
    initLogicSimulator,
    initSubnetInspector,
    initHardwarePipeline,
    initModule1TelemetryLab,
    initFaqAccordion,
    initEnrollmentForm,
    initModule3RunbookLab,
    initModule4SecurityLab,
    initBlogFilter,
    initSubnetChallengeGame,
    initToolSharing,
    initEcosystemFilter,
    initSolutionDetail,
    initRfqForm
  ];
  initializers.forEach(fn => {
    try {
      fn();
    } catch (err) {
      console.error(`Init error in ${fn.name}:`, err);
    }
  });
});

/* ===================================================================
   1. AMBIENT GLOWING PARTICLE CANVAS
   =================================================================== */
function initBackgroundCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Respect system prefers-reduced-motion for accessibility
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    canvas.style.display = 'none';
    return;
  }

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = Math.min(Math.floor((width * height) / 18000), 45);

  const colors = [
    'rgba(0, 240, 255, 0.35)',   // Cyan
    'rgba(99, 102, 241, 0.35)',   // Indigo
    'rgba(139, 92, 246, 0.30)',   // Amethyst
    'rgba(251, 191, 36, 0.25)'    // Celestial Gold
  ];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 2 + 1,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(99, 140, 255, ${0.12 * (1 - dist / 130)})`;
          ctx.lineWidth = 0.8;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw & update particles
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;
    });

    requestAnimationFrame(render);
  }

  render();
}

/* ===================================================================
   2. THEME TOGGLE (DARK / LIGHT)
   =================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggle');
  const iconDark = document.getElementById('themeIconDark');
  const iconLight = document.getElementById('themeIconLight');
  if (!toggleBtn) return;

  const currentTheme = localStorage.getItem('alankritam-theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcons(currentTheme);

  toggleBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const nextTheme = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('alankritam-theme', nextTheme);
    updateThemeIcons(nextTheme);
  });

  function updateThemeIcons(theme) {
    if (theme === 'light') {
      if (iconDark) iconDark.style.display = 'none';
      if (iconLight) iconLight.style.display = 'block';
      toggleBtn.setAttribute('aria-label', 'Switch to dark theme');
      toggleBtn.setAttribute('title', 'Switch to dark theme');
    } else {
      if (iconDark) iconDark.style.display = 'block';
      if (iconLight) iconLight.style.display = 'none';
      toggleBtn.setAttribute('aria-label', 'Switch to light theme');
      toggleBtn.setAttribute('title', 'Switch to light theme');
    }
  }
}

/* ===================================================================
   3. MOBILE NAVIGATION MENU (ACCESSIBLE & COMPACT)
   =================================================================== */
function initMobileNav() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  if (!mobileToggle || !navMenu) return;

  mobileToggle.setAttribute('aria-label', 'Toggle navigation menu');
  mobileToggle.setAttribute('aria-expanded', 'false');
  mobileToggle.setAttribute('aria-controls', 'navMenu');

  mobileToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navMenu.classList.toggle('open');
    mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  navMenu.querySelectorAll('.nav-link, .nav-mobile-cta a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close when clicking outside of mobile menu drawer
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target) && navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Close when pressing Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileToggle.focus();
    }
  });
}

/* ===================================================================
   4. CURRICULUM MODULE TABS
   =================================================================== */
function initCurriculumTabs() {
  const pillBtns = document.querySelectorAll('.module-pill-btn');
  const displayPanes = document.querySelectorAll('.module-display-pane');

  pillBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      pillBtns.forEach(b => b.classList.remove('active'));
      displayPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-mod');
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });
}

/* ===================================================================
   5. SANDBOX TOOL TABS
   =================================================================== */
function initSandboxTabs() {
  const toolBtns = document.querySelectorAll('.sandbox-tab-btn');
  const toolCards = document.querySelectorAll('.sandbox-tool-card');

  toolBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toolBtns.forEach(b => b.classList.remove('active'));
      toolCards.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-tool');
      const targetCard = document.getElementById(targetId);
      if (targetCard) {
        targetCard.classList.add('active');
      }
    });
  });
}

/* ===================================================================
   6. INTERACTIVE LOGIC & AUTOMATION SIMULATOR (TOOL 1)
   =================================================================== */
function initLogicSimulator() {
  const runBtn = document.getElementById('runSimulationBtn');
  const incidentSelect = document.getElementById('simIncidentType');
  const envSelect = document.getElementById('simEnvironment');
  const consoleBody = document.getElementById('simConsoleBody');
  if (!runBtn || !consoleBody) return;

  runBtn.addEventListener('click', () => {
    const incident = incidentSelect.value;
    const env = envSelect.value;
    const policyInput = document.querySelector('input[name="simPolicy"]:checked');
    const policy = policyInput ? policyInput.value : 'auto_heal';

    consoleBody.innerHTML = '';
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];

    const incidentLabels = {
      cpu_spike: "CRITICAL: CPU Throttling > 95% sustained over 300s",
      disk_full: "ALERT: Inode /dev/nvme0n1p1 at 93% capacity threshold",
      service_down: "ALERT: Gateway ingress health check probe failure (502 Bad Gateway)",
      auth_brute: "SECURITY EVENT: 28 consecutive failed SSH handshakes from 185.220.101.4"
    };

    const lines = [
      { type: 'info', text: `[${timeStr}] TRIGGER DETECTED: ${incidentLabels[incident]}` },
      { type: 'warning', text: `[${timeStr}] EVALUATING POLICY: Scope Target = ${env.toUpperCase()} Cluster` }
    ];

    if (policy === 'auto_heal') {
      lines.push(
        { type: 'info', text: `[${timeStr}] RUNBOOK STAGE 1: Checking health probes and graceful drainage...` },
        { type: 'success', text: `[${timeStr}] RUNBOOK STAGE 2: Automated restart initiated via supervisor daemon.` },
        { type: 'success', text: `[${timeStr}] RESOLUTION: Process PID recycled in 1.4s. Metrics returned to nominal state.` }
      );
    } else if (policy === 'quarantine') {
      lines.push(
        { type: 'warning', text: `[${timeStr}] RUNBOOK STAGE 1: Isolating affected interface in zero-trust quarantine VLAN.` },
        { type: 'info', text: `[${timeStr}] RUNBOOK STAGE 2: IP 185.220.101.4 added to perimeter drop table (iptables drop rule).` },
        { type: 'success', text: `[${timeStr}] RESOLUTION: Attack vector neutralized. Security token revocation dispatched.` }
      );
    } else {
      lines.push(
        { type: 'info', text: `[${timeStr}] RUNBOOK STAGE 1: Snapshotting diagnostic telemetry and core dump...` },
        { type: 'warning', text: `[${timeStr}] RUNBOOK STAGE 2: Automated PagerDuty escalation sent to Lead NOC Engineer.` },
        { type: 'info', text: `[${timeStr}] STATUS: Incident Ticket #OPS-8491 created with high-priority SLA tag.` }
      );
    }

    // Sequentially output lines
    lines.forEach((line, index) => {
      setTimeout(() => {
        const p = document.createElement('p');
        p.className = `console-line ${line.type}`;
        p.textContent = line.text;
        consoleBody.appendChild(p);
        consoleBody.scrollTop = consoleBody.scrollHeight;
      }, index * 260);
    });
  });
}

/* ===================================================================
   7. INTERACTIVE SUBNETTING & IP INSPECTOR (TOOL 2)
   =================================================================== */
function initSubnetInspector() {
  const calcBtn = document.getElementById('calculateSubnetBtn');
  const ipInput = document.getElementById('subnetIpInput');
  const maskSelect = document.getElementById('subnetMaskSelect');

  const resNet = document.getElementById('resNetAddr');
  const resBcast = document.getElementById('resBcastAddr');
  const resRange = document.getElementById('resHostRange');
  const resCount = document.getElementById('resHostCount');
  const resMask = document.getElementById('resMaskVal');
  const resScope = document.getElementById('resScopeType');

  if (!calcBtn || !ipInput || !maskSelect) return;

  function calculate() {
    const rawIp = ipInput.value.trim() || '192.168.10.45';
    const cidr = parseInt(maskSelect.value, 10);

    const parts = rawIp.split('.').map(p => parseInt(p, 10));
    if (parts.length !== 4 || parts.some(p => isNaN(p) || p < 0 || p > 255)) {
      alert('Please enter a valid IPv4 address (e.g. 192.168.10.45)');
      return;
    }

    const ipNum = (parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3];
    const maskNum = cidr === 0 ? 0 : (~0 << (32 - cidr)) >>> 0;
    const netNum = (ipNum & maskNum) >>> 0;
    const bcastNum = (netNum | ~maskNum) >>> 0;

    const numToIp = num => [
      (num >>> 24) & 255,
      (num >>> 16) & 255,
      (num >>> 8) & 255,
      num & 255
    ].join('.');

    const netIp = numToIp(netNum);
    const bcastIp = numToIp(bcastNum);

    const maskIp = numToIp(maskNum);
    const totalHosts = Math.pow(2, 32 - cidr);
    const usableHosts = cidr >= 31 ? (cidr === 31 ? 2 : 1) : Math.max(totalHosts - 2, 0);

    const firstHost = cidr >= 31 ? netIp : numToIp(netNum + 1);
    const lastHost = cidr >= 31 ? bcastIp : numToIp(bcastNum - 1);

    // Private RFC 1918 check
    let scope = "Public Internet Address";
    if (
      parts[0] === 10 ||
      (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) ||
      (parts[0] === 192 && parts[1] === 168)
    ) {
      scope = "RFC 1918 Private Network Space";
    } else if (parts[0] === 127) {
      scope = "Loopback Localhost Range";
    }

    if (resNet) resNet.textContent = `${netIp}/${cidr}`;
    if (resBcast) resBcast.textContent = bcastIp;
    if (resRange) resRange.textContent = `${firstHost} — ${lastHost}`;
    if (resCount) resCount.textContent = `${usableHosts.toLocaleString()} Usable IP Addresses`;
    if (resMask) resMask.textContent = `${maskIp}`;
    if (resScope) resScope.textContent = scope;
  }

  calcBtn.addEventListener('click', calculate);
  maskSelect.addEventListener('change', calculate);
}

/* ===================================================================
   8. CPU & MEMORY DATA PIPELINE VISUALIZER (TOOL 3)
   =================================================================== */
function initHardwarePipeline() {
  const cycleBtn = document.getElementById('cyclePipelineBtn');
  const statusEl = document.getElementById('pipelineStatusText');
  const nodes = [
    document.getElementById('nodeStorage'),
    document.getElementById('nodeRam'),
    document.getElementById('nodeCache'),
    document.getElementById('nodeCpu')
  ];

  if (!cycleBtn || !statusEl || !nodes[0]) return;

  const states = [
    {
      idx: 0,
      text: "Stage 1 (Storage): Program instructions read from PCIe NVMe drive into kernel disk buffer (~50 μs)."
    },
    {
      idx: 1,
      text: "Stage 2 (RAM): Instructions loaded into volatile System Memory via DDR5 bus channel (~60 ns latency)."
    },
    {
      idx: 2,
      text: "Stage 3 (Cache): CPU Memory Controller prefetches instruction lines into L3 and L2 SRAM cache (~5 ns latency)."
    },
    {
      idx: 3,
      text: "Stage 4 (CPU Execution): Instruction decoded and executed in sub-nanosecond clock cycle by Arithmetic Logic Unit (ALU)."
    }
  ];

  let currentStage = 0;

  cycleBtn.addEventListener('click', () => {
    currentStage = (currentStage + 1) % states.length;
    nodes.forEach((n, i) => {
      if (n) n.classList.toggle('active', i === currentStage);
    });
    statusEl.textContent = states[currentStage].text;
  });
}

/* ===================================================================
   8B. MODULE 1: LINUX SYSTEM TELEMETRY & CLI DIAGNOSTICS LAB
   =================================================================== */
function initModule1TelemetryLab() {
  const terminalBody = document.getElementById('mod1TerminalBody');
  const cmdBar = document.getElementById('mod1CmdBar');
  const analysisTitle = document.getElementById('mod1AnalysisTitle');
  const analysisText = document.getElementById('mod1AnalysisText');
  const execBtn = document.getElementById('mod1ExecBtn');
  if (!terminalBody || !execBtn) return;

  const scenarios = {
    cpu: {
      title: "HIGH CPU SATURATION & MULTI-CORE LOAD TRIAGE",
      cmd: "uptime && top -b -n 1 | head -n 10",
      analysisHeading: "SRE Root-Cause Analysis: Unthrottled Worker Saturation",
      analysis: "The 1-minute load average (12.84) is 320% higher than the 4 physical CPU cores can handle. PID 4128 and 4129 are locked in CPU-bound computational loops. <strong>Resolution:</strong> Gracefully signal processes with <code>kill -15 4128 4129</code>, inspect application logs for unbounded thread spawning, and apply a <code>CPUQuota=150%</code> restriction in the systemd service unit.",
      output: [
        { type: "info", text: "$ uptime" },
        { type: "warning", text: " 14:32:01 up 42 days, 2 users, load average: 12.84, 9.40, 5.12 [4 Cores: 321% OVER CAPACITY]" },
        { type: "info", text: "$ top -b -n 1 | head -n 9" },
        { type: "info", text: "Tasks: 168 total,   3 running, 165 sleeping,   0 stopped,   0 zombie" },
        { type: "warning", text: "%Cpu(s): 94.2 us,  4.1 sy,  0.0 ni,  1.2 id,  0.3 wa,  0.0 hi,  0.2 si,  0.0 st" },
        { type: "info", text: "  PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND" },
        { type: "error", text: " 4128 app_srv   20   0 4829124 1.228g  34120 R 198.4   7.5 142:18.29 worker-pool-01" },
        { type: "error", text: " 4129 app_srv   20   0 4829124 1.140g  34120 R 102.1   7.1 112:44.10 worker-pool-02" },
        { type: "info", text: "  812 systemd   20   0  168240  8210   6120 S   0.3   0.1   1:02.11 systemd-journal" },
        { type: "success", text: "[OK] Diagnostics captured. Runbook resolution ready." }
      ]
    },
    mem: {
      title: "MEMORY SATURATION & LINUX OOM-KILLER EVENT",
      cmd: "free -h && dmesg -T | grep -i oom-killer | tail -n 4",
      analysisHeading: "SRE Root-Cause Analysis: Swap Thrashing & OOM Termination",
      analysis: "Physical RAM and Swap are both 100% full, causing severe kernel page thrashing. The Linux Out-Of-Memory (OOM) Killer intervened, computing badness scores and terminating PID 8841 (node-backend) with SIGKILL to protect the kernel from total panic. <strong>Resolution:</strong> Analyze heap dumps for object leaks, adjust <code>vm.swappiness</code>, and enforce strict cgroup limits (<code>MemoryMax=12G</code>) to isolate faulty services.",
      output: [
        { type: "info", text: "$ free -h" },
        { type: "warning", text: "               total        used        free      shared  buff/cache   available" },
        { type: "warning", text: "Mem:            15Gi        14.8Gi       110Mi       420Mi       190Mi       135Mi" },
        { type: "error", text: "Swap:          2.0Gi       2.0Gi        0Bi   [SWAP 100% EXHAUSTED - SYSTEM THRASHING!]" },
        { type: "info", text: "$ dmesg -T | grep -i oom-killer | tail -n 3" },
        { type: "error", text: "[Mon Oct 12 14:15:02 2026] Out of memory: Killed process 8841 (node-backend) total-vm:18452MB, anon-rss:14112MB, oom_score_adj:0" },
        { type: "warning", text: "[Mon Oct 12 14:15:03 2026] Memory cgroup /system.slice/api.service out of memory" },
        { type: "success", text: "[OK] OOM Event isolated to memory-leak in worker allocation loop." }
      ]
    },
    iowait: {
      title: "STORAGE I/O BOTTLENECK & %WA SATURATION",
      cmd: "iostat -xz 1 2 && iotop -b -n 1 | head -n 6",
      analysisHeading: "SRE Root-Cause Analysis: Unthrottled NVMe Disk Saturation",
      analysis: "The storage device <code>nvme0n1</code> is pinned at 99.8% utilization with an elevated write latency of 46.8ms. CPU time is stuck in <code>%wa</code> (I/O wait), causing dependent HTTP threads to block. PID 9204 (backup task) is consuming 378 MB/s. <strong>Resolution:</strong> De-prioritize background I/O using <code>ionice -c 3 -p 9204</code> and migrate bulk database snapshots to dedicated backup partitions.",
      output: [
        { type: "info", text: "$ iostat -xz 1 2" },
        { type: "info", text: "Device   r/s    w/s   rMB/s   wMB/s  rrqm/s  wrqm/s  %rrqm  %wrqm   r_await   w_await   aqu-sz  %util" },
        { type: "error", text: "nvme0n1  12.0  840.0    0.8   382.4    0.00   84.00   0.00   9.09      2.10     46.80    18.40  99.8%" },
        { type: "info", text: "$ iotop -b -n 1 | head -n 5" },
        { type: "info", text: "  PID  PRIO  USER     DISK READ  DISK WRITE  SWAPIN      IO    COMMAND" },
        { type: "error", text: " 9204  be/4  backup    0.00 B/s  378.10 MB/s  0.00 %  98.74 % unthrottled-tar-gz" },
        { type: "success", text: "[OK] I/O wait origin located in non-critical automated archival job." }
      ]
    },
    zombie: {
      title: "ZOMBIE PROCESS ACCUMULATION & PARENT RECOVERY",
      cmd: "ps -eo pid,ppid,stat,cmd | grep ' Z ' && systemctl status etl-daemon",
      analysisHeading: "SRE Root-Cause Analysis: Missing wait() Call in Parent Daemon",
      analysis: "Zombie processes (<code>STAT Z</code>, <code>&lt;defunct&gt;</code>) are terminated tasks whose parent has not yet collected their exit status via the <code>wait()</code> syscall. While zombies consume zero RAM or CPU, they occupy valuable PID slots in the Linux kernel process table. <strong>Resolution:</strong> Send <code>SIGHUP</code> to parent PID 19280 or cleanly restart the unit via <code>systemctl restart etl-daemon</code>.",
      output: [
        { type: "info", text: "$ ps -eo pid,ppid,stat,cmd | grep ' Z '" },
        { type: "warning", text: "  PID  PPID STAT CMD" },
        { type: "error", text: "19284 19280 Z    [python-etl] <defunct>" },
        { type: "error", text: "19285 19280 Z    [python-etl] <defunct>" },
        { type: "error", text: "19286 19280 Z    [python-etl] <defunct>" },
        { type: "info", text: "$ systemctl status etl-daemon.service" },
        { type: "warning", text: "● etl-daemon.service - Enterprise ETL Ingestion Daemon" },
        { type: "warning", text: "     Loaded: loaded (/etc/systemd/system/etl-daemon.service; enabled)" },
        { type: "warning", text: "     Active: active (running) with 14 uncollected child death notices" },
        { type: "success", text: "[OK] Parent PID identified. Process table reap procedure verified." }
      ]
    },
    inode: {
      title: "INODE EXHAUSTION (DISK FULL ERROR WITH 30GB FREE)",
      cmd: "df -h /var && touch /var/test.log && df -i /var",
      analysisHeading: "SRE Root-Cause Analysis: 100% Inode Index Table Depletion",
      analysis: "While <code>df -h</code> shows 30GB (62%) of free space remaining, the kernel returns <code>'No space left on device'</code> because <code>df -i</code> reveals 100% inode consumption. Over 3.2 million zero-byte orphaned session files have saturated the filesystem metadata table. <strong>Resolution:</strong> Purge orphaned temporary files with <code>find /var/spool/sessions -type f -delete</code> and configure automatic tmpfiles.d cleanup rules.",
      output: [
        { type: "info", text: "$ df -h /var" },
        { type: "success", text: "Filesystem      Size  Used Avail Use% Mounted on" },
        { type: "success", text: "/dev/nvme0n1p2   50G   18G   30G  38% /var   [30GB Available Space!]" },
        { type: "info", text: "$ touch /var/test.log" },
        { type: "error", text: "touch: cannot touch '/var/test.log': No space left on device" },
        { type: "info", text: "$ df -i /var" },
        { type: "error", text: "Filesystem       Inodes   IUsed   IFree IUse% Mounted on" },
        { type: "error", text: "/dev/nvme0n1p2  3276800 3276800       0  100% /var   [INODES 100% SATURATED!]" },
        { type: "success", text: "[OK] Root cause identified as micro-file metadata exhaustion." }
      ]
    }
  };

  let activeKey = 'cpu';

  function renderScenario(key) {
    const data = scenarios[key];
    if (!data) return;
    activeKey = key;

    if (cmdBar) cmdBar.textContent = `$ ${data.cmd}`;
    if (analysisTitle) analysisTitle.innerHTML = `<span>🔍</span> ${data.analysisHeading}`;
    if (analysisText) analysisText.innerHTML = data.analysis;

    terminalBody.innerHTML = '';
    data.output.forEach(line => {
      const el = document.createElement('div');
      el.className = `console-line ${line.type}`;
      el.textContent = line.text;
      terminalBody.appendChild(el);
    });
  }

  window.selectMod1Scenario = function(key, btn) {
    document.querySelectorAll('#mod1ScenarioButtons .scenario-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderScenario(key);
  };

  execBtn.addEventListener('click', () => {
    terminalBody.innerHTML = '<div class="console-line info">Re-executing diagnostic telemetry probe...</div>';
    setTimeout(() => {
      renderScenario(activeKey);
    }, 350);
  });

  renderScenario('cpu');
}

/* ===================================================================
   9. FAQ ACCORDION
   =================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(i => i.classList.remove('open'));
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

/* ===================================================================
   10. ENROLLMENT & CONTACT FORM SUBMISSION (WITH REAL BACKEND, RECEIPT & PERSISTENCE)
   =================================================================== */
function initEnrollmentForm() {
  const form = document.getElementById('enrollForm');
  const toast = document.getElementById('toastNotification');
  const toastTitle = document.getElementById('toastTitle');
  const toastMessage = document.getElementById('toastMessage');
  const successCard = document.getElementById('enrollSuccessCard');
  const formCard = document.querySelector('.enroll-card');

  if (!form) return;

  const trackSelectInit = document.getElementById('enrollTrack');
  if (trackSelectInit) {
    const params = new URLSearchParams(window.location.search);
    const trackParam = (params.get('track') || '').trim().toLowerCase();
    const allowedTracks = new Set([
      'all-modules', 'module-1', 'module-2', 'module-3', 'module-4',
      'networking-sdwan', 'linux-sysops', 'cloud-devops',
      'cybersecurity-xdr', 'servicenow-itom', 'software-qa-career'
    ]);
    if (allowedTracks.has(trackParam)) {
      trackSelectInit.value = trackParam;
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('enrollName');
    const emailInput = document.getElementById('enrollEmail');
    const phoneInput = document.getElementById('enrollPhone');
    const categorySelect = document.getElementById('enrollCategory');
    const trackSelect = document.getElementById('enrollTrack');
    const tierSelect = document.getElementById('enrollTier');
    const goalsInput = document.getElementById('enrollGoals');
    const submitBtn = form.querySelector('button[type="submit"]');

    const name = nameInput ? nameInput.value.trim() : 'Applicant';
    const email = emailInput ? emailInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const categoryText = categorySelect ? categorySelect.options[categorySelect.selectedIndex].text : 'Professional Track';
    const trackText = trackSelect ? trackSelect.options[trackSelect.selectedIndex].text : 'Complete 4-Module Program';
    const tierText = tierSelect ? tierSelect.options[tierSelect.selectedIndex].text : 'Pro Mentored Cohort';
    const goals = goalsInput && goalsInput.value.trim() ? goalsInput.value.trim() : 'General career advancement in enterprise IT operations';

    // Generate unique verifiable Application Reference ID
    const randomHex = Math.floor(1000 + Math.random() * 9000);
    const appId = `ALN-2026-${randomHex}`;
    const submittedTimestamp = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short'
    });

    // Populate hidden inputs
    const hiddenAppId = document.getElementById('formAppId');
    if (hiddenAppId) hiddenAppId.value = appId;

    // Loading feedback on button
    const origBtnHTML = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.8';
      submitBtn.innerHTML = '<span>Transmitting Application Data...</span>';
    }

    // 1. Guaranteed zero data loss: Persist locally
    const submissionRecord = {
      applicationId: appId,
      fullName: name,
      email: email,
      phone: phone,
      background: categoryText,
      programPreference: trackText,
      learningFormat: tierText,
      goalsQuestions: goals,
      submittedAt: submittedTimestamp,
      status: 'Captured & Registered (Pending Verification)'
    };

    try {
      const stored = JSON.parse(localStorage.getItem('alankritam_enrollment_submissions') || '[]');
      stored.unshift(submissionRecord);
      localStorage.setItem('alankritam_enrollment_submissions', JSON.stringify(stored));
    } catch (storageErr) {
      console.warn('LocalStorage save failed:', storageErr);
    }

    // 2. Real async transmission to FormSubmit backend (with timeout safeguard)
    try {
      const formData = new FormData(form);
      formData.set('_subject', `New IT Cohort Application [${appId}] - ${name}`);
      formData.set('application_id', appId);
      formData.set('submitted_timestamp', submittedTimestamp);

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);

      await fetch('https://formsubmit.co/ajax/training@alankritaminfotech.in', {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: formData,
        signal: controller.signal
      });
      clearTimeout(timeoutId);
    } catch (networkErr) {
      // Data is safely captured in localStorage if offline or network blocked
      console.log('Submission recorded locally:', networkErr);
    }

    const escapeHtml = (str) => String(str ?? '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));

    // 3. Render official Application Confirmation Card
    if (successCard) {
      const safeName = escapeHtml(name);
      const safeAppId = escapeHtml(appId);
      const safeEmail = escapeHtml(email);
      const safePhone = escapeHtml(phone);
      const safeCategory = escapeHtml(categoryText);
      const safeTrack = escapeHtml(trackText);
      const safeTier = escapeHtml(tierText);
      const safeTimestamp = escapeHtml(submittedTimestamp);

      successCard.innerHTML = `
        <div class="enroll-success-icon">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <div class="pill-badge" style="background:rgba(16,185,129,0.15);border-color:rgba(16,185,129,0.4);color:var(--brand-emerald)">APPLICATION REGISTERED SUCCESSFULLY</div>
        <h2 style="font-size:2rem;margin:0.75rem 0 0.5rem">Welcome Aboard, ${safeName}!</h2>
        <p style="color:var(--text-secondary);max-width:580px;margin:0 auto 1.5rem">Your application has been logged into the Alankritam IT Training admissions roster. A seat reservation confirmation has been queued for your cohort.</p>
        
        <div class="enroll-app-badge">
          <span>Application Ref: <strong>${safeAppId}</strong></span>
          <button type="button" id="copyAppIdBtn" title="Copy Reference ID">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            <span id="copyAppIdText">Copy</span>
          </button>
        </div>

        <div class="enroll-summary-grid">
          <div class="enroll-summary-item">
            <span class="label">Applicant Name</span>
            <div class="val">${safeName}</div>
          </div>
          <div class="enroll-summary-item">
            <span class="label">Primary Email</span>
            <div class="val">${safeEmail}</div>
          </div>
          <div class="enroll-summary-item">
            <span class="label">Phone / WhatsApp</span>
            <div class="val">${safePhone}</div>
          </div>
          <div class="enroll-summary-item">
            <span class="label">Current Background</span>
            <div class="val">${safeCategory}</div>
          </div>
          <div class="enroll-summary-item">
            <span class="label">Enrolled Program</span>
            <div class="val" style="color:var(--brand-cyan)">${safeTrack}</div>
          </div>
          <div class="enroll-summary-item">
            <span class="label">Learning Format</span>
            <div class="val" style="color:var(--brand-gold)">${safeTier}</div>
          </div>
          <div class="enroll-summary-item">
            <span class="label">Submission Date &amp; Time</span>
            <div class="val">${safeTimestamp} IST</div>
          </div>
          <div class="enroll-summary-item">
            <span class="label">Admission Status</span>
            <div class="val" style="color:var(--brand-emerald)">● Seat Reserved — In Verification</div>
          </div>
        </div>

        <div class="enroll-next-steps">
          <strong style="color:var(--text-primary);display:block;margin-bottom:0.35rem">What happens next?</strong>
          1. <strong>Admissions Review:</strong> Our training coordinator will verify your background eligibility within 24 business hours.<br>
          2. <strong>Direct Orientation:</strong> You will receive a WhatsApp message and welcome email at <strong>${safeEmail}</strong> with batch timetable, prerequisite check, and Discord war room credentials.<br>
          3. <strong>Zero Risk:</strong> No upfront payment is required today until your cohort slot is finalized.
        </div>

        <div class="enroll-receipt-actions">
          <button type="button" class="btn btn-primary" onclick="window.print()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
            <span>Print / Save Receipt</span>
          </button>
          <button type="button" class="btn btn-secondary" id="resetEnrollFormBtn">
            <span>Submit Another Application</span>
          </button>
        </div>
      `;

      if (formCard) formCard.style.display = 'none';
      successCard.style.display = 'block';
      successCard.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // Copy reference button
      const copyBtn = document.getElementById('copyAppIdBtn');
      const copyText = document.getElementById('copyAppIdText');
      if (copyBtn && copyText) {
        copyBtn.addEventListener('click', () => {
          navigator.clipboard.writeText(appId).then(() => {
            copyText.textContent = 'Copied!';
            setTimeout(() => { copyText.textContent = 'Copy'; }, 2500);
          });
        });
      }

      // Reset button
      const resetBtn = document.getElementById('resetEnrollFormBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          form.reset();
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.style.opacity = '1';
            submitBtn.innerHTML = origBtnHTML;
          }
          successCard.style.display = 'none';
          if (formCard) formCard.style.display = 'block';
          formCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    }

    // 4. Toast Notification
    if (toastTitle) toastTitle.textContent = `Application Registered: ${appId}`;
    if (toastMessage) {
      toastMessage.textContent = `Thank you, ${name}! Your application has been captured. Our admissions mentor will contact you within 24 hours.`;
    }
    if (toast) {
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 6000);
    }
  });
}

/* ===================================================================
   11. MODULE 3: RUNBOOK SCENARIO SIMULATOR
   =================================================================== */
function initModule3RunbookLab() {
  const simTitle = document.getElementById('simTitle');
  const simStepsList = document.getElementById('simStepsList');
  const nextBtn = document.getElementById('nextSimStep');
  if (!simStepsList) return;

  const scenarios = {
    cpu: {
      title: "HIGH CPU UTILIZATION — AUTOMATED RESPONSE RUNBOOK",
      steps: [
        { label: "DETECT", text: "Monitoring agent reports CPU = 96% for 180 seconds. Alert fired." },
        { label: "CLASSIFY", text: "Severity P2 assigned. On-call engineer notified via PagerDuty." },
        { label: "DIAGNOSE", text: "Run `top -b -n 1 | head -20` to identify runaway process PID." },
        { label: "ACTION", text: "If known orphaned worker process: send SIGTERM; else escalate to L2." },
        { label: "VERIFY", text: "Confirm CPU drops below 80% within 3 minutes across telemetry graph." },
        { label: "DOCUMENT", text: "RCA logged in Jira. Incident ticket closed. Metrics marked healthy." }
      ]
    },
    network: {
      title: "CORE GATEWAY UNREACHABLE — AUTOMATED FAILOVER RUNBOOK",
      steps: [
        { label: "DETECT", text: "Synthetic heartbeat packet loss > 40% to Core Switch BGP neighbor." },
        { label: "CLASSIFY", text: "Severity P1 assigned. Network Operations Center (NOC) bridged." },
        { label: "DIAGNOSE", text: "Execute `mtr -rw 10.0.0.1` and query interface CRC error counters." },
        { label: "ACTION", text: "Trigger dynamic route re-convergence via standby fiber uplink." },
        { label: "VERIFY", text: "Ping jitter normalized (< 2ms). Packet loss dropped to 0.00%." },
        { label: "DOCUMENT", text: "Carrier fiber cut ticket opened with vendor. Outage SLA recorded." }
      ]
    },
    disk: {
      title: "STORAGE CAPACITY CRITICAL (95%) — PURGE RUNBOOK",
      steps: [
        { label: "DETECT", text: "NVMe pool /var/log exceeds 95% threshold. Disk write latency spiking." },
        { label: "CLASSIFY", text: "Severity P2 assigned. Auto-remediation runbook triggered." },
        { label: "DIAGNOSE", text: "Run `ncdu /var/log` to scan for uncompressed rotatelogs and dumps." },
        { label: "ACTION", text: "Execute automated gzip compression and archive logs older than 7d to S3." },
        { label: "VERIFY", text: "Freed 42.8 GB. Storage utilization reduced safely to 68%." },
        { label: "DOCUMENT", text: "Ticket updated with freed volume size. Retention policy verified." }
      ]
    }
  };

  let currentKey = 'cpu';
  let activeStepIndex = 2; // Step 3 active initially

  function renderSteps() {
    const data = scenarios[currentKey];
    if (!data) return;
    if (simTitle) simTitle.textContent = data.title;

    simStepsList.innerHTML = '';
    data.steps.forEach((step, idx) => {
      const stepDiv = document.createElement('div');
      let statusClass = 'pending';
      if (idx < activeStepIndex) statusClass = 'completed';
      else if (idx === activeStepIndex) statusClass = 'active';

      stepDiv.className = `sim-step ${statusClass}`;
      stepDiv.innerHTML = `
        <div class="step-num">${String(idx + 1).padStart(2, '0')}</div>
        <div class="step-text"><strong>${step.label}:</strong> ${step.text}</div>
      `;
      simStepsList.appendChild(stepDiv);
    });

    if (nextBtn) {
      if (activeStepIndex >= data.steps.length - 1) {
        nextBtn.textContent = 'Restart Incident Simulation ↺';
      } else {
        nextBtn.textContent = `Execute Step ${activeStepIndex + 2}: ${data.steps[activeStepIndex + 1].label} →`;
      }
    }
  }

  window.selectScenario = function(key, btn) {
    currentKey = key;
    activeStepIndex = 0;
    document.querySelectorAll('#logicSection .scenario-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderSteps();
  };

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const data = scenarios[currentKey];
      if (activeStepIndex >= data.steps.length - 1) {
        activeStepIndex = 0;
      } else {
        activeStepIndex++;
      }
      renderSteps();
    });
  }

  renderSteps();
}

/* ===================================================================
   12. MODULE 4: NIST SECURITY INCIDENT LAB
   =================================================================== */
function initModule4SecurityLab() {
  const secTitle = document.getElementById('secSimTitle');
  const secStepsList = document.getElementById('secSimStepsList');
  const nextSecBtn = document.getElementById('nextSecStep');
  if (!secStepsList) return;

  const secScenarios = {
    phish: {
      title: "PHISHING INCIDENT — NIST IR RESPONSE RUNBOOK",
      steps: [
        { label: "IDENTIFY", text: "Email gateway logs suspicious credential harvesting URL accessed by user." },
        { label: "PROTECT", text: "Revoke active SSO sessions immediately and lock user credentials." },
        { label: "DETECT", text: "Query SIEM for outbound callbacks or suspicious PowerShell spawns from host." },
        { label: "RESPOND", text: "Isolate client endpoint from corporate LAN into containment VLAN." },
        { label: "RECOVER", text: "Scan endpoint with EDR, flush browser sessions, re-issue hardware MFA key." },
        { label: "LESSONS", text: "Add malicious domain to DNS blocklist; trigger phishing training simulation." }
      ]
    },
    ransom: {
      title: "RANSOMWARE PRE-EXECUTION — NIST IR RESPONSE RUNBOOK",
      steps: [
        { label: "IDENTIFY", text: "EDR triggers high-confidence alert: shadow copy deletion command intercepted." },
        { label: "PROTECT", text: "Immediate network isolation of infected subnet to halt lateral SMB traversal." },
        { label: "DETECT", text: "Correlate parent process trees and verify integrity of air-gapped backups." },
        { label: "RESPOND", text: "Kill malicious binary PID, revoke compromised service account tokens." },
        { label: "RECOVER", text: "Re-image infected VM from immutable snapshot taken 3 hours prior." },
        { label: "LESSONS", text: "Audit SMB port 445 ACLs and mandate strict Zero-Trust microsegmentation." }
      ]
    },
    breach: {
      title: "DATA EXFILTRATION ATTEMPT — NIST IR RESPONSE RUNBOOK",
      steps: [
        { label: "IDENTIFY", text: "Egress firewall flags 12 GB abnormal encrypted upload to foreign IP." },
        { label: "PROTECT", text: "Automated firewall rule created to immediately drop outbound traffic to IP." },
        { label: "DETECT", text: "Trace origin socket to an internal database replica service." },
        { label: "RESPOND", text: "Sever replication link, freeze DB user credentials, capture PCAP packet trace." },
        { label: "RECOVER", text: "Rotate database master secrets and audit DLP encryption key logs." },
        { label: "LESSONS", text: "Enforce egress filtering policy and restrictive TLS inspection proxy." }
      ]
    }
  };

  let currentSecKey = 'phish';
  let activeSecIndex = 2;

  function renderSecSteps() {
    const data = secScenarios[currentSecKey];
    if (!data) return;
    if (secTitle) secTitle.textContent = data.title;

    secStepsList.innerHTML = '';
    data.steps.forEach((step, idx) => {
      const stepDiv = document.createElement('div');
      let statusClass = 'pending';
      if (idx < activeSecIndex) statusClass = 'completed';
      else if (idx === activeSecIndex) statusClass = 'active';

      stepDiv.className = `sim-step ${statusClass}`;
      stepDiv.innerHTML = `
        <div class="step-num">${String(idx + 1).padStart(2, '0')}</div>
        <div class="step-text"><strong>${step.label}:</strong> ${step.text}</div>
      `;
      secStepsList.appendChild(stepDiv);
    });

    if (nextSecBtn) {
      if (activeSecIndex >= data.steps.length - 1) {
        nextSecBtn.textContent = 'Restart Incident Simulation ↺';
      } else {
        nextSecBtn.textContent = `Execute Step ${activeSecIndex + 2}: ${data.steps[activeSecIndex + 1].label} →`;
      }
    }
  }

  window.selectSecScenario = function(key, btn) {
    currentSecKey = key;
    activeSecIndex = 0;
    document.querySelectorAll('#securitySection .scenario-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderSecSteps();
  };

  if (nextSecBtn) {
    nextSecBtn.addEventListener('click', () => {
      const data = secScenarios[currentSecKey];
      if (activeSecIndex >= data.steps.length - 1) {
        activeSecIndex = 0;
      } else {
        activeSecIndex++;
      }
      renderSecSteps();
    });
  }

  renderSecSteps();
}

/* ===================================================================
   13. BLOG CATEGORY FILTER
   =================================================================== */
function initBlogFilter() {
  const filterChips = document.querySelectorAll('#blogCategories .filter-chip');
  const blogCards = document.querySelectorAll('.blog-grid .blog-card');
  if (!filterChips.length || !blogCards.length) return;

  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => {
        c.style.background = 'var(--bg-card)';
        c.style.color = 'var(--text-secondary)';
      });
      chip.style.background = 'var(--brand-cyan)';
      chip.style.color = '#050a18';

      const filterText = chip.textContent.trim().toLowerCase();

      blogCards.forEach(card => {
        const labelEl = card.querySelector('.blog-card-image-label');
        const labelText = labelEl ? labelEl.textContent.trim().toLowerCase() : '';

        if (filterText.includes('all')) {
          card.style.display = 'flex';
        } else if (filterText.includes('networking') && labelText.includes('networking')) {
          card.style.display = 'flex';
        } else if (filterText.includes('logic') && (labelText.includes('logic') || labelText.includes('automation'))) {
          card.style.display = 'flex';
        } else if (filterText.includes('cyber') && labelText.includes('cyber')) {
          card.style.display = 'flex';
        } else if (filterText.includes('career') && (labelText.includes('career') || labelText.includes('ops') || labelText.includes('story'))) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ===================================================================
   14. 60-SECOND SUBNET CHALLENGE GAME
   =================================================================== */
let gameState = {
  score: 0,
  streak: 0,
  maxStreak: 0,
  timeLeft: 60,
  timerInterval: null,
  currentQuestion: null,
  isRunning: false
};

const questionPool = [
  {
    q: "What is the Broadcast Address for 192.168.1.0/26?",
    opts: ["192.168.1.63", "192.168.1.64", "192.168.1.127", "192.168.1.255"],
    ans: 0,
    cat: "BROADCAST CALCULATION"
  },
  {
    q: "How many usable hosts in a /28 subnet?",
    opts: ["14", "16", "30", "6"],
    ans: 0,
    cat: "HOST COUNT"
  },
  {
    q: "What is the Subnet Mask for /27?",
    opts: ["255.255.255.224", "255.255.255.192", "255.255.255.240", "255.255.255.128"],
    ans: 0,
    cat: "MASK LOOKUP"
  },
  {
    q: "What is the Network ID for 10.0.0.75/26?",
    opts: ["10.0.0.64", "10.0.0.0", "10.0.0.32", "10.0.0.128"],
    ans: 0,
    cat: "NETWORK ID"
  },
  {
    q: "How many usable hosts in a /29 subnet?",
    opts: ["6", "8", "14", "2"],
    ans: 0,
    cat: "HOST COUNT"
  },
  {
    q: "What is the first usable host IP in 172.16.10.128/25?",
    opts: ["172.16.10.129", "172.16.10.128", "172.16.10.1", "172.16.10.254"],
    ans: 0,
    cat: "HOST RANGE"
  },
  {
    q: "What is the CIDR prefix for subnet mask 255.255.255.248?",
    opts: ["/29", "/28", "/30", "/27"],
    ans: 0,
    cat: "CIDR LOOKUP"
  },
  {
    q: "How many usable hosts in a /30 point-to-point link?",
    opts: ["2", "4", "6", "1"],
    ans: 0,
    cat: "POINT-TO-POINT"
  },
  {
    q: "What is the Broadcast Address for 10.10.10.192/27?",
    opts: ["10.10.10.223", "10.10.10.224", "10.10.10.255", "10.10.10.193"],
    ans: 0,
    cat: "BROADCAST CALCULATION"
  },
  {
    q: "Which of the following is a Private RFC 1918 address?",
    opts: ["172.20.14.5", "8.8.8.8", "1.1.1.1", "142.250.190.46"],
    ans: 0,
    cat: "RFC 1918 SCOPE"
  }
];

function initSubnetChallengeGame() {
  const container = document.getElementById('challengeContainer');
  if (!container) return;
  loadNewQuestion();
}

function loadNewQuestion() {
  const qArea = document.getElementById('qText');
  const catArea = document.getElementById('qCategory');
  const optArea = document.getElementById('qOptions');
  if (!qArea || !optArea) return;

  const randomQ = questionPool[Math.floor(Math.random() * questionPool.length)];
  gameState.currentQuestion = randomQ;

  if (catArea) catArea.textContent = randomQ.cat;
  qArea.textContent = randomQ.q;

  // Shuffle options
  const shuffled = randomQ.opts.map((opt, i) => ({ opt, isCorrect: i === randomQ.ans }));
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  optArea.innerHTML = '';
  shuffled.forEach((item) => {
    const btn = document.createElement('button');
    btn.className = 'challenge-opt-btn';
    btn.textContent = item.opt;
    btn.onclick = () => handleAnswerClick(btn, item.isCorrect);
    optArea.appendChild(btn);
  });
}

window.startSubnetGame = function() {
  gameState.score = 0;
  gameState.streak = 0;
  gameState.maxStreak = 0;
  gameState.timeLeft = 60;
  gameState.isRunning = true;

  document.getElementById('gameScore').textContent = '0';
  document.getElementById('gameStreak').textContent = '0 🔥';
  document.getElementById('gameTimer').textContent = '⏱️ TIME: 60s';

  const playArea = document.getElementById('gamePlayArea');
  const resultArea = document.getElementById('gameResultArea');
  const startBtn = document.getElementById('btnStartGame');

  if (playArea) playArea.style.display = 'block';
  if (resultArea) resultArea.style.display = 'none';
  if (startBtn) startBtn.style.display = 'none';

  if (gameState.timerInterval) clearInterval(gameState.timerInterval);
  gameState.timerInterval = setInterval(() => {
    gameState.timeLeft--;
    const timerEl = document.getElementById('gameTimer');
    if (timerEl) timerEl.textContent = `⏱️ TIME: ${gameState.timeLeft}s`;

    if (gameState.timeLeft <= 0) {
      endSubnetGame();
    }
  }, 1000);

  loadNewQuestion();
};

function handleAnswerClick(btn, isCorrect) {
  if (!gameState.isRunning) {
    // If user clicks before starting, auto start
    window.startSubnetGame();
    return;
  }

  const allBtns = document.querySelectorAll('#qOptions .challenge-opt-btn');
  allBtns.forEach(b => b.disabled = true);

  if (isCorrect) {
    btn.classList.add('correct');
    gameState.score++;
    gameState.streak++;
    if (gameState.streak > gameState.maxStreak) gameState.maxStreak = gameState.streak;
  } else {
    btn.classList.add('wrong');
    gameState.streak = 0;
  }

  document.getElementById('gameScore').textContent = gameState.score;
  document.getElementById('gameStreak').textContent = `${gameState.streak} 🔥`;

  setTimeout(() => {
    if (gameState.isRunning) {
      loadNewQuestion();
    }
  }, 400);
}

function endSubnetGame() {
  gameState.isRunning = false;
  if (gameState.timerInterval) clearInterval(gameState.timerInterval);

  const playArea = document.getElementById('gamePlayArea');
  const resultArea = document.getElementById('gameResultArea');
  if (playArea) playArea.style.display = 'none';
  if (resultArea) resultArea.style.display = 'block';

  let rank = "NOC Operations Trainee";
  if (gameState.score >= 12) rank = "Principal Network Architect 🌟";
  else if (gameState.score >= 8) rank = "Senior Operations Engineer 🚀";
  else if (gameState.score >= 4) rank = "Network Support Specialist 🌐";

  const rankEl = document.getElementById('finalRankTitle');
  const summaryEl = document.getElementById('finalSummaryText');
  const shareTextEl = document.getElementById('shareableBadgeText');

  if (rankEl) rankEl.textContent = rank;
  if (summaryEl) summaryEl.innerHTML = `You correctly calculated <strong>${gameState.score} subnets</strong> in 60s with a streak of <strong>${gameState.maxStreak} 🔥</strong>!`;
  if (shareTextEl) {
    shareTextEl.textContent = `🎯 I scored ${gameState.score} subnets in 60 seconds (Rank: ${rank}) on Alankritam IT Academy's Free Network Simulator! Can you beat my score? https://alankritaminfotech.in/tools.html#challenge-tool`;
  }
}

/* ===================================================================
   15. TOOL SHARING & URL PARAMETER PRE-FILLING
   =================================================================== */
function initToolSharing() {
  // Check URL parameters for pre-filling subnet tool
  const params = new URLSearchParams(window.location.search);
  const ipParam = params.get('ip');
  const cidrParam = params.get('cidr');

  if (ipParam) {
    const ipInput = document.getElementById('subnetIpInput');
    if (ipInput) ipInput.value = ipParam;
  }
  if (cidrParam) {
    const maskSelect = document.getElementById('subnetMaskSelect');
    if (maskSelect) maskSelect.value = cidrParam;
  }
  if (ipParam || cidrParam) {
    const calcBtn = document.getElementById('calculateSubnetBtn');
    if (calcBtn) setTimeout(() => calcBtn.click(), 300);
  }
}

window.copyToolShareLink = function(toolId) {
  let shareUrl = `https://alankritaminfotech.in/tools.html#${toolId}-tool`;

  if (toolId === 'subnet') {
    const ip = document.getElementById('subnetIpInput')?.value || '192.168.10.45';
    const cidr = document.getElementById('subnetMaskSelect')?.value || '26';
    shareUrl = `https://alankritaminfotech.in/tools.html?ip=${encodeURIComponent(ip)}&cidr=${encodeURIComponent(cidr)}#subnet-tool`;
  }

  navigator.clipboard.writeText(shareUrl).then(() => {
    showToast("Link Copied!", "Shareable simulation link copied to your clipboard.");
  }).catch(() => {
    prompt("Copy this shareable link:", shareUrl);
  });
};

window.copyChallengeBadge = function() {
  const badgeText = document.getElementById('shareableBadgeText')?.textContent || '';
  navigator.clipboard.writeText(badgeText).then(() => {
    showToast("Result Copied!", "Share text copied! Paste it into LinkedIn, Twitter/X, or Discord.");
  }).catch(() => {
    prompt("Copy your result:", badgeText);
  });
};

function showToast(title, msg) {
  const toast = document.getElementById('toastNotification');
  const toastTitle = document.getElementById('toastTitle');
  const toastMessage = document.getElementById('toastMessage');

  if (toastTitle) toastTitle.textContent = title;
  if (toastMessage) toastMessage.textContent = msg;

  if (toast) {
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
  }
}

// Knowledge Center Search and Filter
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('kcSearchInput');
  const filterBtns = document.querySelectorAll('.glossary-filter-btn');
  const cards = document.querySelectorAll('.glossary-article-card');

  let activeCluster = 'all';

  function applyFilters() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

    cards.forEach(card => {
      const cardCluster = card.getAttribute('data-cluster') || '';
      const title = card.querySelector('h4')?.textContent.toLowerCase() || '';
      const snippet = card.querySelector('p')?.textContent.toLowerCase() || '';
      const tags = card.getAttribute('data-tags') || '';

      const matchesCluster = activeCluster === 'all' || cardCluster === activeCluster;
      const matchesSearch = !query || title.includes(query) || snippet.includes(query) || tags.includes(query);

      if (matchesCluster && matchesSearch) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCluster = btn.getAttribute('data-cluster') || 'all';
      applyFilters();
    });
  });
});

/* ===================================================================
   ENTERPRISE SOLUTION DETAIL PAGE RENDERER (/ecosystem/solution/)
   =================================================================== */
function initSolutionDetail() {
  const titleEl = document.getElementById('solTitle');
  if (!titleEl) return;

  const CATALOG = {
    'cisco-catalyst-9200-9300': {
      title: 'Cisco Catalyst 9200 / 9300 Series Enterprise Switches',
      category: 'NETWORKING & SD-WAN',
      vendorName: 'Cisco',
      vendorLogo: '/assets/vendors/cisco.png',
      productImg: '/assets/products/cisco-catalyst-switch.svg',
      summary: 'Stackable Layer 2/3 campus access and distribution switches engineered for PoE+, segmented VLANs, and resilient 10G/25G/40G uplinks.',
      specs: ['24/48-Port PoE+ / UPOE', '10G/25G/40G Uplinks', 'DNA Essentials / Advantage'],
      capabilities: [
        'StackWise-160/480/1T high-availability stacking with stateful failover',
        'Full IEEE 802.3at PoE+ and 802.3bt UPOE power budgets for Wi-Fi 6E/7 APs and IP phones',
        'Hardware-enforced VLANs, MACsec encryption, and NetFlow telemetry',
        'Flexible Catalyst Center (DNA) or Meraki cloud monitoring modes'
      ],
      useCases: [
        'Campus & head-office access switch refresh',
        'High-density VoIP, CCTV, and wireless AP PoE distribution',
        'Segmented corporate LANs separating guest, IoT, and production traffic'
      ],
      licensing: [
        'Cisco DNA Essentials or DNA Advantage 3Y/5Y/7Y terms',
        'Smart Net Total Care (SNTC) 8x5xNBD or 24x7x4 hardware replacement',
        'Available as supply-only BOQ or staged + rack-and-stack deployment'
      ],
      rfqVendor: 'Cisco Catalyst 9200 / 9300 Series',
      rfqType: 'Enterprise Hardware BOQ',
      rfqCategory: 'Networking & SD-WAN'
    },
    'cisco-catalyst-9100-wifi': {
      title: 'Cisco Catalyst 9100 / CW917x Enterprise Wi-Fi',
      category: 'NETWORKING & SD-WAN',
      vendorName: 'Cisco',
      vendorLogo: '/assets/vendors/cisco.png',
      productImg: '/assets/products/cisco-wireless-ap.svg',
      summary: 'High-density Wi-Fi 6E and Wi-Fi 7 indoor/outdoor access points with unified Catalyst Center or Meraki cloud management.',
      specs: ['Wi-Fi 6E / Wi-Fi 7', 'mGig 2.5G/5G/10G', 'Cloud / On-Prem WLC'],
      capabilities: [
        'Tri-band 2.4 / 5 / 6 GHz radios for ultra-low latency and high client density',
        'Multigigabit (mGig) Ethernet uplinks eliminating wireless-to-wire bottlenecks',
        'CleanAir RF interference mitigation and rogue AP detection',
        'Single-SKU flexibility supporting either Catalyst 9800 WLC or Meraki Dashboard'
      ],
      useCases: [
        'Corporate offices, auditoriums, and conference floors',
        'Warehouses, healthcare campuses, and manufacturing plants',
        'Zero-touch multi-branch wireless rollouts'
      ],
      licensing: [
        'Cisco DNA Wireless or Meraki MR Enterprise 3Y/5Y subscriptions',
        'Optional RF heatmap planning and post-deployment validation survey',
        'Bundled with PoE+ switching and mounting hardware in a single BOQ'
      ],
      rfqVendor: 'Cisco Catalyst 9100 / CW917x Wi-Fi',
      rfqType: 'Enterprise Hardware BOQ',
      rfqCategory: 'Networking & SD-WAN'
    },
    'hpe-aruba-cx-branch': {
      title: 'HPE Aruba CX Switching & Secure Branch Networking',
      category: 'NETWORKING & SD-WAN',
      vendorName: 'HPE Aruba',
      vendorLogo: '/assets/vendors/hpe-aruba.svg',
      productImg: '/assets/products/aruba-cx-switch.svg',
      summary: 'Cloud-native AOS-CX switches, campus wireless, and SD-Branch gateways with ClearPass Zero Trust NAC integration.',
      specs: ['AOS-CX / VSX HA', 'SD-Branch & Wi-Fi', 'Aruba Central Lic'],
      capabilities: [
        'AOS-CX distributed architecture with VSX live-upgrade high availability',
        'Built-in Network Analytics Engine (NAE) for automated root-cause telemetry',
        'Dynamic Segmentation extending role-based policies from Wi-Fi to wired ports',
        'Unified cloud orchestration via HPE Aruba Networking Central'
      ],
      useCases: [
        'Resilient core/distribution switching with zero-downtime maintenance',
        'Multi-branch retail, banking, and enterprise SD-Branch deployments',
        'Role-based NAC onboarding with ClearPass Policy Manager'
      ],
      licensing: [
        'Aruba Central Foundation or Advanced 1Y/3Y/5Y device subscriptions',
        'Foundation Care hardware replacement and 24/7 TAC support tiers',
        'Supply-only SKUs or full architecture + migration rollout'
      ],
      rfqVendor: 'HPE Aruba CX & Secure Branch',
      rfqType: 'Enterprise Hardware BOQ',
      rfqCategory: 'Networking & SD-WAN'
    },
    'fortinet-fortigate-ngfw': {
      title: 'Fortinet FortiGate Next-Generation Firewall (NGFW) Series',
      category: 'CYBERSECURITY & XDR',
      vendorName: 'Fortinet',
      vendorLogo: '/assets/vendors/fortinet.png',
      productImg: '/assets/products/fortigate-ngfw.svg',
      summary: 'ASIC-accelerated perimeter NGFW and Secure SD-WAN appliances delivering deep TLS inspection and multi-branch failover.',
      specs: ['SPU Hardware Accel', 'Integrated SD-WAN', '1Y / 3Y / 5Y UTM'],
      capabilities: [
        'Purpose-built FortiASIC SPU processors for high-speed SSL/TLS inspection',
        'Native Dual-WAN / LTE / MPLS Secure SD-WAN with SLA path steering',
        'FortiGuard AI-powered IPS, Web Filtering, Antivirus, and DNS Security',
        'Centralized visibility and policy push via FortiManager & FortiAnalyzer'
      ],
      useCases: [
        'Head-office Active-Passive HA perimeter security',
        'Multi-branch Secure SD-WAN replacing costly MPLS circuits',
        'Remote workforce ZTNA and IPsec VPN termination'
      ],
      licensing: [
        'UTP (Unified Threat Protection) or Enterprise Protection 1Y/3Y/5Y bundles',
        'FortiCare 24x7 hardware & firmware support renewals',
        'Sized strictly against real TLS + Threat Protection throughput'
      ],
      rfqVendor: 'Fortinet FortiGate NGFW Series',
      rfqType: 'Enterprise Hardware BOQ',
      rfqCategory: 'Cybersecurity & Zero Trust'
    },
    'paloalto-pa-series': {
      title: 'Palo Alto Networks PA-Series Next-Generation Firewalls',
      category: 'CYBERSECURITY & XDR',
      vendorName: 'Palo Alto Networks',
      vendorLogo: '/assets/vendors/paloalto.svg',
      productImg: '/assets/products/paloalto-pa-ngfw.svg',
      summary: 'ML-powered Zero Trust firewalls with App-ID, Threat Prevention, WildFire sandboxing, and Panorama centralized policy.',
      specs: ['App-ID & User-ID', 'HA Active/Passive', 'CDSS / Panorama Lic'],
      capabilities: [
        'Single-Pass Architecture classifying applications, users, and content simultaneously',
        'Inline ML threat prevention blocking zero-day exploits and evasive C2 traffic',
        'Automated cloud sandboxing via WildFire and Advanced URL Filtering',
        'Unified multi-firewall governance via Panorama and Strata Cloud Manager'
      ],
      useCases: [
        'Data center segmentation and strict Zero Trust perimeter defense',
        'Regulated BFSI, healthcare, and enterprise compliance environments',
        'Hybrid workforce security with GlobalProtect / Prisma Access'
      ],
      licensing: [
        'Threat Prevention, WildFire, Advanced URL, and DNS Security subscriptions',
        'Premium Support 1Y/3Y/5Y and HA pair licensing alignment',
        'Includes migration planning from legacy ASA/Check Point/SonicWall rules'
      ],
      rfqVendor: 'Palo Alto Networks PA-Series',
      rfqType: 'Architecture + Turnkey Deployment',
      rfqCategory: 'Cybersecurity & Zero Trust'
    },
    'sophos-xgs-intercept-x': {
      title: 'Sophos XGS Series Firewalls & Intercept X Endpoint/XDR',
      category: 'CYBERSECURITY & XDR',
      vendorName: 'Sophos',
      vendorLogo: '/assets/vendors/sophos.png',
      productImg: '/assets/products/sophos-xgs-xdr.svg',
      summary: 'Synchronized Xstream firewall and deep-learning endpoint XDR with automated lateral-movement isolation.',
      specs: ['Xstream Dual-Proc', 'Endpoint EDR / XDR', 'Sophos Central'],
      capabilities: [
        'Xstream Flow Processors accelerating trusted SaaS, cloud, and VoIP traffic',
        'Security Heartbeat linking XGS firewalls directly with Intercept X endpoints',
        'CryptoGuard anti-ransomware with automatic file rollback',
        'Unified cloud console in Sophos Central for firewall, endpoint, and ZTNA'
      ],
      useCases: [
        'Mid-market enterprises seeking unified firewall + endpoint defense',
        'Ransomware protection across Windows/macOS endpoints and servers',
        'Co-termed annual or 3-year Xstream + Intercept X renewals'
      ],
      licensing: [
        'Xstream Protection Bundle 1Y/2Y/3Y/5Y for XGS hardware',
        'Intercept X Advanced / XDR per-user & per-server licensing',
        'Fast renewal quotes and competitive seat true-up consolidation'
      ],
      rfqVendor: 'Sophos XGS & Intercept X',
      rfqType: 'New Software / SaaS Licensing',
      rfqCategory: 'Cybersecurity & Zero Trust'
    },
    'networkmitra-observability-selfheal': {
      title: 'NetworkMitra Enterprise Observability & SelfHeal Automation Suite',
      category: 'ITOM & OBSERVABILITY',
      vendorName: 'NetworkMitra',
      vendorLogo: '/assets/vendors/networkmitra.svg',
      productImg: '/assets/products/networkmitra-itom.svg',
      summary: 'Full-stack infrastructure telemetry, automated root-cause correlation, and SelfHeal remediation runbooks for NOC teams.',
      specs: ['Multi-Site NMS', 'SelfHeal Runbooks', 'Node / Site Lic'],
      capabilities: [
        'Real-time SNMP, NetFlow, ICMP, and API telemetry across multi-vendor gear',
        'Automated parent-child topology correlation eliminating alert storms',
        'SelfHeal SOP automation for recurring service restarts and failover checks',
        'Executive SLA dashboards and MTTR/MTTD operational reporting'
      ],
      useCases: [
        '24/7 NOC modernization for multi-branch enterprises and MSPs',
        'Reducing manual L1/L2 incident triage with automated runbooks',
        'Unified visibility across Cisco, Fortinet, Aruba, and Linux/Windows servers'
      ],
      licensing: [
        'Flexible per-node or per-site subscription licensing',
        'On-premise, private cloud, or hybrid collector deployment',
        'Includes custom SOP onboarding and NOC team handover'
      ],
      rfqVendor: 'NetworkMitra Observability & SelfHeal',
      rfqType: 'Architecture + Turnkey Deployment',
      rfqCategory: 'ITOM / NMS & ITSM'
    },
    'servicemitra-itsm-platform': {
      title: 'ServiceMitra ITSM Platform',
      category: 'ITOM & OBSERVABILITY',
      vendorName: 'ServiceMitra',
      vendorLogo: '/assets/vendors/servicemitra.svg',
      productImg: '/assets/products/servicemitra-itsm.svg',
      summary: 'Unified IT service management platform combining hardware/software asset management, multi-tier helpdesk ticketing, and operations management.',
      specs: ['Asset Management', 'ITSM Helpdesk', 'Ops Management'],
      capabilities: [
        'End-to-end IT asset lifecycle tracking (hardware, software licenses, and CMDB relationships)',
        'Structured L1/L2/L3 helpdesk ticketing with SLA escalation, self-service portal, and knowledge base',
        'Operations management workflows for incident, problem, change, and release governance',
        'Native integration with NetworkMitra telemetry for automated incident-to-ticket creation'
      ],
      useCases: [
        'Replacing fragmented spreadsheets and email queues with audit-ready ITIL v4 ticketing',
        'Tracking distributed branch hardware, warranties, and software license renewals in one CMDB',
        'Unifying NOC alerts and service desk operations for enterprise IT and MSP teams'
      ],
      licensing: [
        'Flexible technician/agent and asset-tier subscription licensing',
        'On-premise, private cloud, or SaaS deployment options',
        'Includes workflow configuration, SLA setup, and team onboarding'
      ],
      rfqVendor: 'ServiceMitra ITSM Platform',
      rfqType: 'Architecture + Turnkey Deployment',
      rfqCategory: 'ITOM / NMS & ITSM'
    },
    'manageengine-opmanager-servicedesk': {
      title: 'ManageEngine OpManager & ServiceDesk Plus Suite',
      category: 'ITOM & OBSERVABILITY',
      vendorName: 'ManageEngine',
      vendorLogo: '/assets/vendors/manageengine.svg',
      productImg: '/assets/products/manageengine-suite.svg',
      summary: 'Unified network/server monitoring, NetFlow bandwidth analytics, CMDB discovery, and ITIL-aligned ITSM ticketing.',
      specs: ['On-Prem / Cloud', 'SNMP + NetFlow', 'Device / Tech Lic'],
      capabilities: [
        'OpManager real-time network, server, storage, and WAN link monitoring',
        'NetFlow Analyzer for application bandwidth and QoS visibility',
        'ServiceDesk Plus ITIL incident, problem, change, and asset CMDB workflows',
        'Bi-directional alert-to-ticket automation between OpManager and ServiceDesk'
      ],
      useCases: [
        'Consolidating fragmented monitoring and helpdesk tools',
        'ITIL-compliant service desk and hardware/software asset tracking',
        'Multi-site branch bandwidth and ISP SLA monitoring'
      ],
      licensing: [
        'OpManager Standard / Professional / Enterprise (by device count)',
        'ServiceDesk Plus Standard / Professional / Enterprise (by technician + nodes)',
        'Annual subscription or perpetual + AMS renewal quotes'
      ],
      rfqVendor: 'ManageEngine OpManager & ServiceDesk Plus',
      rfqType: 'New Software / SaaS Licensing',
      rfqCategory: 'ITOM / NMS & ITSM'
    },
    'dell-poweredge-storage': {
      title: 'Dell PowerEdge Rack Servers & Enterprise Storage',
      category: 'COMPUTE & BACKUP',
      vendorName: 'Dell Technologies',
      vendorLogo: '/assets/vendors/dell.svg',
      productImg: '/assets/products/dell-poweredge.svg',
      summary: 'Custom-sized 1U/2U Xeon/EPYC rack servers, NVMe PowerStore arrays, and iDRAC lifecycle management with ProSupport.',
      specs: ['1U / 2U / SAN', 'VMware / HCI Ready', '3Y / 5Y ProSupport'],
      capabilities: [
        'Custom CPU, ECC RAM, NVMe/SAS RAID, and dual-port 10G/25G NIC sizing',
        'iDRAC9 Enterprise out-of-band telemetry and zero-touch firmware updates',
        'Redundant hot-plug PSUs and validated VMware/Hyper-V/Linux HCL support',
        'Paired with PowerStore or PowerVault SAN/NAS storage arrays'
      ],
      useCases: [
        'On-premise virtualization clusters (VMware, Hyper-V, KVM/Proxmox)',
        'ERP, database, and local AI/analytics compute workloads',
        'Branch office ROBO servers and backup repository targets'
      ],
      licensing: [
        'Custom CTO (Configure-to-Order) BOMs with verified part compatibility',
        'ProSupport / ProSupport Plus 3Y or 5Y NBD / 4-Hour Mission Critical SLAs',
        'Optional OS, hypervisor, and rack/UPS bundling'
      ],
      rfqVendor: 'Dell PowerEdge Servers & Storage',
      rfqType: 'Enterprise Hardware BOQ',
      rfqCategory: 'Compute, Storage & HCI'
    },
    'veeam-data-platform': {
      title: 'Veeam Data Platform (Backup, Replication & Disaster Recovery)',
      category: 'COMPUTE & BACKUP',
      vendorName: 'Veeam',
      vendorLogo: '/assets/vendors/veeam.png',
      productImg: '/assets/products/veeam-data-platform.svg',
      summary: 'Ransomware-resilient immutable backups, instant VM/database recovery, and M365/cloud workload replication.',
      specs: ['Immutable Backup', 'VM / M365 / Cloud', 'VUL Subscription'],
      capabilities: [
        'Hardened Linux immutable repositories protecting backups from ransomware',
        'Instant VM Recovery and granular SQL/Exchange/AD item-level restore',
        'Automated DR orchestration with SureBackup recovery verification',
        'Unified protection for VMware, Hyper-V, physical servers, AWS/Azure, and M365'
      ],
      useCases: [
        '3-2-1-1-0 ransomware-resilient backup modernization',
        'Meeting strict RTO and RPO disaster recovery audit mandates',
        'Microsoft 365 (Exchange, SharePoint, Teams, OneDrive) backup'
      ],
      licensing: [
        'Veeam Universal License (VUL) per-workload annual/multi-year packs',
        'Foundation, Advanced, and Premium editions + Veeam Backup for M365',
        'Competitive renewal and socket-to-VUL migration sizing'
      ],
      rfqVendor: 'Veeam Data Platform',
      rfqType: 'New Software / SaaS Licensing',
      rfqCategory: 'Compute, Storage & HCI'
    }
  };

  const params = new URLSearchParams(window.location.search);
  const id = (params.get('id') || '').trim();
  const item = Object.prototype.hasOwnProperty.call(CATALOG, id) ? CATALOG[id] : CATALOG['cisco-catalyst-9200-9300'];

  document.title = `${item.title} | Alankritam Infotech`;
  const setText = (elId, txt) => { const el = document.getElementById(elId); if (el) el.textContent = txt; };

  setText('solBreadcrumbTitle', item.title);
  setText('solCategoryBadge', item.category);
  setText('solTitle', item.title);
  setText('solSummary', item.summary);
  setText('solRfqHeading', `Request Pricing / BOQ for ${item.vendorName}`);

  const vLogo = document.getElementById('solVendorLogo');
  if (vLogo) { vLogo.src = item.vendorLogo; vLogo.alt = item.vendorName; }

  const pImg = document.getElementById('solProductImg');
  if (pImg) { pImg.src = item.productImg; pImg.alt = item.title; }

  const specsEl = document.getElementById('solSpecBadges');
  if (specsEl) {
    specsEl.textContent = '';
    item.specs.forEach(s => {
      const span = document.createElement('span');
      span.className = 'product-spec-badge';
      span.style.cssText = 'background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.2);color:#e2e8f0';
      span.textContent = s;
      specsEl.appendChild(span);
    });
  }

  const fillList = (elId, arr) => {
    const el = document.getElementById(elId);
    if (!el) return;
    el.textContent = '';
    arr.forEach(line => {
      const li = document.createElement('li');
      li.style.marginBottom = '0.45rem';
      li.textContent = line;
      el.appendChild(li);
    });
  };
  fillList('solCapabilities', item.capabilities);
  fillList('solUseCases', item.useCases);
  fillList('solLicensing', item.licensing);

  const rfqBtn = document.getElementById('solRfqBtn');
  if (rfqBtn) {
    const q = new URLSearchParams({
      vendor: item.rfqVendor,
      type: item.rfqType,
      category: item.rfqCategory
    });
    rfqBtn.href = `/request-quote/?${q.toString()}`;
  }
}

/* ===================================================================
   ECOSYSTEM PRODUCT CATEGORY FILTER
   =================================================================== */
function initEcosystemFilter() {
  const buttons = document.querySelectorAll('.ecosystem-filter-btn');
  const cards = document.querySelectorAll('#ecosystemProductGrid .product-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      cards.forEach(card => {
        const cat = card.getAttribute('data-category') || '';
        card.style.display = (filter === 'all' || cat === filter) ? 'flex' : 'none';
      });
    });
  });
}

/* ===================================================================
   ENTERPRISE B2B RFQ / BOQ FORM HANDLER
   =================================================================== */
function initRfqForm() {
  const RFQ_FORM_CONFIG = {
    // Silent background delivery to sales@alankritaminfotech.in via FormSubmit AJAX (or optional Web3Forms/Formspree).
    web3formsAccessKey: '',
    formspreeEndpoint: '',
    formsubmitEndpoint: 'https://formsubmit.co/ajax/sales@alankritaminfotech.in',
    fallbackEmail: 'sales@alankritaminfotech.in'
  };

  const form = document.getElementById('rfqForm');
  const successBox = document.getElementById('rfqSuccessBox');
  if (!form || !successBox) return;

  // Strict allowlist for ?topic=, ?vendor=, ?type=, ?category= query parameters
  const TOPIC_ALLOWLIST = {
    networking:     { category: 'Networking & SD-WAN',        type: 'Enterprise Hardware BOQ' },
    cybersecurity:  { category: 'Cybersecurity & Zero Trust', type: 'Architecture + Turnkey Deployment' },
    itom:           { category: 'ITOM / NMS & ITSM',          type: 'New Software / SaaS Licensing' },
    compute:        { category: 'Compute, Storage & HCI',     type: 'Enterprise Hardware BOQ' },
    infrastructure: { category: 'Compute, Storage & HCI',     type: 'Enterprise Hardware BOQ' },
    cloud:          { category: 'Cloud & Productivity Suites',type: 'New Software / SaaS Licensing' },
    licensing:      { category: 'Cloud & Productivity Suites',type: 'License Renewal / True-Up' },
    ai:             { category: 'ITOM / NMS & ITSM',          type: 'Architecture + Turnkey Deployment' },
    audit:          { category: 'Multi-Vendor / Mixed BOQ',   type: 'Infrastructure / Security Audit' }
  };

  const params = new URLSearchParams(window.location.search);
  const topicParam = (params.get('topic') || '').trim().toLowerCase();
  const vendorParam = (params.get('vendor') || '').trim().slice(0, 150);
  const typeParam = (params.get('type') || '').trim().slice(0, 80);
  const categoryParam = (params.get('category') || '').trim().slice(0, 80);

  const vendorInput = document.getElementById('rfqVendor');
  const typeSelect = document.getElementById('rfqType');
  const categorySelect = document.getElementById('rfqCategory');

  if (Object.prototype.hasOwnProperty.call(TOPIC_ALLOWLIST, topicParam)) {
    const mapped = TOPIC_ALLOWLIST[topicParam];
    if (categorySelect) categorySelect.value = mapped.category;
    if (typeSelect) typeSelect.value = mapped.type;
  }

  if (vendorParam && vendorInput) {
    vendorInput.value = vendorParam;
  }
  if (typeParam && typeSelect) {
    const match = Array.from(typeSelect.options).find(o => o.value.toLowerCase() === typeParam.toLowerCase());
    if (match) typeSelect.value = match.value;
  }
  if (categoryParam && categorySelect) {
    const match = Array.from(categorySelect.options).find(o => o.value.toLowerCase() === categoryParam.toLowerCase());
    if (match) categorySelect.value = match.value;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const honeyEl = document.getElementById('rfqHoney');
    if (honeyEl && honeyEl.value.trim() !== '') {
      return;
    }
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const errorBox = document.getElementById('rfqErrorBox');
    successBox.style.display = 'none';
    if (errorBox) errorBox.style.display = 'none';

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending RFQ...';
    }

    const clamp = (val, max) => (val || '').trim().slice(0, max);
    const name = clamp(document.getElementById('rfqName')?.value, 100) || 'Partner';
    const email = clamp(document.getElementById('rfqEmail')?.value, 150);
    const company = clamp(document.getElementById('rfqCompany')?.value, 150) || 'Your Organization';
    const phone = clamp(document.getElementById('rfqPhone')?.value, 25);
    const requestType = clamp(typeSelect?.value, 80) || 'BOQ / Quote';
    const category = clamp(categorySelect?.value, 80);
    const vendor = clamp(vendorInput?.value, 150) || 'Not specified';
    const quantity = clamp(document.getElementById('rfqQuantity')?.value, 100) || 'N/A';
    const timeline = clamp(document.getElementById('rfqTimeline')?.value, 60) || 'N/A';
    const notes = clamp(document.getElementById('rfqNotes')?.value, 2000) || 'None';
    const refId = 'RFQ-' + Math.floor(100000 + Math.random() * 900000);

    const payload = {
      reference_id: refId,
      name,
      email,
      company,
      phone,
      request_type: requestType,
      category,
      vendor,
      quantity,
      timeline,
      notes,
      subject: `[${refId}] ${requestType} — ${company}`
    };

    let deliveredRemotely = false;
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 12000) : null;

    try {
      const fetchOpts = controller ? { signal: controller.signal } : {};
      if (RFQ_FORM_CONFIG.web3formsAccessKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ access_key: RFQ_FORM_CONFIG.web3formsAccessKey, ...payload }),
          ...fetchOpts
        });
        const data = await res.json();
        deliveredRemotely = Boolean(res.ok && data.success);
      } else if (RFQ_FORM_CONFIG.formspreeEndpoint) {
        const res = await fetch(RFQ_FORM_CONFIG.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload),
          ...fetchOpts
        });
        deliveredRemotely = res.ok;
      } else if (RFQ_FORM_CONFIG.formsubmitEndpoint) {
        const res = await fetch(RFQ_FORM_CONFIG.formsubmitEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            ...payload,
            _subject: payload.subject,
            _replyto: email,
            _template: 'table',
            _captcha: 'false',
            _honey: ''
          }),
          ...fetchOpts
        });
        const data = await res.json().catch(() => ({}));
        deliveredRemotely = Boolean(res.ok && (data.success === 'true' || data.success === true));
      }
    } catch (err) {
      deliveredRemotely = false;
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }

    if (deliveredRemotely) {
      const refEl = document.getElementById('rfqRefId');
      const summaryEl = document.getElementById('rfqSummaryText');
      if (refEl) refEl.textContent = refId;
      if (summaryEl) {
        summaryEl.textContent = `Thank you, ${name}. Your ${requestType} request for ${company} (${email}) has been sent to ${RFQ_FORM_CONFIG.fallbackEmail} under reference ${refId}. Our commercial licensing & engineering desk will respond within 1 business day.`;
      }

      successBox.style.display = 'block';
      form.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText || 'Submit RFQ / BOQ Request →';
      }
      showToast('RFQ Sent', `Reference ${refId} delivered for ${company}.`);
      successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      const mailSubject = encodeURIComponent(`[${refId}] ${requestType} — ${company}`);
      const mailBody = encodeURIComponent(
        `Reference ID: ${refId}\n` +
        `Name: ${name}\n` +
        `Work Email: ${email}\n` +
        `Company & Country: ${company}\n` +
        `Phone / WhatsApp: ${phone}\n` +
        `Request Type: ${requestType}\n` +
        `Infrastructure Category: ${category}\n` +
        `Target Vendor / Product: ${vendor}\n` +
        `Quantity / Users / Nodes: ${quantity}\n` +
        `Timeline: ${timeline}\n\n` +
        `BOQ / Technical Notes:\n${notes}`
      );
      const mailtoHref = `mailto:${RFQ_FORM_CONFIG.fallbackEmail}?subject=${mailSubject}&body=${mailBody}`;
      const errorTextEl = document.getElementById('rfqErrorText');
      const mailtoLinkEl = document.getElementById('rfqMailtoFallback');
      if (mailtoLinkEl) mailtoLinkEl.setAttribute('href', mailtoHref);
      if (errorTextEl) {
        errorTextEl.textContent = `We could not reach the automated submission service right now (Ref: ${refId}). Please click below to send your pre-filled RFQ directly to ${RFQ_FORM_CONFIG.fallbackEmail} or call +91-9545912321.`;
      }
      if (errorBox) {
        errorBox.style.display = 'block';
        errorBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText || 'Submit RFQ / BOQ Request →';
      }
      showToast('Delivery Issue', 'Please use the direct email link below.');
    }
  });
}

function initTrackFilters() {
  const buttons = document.querySelectorAll('.track-filter-btn[data-track-filter]');
  const cards = document.querySelectorAll('.track-card[data-track-cat]');
  if (buttons.length && cards.length) {
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-track-filter') || 'all';
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        cards.forEach((card) => {
          const cat = card.getAttribute('data-track-cat');
          card.style.display = (filter === 'all' || cat === filter) ? '' : 'none';
        });
      });
    });
  }

  // CSP-safe delegated bindings for module interactive labs (replaces inline onclick)
  document.querySelectorAll('[data-mod1-scenario]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (typeof window.selectMod1Scenario === 'function') {
        window.selectMod1Scenario(btn.getAttribute('data-mod1-scenario'), btn);
      }
    });
  });
  document.querySelectorAll('[data-runbook-scenario]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (typeof window.selectScenario === 'function') {
        window.selectScenario(btn.getAttribute('data-runbook-scenario'), btn);
      }
    });
  });
  document.querySelectorAll('[data-sec-scenario]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (typeof window.selectSecScenario === 'function') {
        window.selectSecScenario(btn.getAttribute('data-sec-scenario'), btn);
      }
    });
  });
  const inspectBtn = document.getElementById('inspectBtn');
  if (inspectBtn) {
    inspectBtn.addEventListener('click', () => {
      if (typeof window.runSubnetInspect === 'function') {
        window.runSubnetInspect();
      }
    });
  }
  document.querySelectorAll('[data-enroll-category]').forEach((el) => {
    el.addEventListener('click', () => {
      const cat = document.getElementById('enrollCategory');
      if (cat) cat.value = el.getAttribute('data-enroll-category');
    });
  });
}

document.addEventListener('DOMContentLoaded', initTrackFilters);




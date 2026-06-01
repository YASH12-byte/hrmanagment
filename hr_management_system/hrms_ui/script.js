const modules = [
  {
    name: "Employee Record Management",
    desc: "Central profiles with personal, job, and document history.",
    tags: ["Profiles", "Onboarding", "Documents"],
  },
  {
    name: "Attendance & Time Tracking System",
    desc: "Track shifts, check-ins, overtime, and real-time presence.",
    tags: ["Biometric", "Shifts", "Overtime"],
  },
  {
    name: "Leave Management Portal",
    desc: "Simple leave requests, approvals, balances, and holiday calendars.",
    tags: ["Requests", "Approval Flow", "Calendar"],
  },
  {
    name: "Payroll & Salary Management",
    desc: "Automated salary processing with deductions and tax-ready exports.",
    tags: ["Payroll", "Payslips", "Compliance"],
  },
  {
    name: "Recruitment & Hiring System",
    desc: "Job posting, candidate pipeline, and interview scheduling.",
    tags: ["Jobs", "Pipeline", "Interviews"],
  },
  {
    name: "Employee Performance Evaluation",
    desc: "Goal tracking, periodic reviews, and performance scorecards.",
    tags: ["KPIs", "Feedback", "Reviews"],
  },
  {
    name: "Employee Self-Service Dashboard",
    desc: "Self-service for profile updates, leave, payslips, and claims.",
    tags: ["Self-Service", "Documents", "Requests"],
  },
  {
    name: "AI-Based HR Assistant Chatbot",
    desc: "Answer policy questions, guide workflows, and suggest next actions.",
    tags: ["AI", "Policy Help", "Automation"],
  },
  {
    name: "Smart Resume Analyzer & ATS Checker",
    desc: "Evaluate resumes against JD keywords and fit scoring.",
    tags: ["ATS", "Matching", "Scoring"],
  },
  {
    name: "HR Analytics & Reporting Dashboard",
    desc: "Insights for attrition, headcount, payroll trends, and attendance.",
    tags: ["Analytics", "Charts", "Forecasting"],
  },
];

const kpis = [
  { label: "Total Employees", value: "1,284" },
  { label: "Today's Attendance", value: "93.4%" },
  { label: "Open Positions", value: "26" },
  { label: "Payroll Accuracy", value: "99.2%" },
];

const AUTH_USERS_KEY = "pulsehr_users";
const AUTH_SESSION_KEY = "pulsehr_session_user";

const authScreen = document.getElementById("authScreen");
const appShell = document.getElementById("appShell");
const loginTabBtn = document.getElementById("loginTabBtn");
const registerTabBtn = document.getElementById("registerTabBtn");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const authFeedback = document.getElementById("authFeedback");

const nav = document.getElementById("moduleNav");
const moduleGrid = document.getElementById("moduleGrid");
const kpiGrid = document.getElementById("kpiGrid");
const template = document.getElementById("moduleCardTemplate");
const searchInput = document.getElementById("searchInput");
const notifyBtn = document.getElementById("notifyBtn");
const logoutBtn = document.getElementById("logoutBtn");
const runInsightsBtn = document.getElementById("runInsightsBtn");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

function getStoredUsers() {
  const raw = localStorage.getItem(AUTH_USERS_KEY);
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function saveUsers(users) {
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
}

function showAuthMessage(message) {
  authFeedback.textContent = message;
}

function switchAuthTab(tab) {
  const showLogin = tab === "login";
  loginTabBtn.classList.toggle("active", showLogin);
  registerTabBtn.classList.toggle("active", !showLogin);
  loginForm.classList.toggle("hidden", !showLogin);
  registerForm.classList.toggle("hidden", showLogin);
  showAuthMessage("");
}

function showDashboard(username) {
  authScreen.classList.add("hidden");
  appShell.classList.remove("hidden");
  chatMessages.innerHTML = "";
  showBotMessage(`Welcome ${username}. Ask me anything about HR operations.`);
}

function initAuth() {
  const savedUser = localStorage.getItem(AUTH_SESSION_KEY);
  if (savedUser) {
    showDashboard(savedUser);
    return;
  }
  switchAuthTab("login");
}

function renderKPIs() {
  kpiGrid.innerHTML = "";
  kpis.forEach((kpi) => {
    const box = document.createElement("div");
    box.className = "kpi";
    box.innerHTML = `<span>${kpi.label}</span><strong>${kpi.value}</strong>`;
    kpiGrid.appendChild(box);
  });
}

function renderModules(list) {
  nav.innerHTML = "";
  moduleGrid.innerHTML = "";
  list.forEach((module, idx) => {
    const navBtn = document.createElement("button");
    navBtn.className = "btn";
    navBtn.textContent = module.name;
    navBtn.addEventListener("click", () => {
      showBotMessage(`Opening ${module.name}.`);
    });
    nav.appendChild(navBtn);

    const clone = template.content.cloneNode(true);
    const card = clone.querySelector(".module-card");
    card.style.animationDelay = `${idx * 70}ms`;
    clone.querySelector("h3").textContent = module.name;
    clone.querySelector("p").textContent = module.desc;

    const tagsWrap = clone.querySelector(".tags");
    module.tags.forEach((tag) => {
      const tagEl = document.createElement("span");
      tagEl.className = "tag";
      tagEl.textContent = tag;
      tagsWrap.appendChild(tagEl);
    });

    clone.querySelector("button").addEventListener("click", () => {
      showBotMessage(`Navigated to ${module.name}.`);
    });

    moduleGrid.appendChild(clone);
  });
}

function showMessage(text, who) {
  const item = document.createElement("div");
  item.className = `msg ${who}`;
  item.textContent = text;
  chatMessages.appendChild(item);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showBotMessage(text) {
  showMessage(text, "bot");
}

loginTabBtn.addEventListener("click", () => switchAuthTab("login"));
registerTabBtn.addEventListener("click", () => switchAuthTab("register"));

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  if (!username || !password) {
    showAuthMessage("Please enter username and password.");
    return;
  }

  const users = getStoredUsers();
  if (!users[username] || users[username] !== password) {
    showAuthMessage("Invalid username or password.");
    return;
  }

  localStorage.setItem(AUTH_SESSION_KEY, username);
  showDashboard(username);
});

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.getElementById("registerUsername").value.trim();
  const password = document.getElementById("registerPassword").value.trim();
  if (!username || !password) {
    showAuthMessage("Please enter username and password.");
    return;
  }
  if (password.length < 4) {
    showAuthMessage("Use at least 4 characters for password.");
    return;
  }

  const users = getStoredUsers();
  if (users[username]) {
    showAuthMessage("Username already exists.");
    return;
  }

  users[username] = password;
  saveUsers(users);
  showAuthMessage("Registration successful. Please login.");
  registerForm.reset();
  switchAuthTab("login");
});

searchInput.addEventListener("input", (event) => {
  const query = event.target.value.toLowerCase().trim();
  const filtered = modules.filter((m) => m.name.toLowerCase().includes(query));
  renderModules(filtered.length ? filtered : modules);
});

notifyBtn.addEventListener("click", () => {
  showBotMessage("3 pending leave approvals and 2 interview reminders.");
});

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem(AUTH_SESSION_KEY);
  appShell.classList.add("hidden");
  authScreen.classList.remove("hidden");
  loginForm.reset();
  registerForm.reset();
  switchAuthTab("login");
  showAuthMessage("You have been logged out.");
});

runInsightsBtn.addEventListener("click", () => {
  showBotMessage("AI insight: Attrition risk increased by 4% in Support this month.");
});

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = chatInput.value.trim();
  if (!value) return;
  showMessage(value, "user");
  chatInput.value = "";
  window.setTimeout(() => {
    showBotMessage("I can help with payroll dates, leave policies, and hiring analytics.");
  }, 350);
});

renderKPIs();
renderModules(modules);
initAuth();

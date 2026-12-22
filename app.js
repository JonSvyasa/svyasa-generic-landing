// S-VYASA Page 2 ("Learn. Connect. Grow with Industry.") Interactive Script
(() => {

// 1. Mobile Navigation Drawer
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileNavDrawer = document.getElementById("mobile-nav-drawer");

if (mobileMenuBtn && mobileNavDrawer) {
  mobileMenuBtn.addEventListener("click", () => {
    mobileNavDrawer.showModal();
  });

  mobileNavDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNavDrawer.close();
    });
  });
}

// 2. S-VYASA 2027 Admission Portal Modal -> Standalone portal.html Page
const applyDialog = document.getElementById("apply-dialog");
const portalModalClose = document.getElementById("portal-modal-close");
const portalStep1 = document.getElementById("portal-step-1");
const portalStep2 = document.getElementById("portal-step-2");
const stepperPill1 = document.getElementById("stepper-pill-1");
const stepperPill2 = document.getElementById("stepper-pill-2");

const portalStep1Form = document.getElementById("portal-step1-form");
const applyFullNameInput = document.getElementById("apply-full-name");
const applyEmailInput = document.getElementById("apply-email");
const applyCountryCodeSelect = document.getElementById("apply-country-code");
const applyMobileInput = document.getElementById("apply-mobile-number");
const portalOtpBox = document.getElementById("portal-otp-box");
const applyOtpInput = document.getElementById("apply-otp-input");
const portalOtpPhone = document.getElementById("portal-otp-phone");
const portalOtpError = document.getElementById("portal-otp-error");
const portalChangePhoneBtn = document.getElementById("portal-change-phone");
const portalStep1Submit = document.getElementById("portal-step1-submit");

const portalStep2Form = document.getElementById("portal-step2-form");
const portalVerifiedPhone = document.getElementById("portal-verified-phone");
const portalAcademicStatusSelect = document.getElementById("apply-academic-status");
const portalLevelSelect = document.getElementById("apply-programme-level");
const portalDegreeSelect = document.getElementById("apply-degree");
const portalProgrammeSelect = document.getElementById("apply-preferred-programme");

// Hero Inline 2-Step Counselling Form Elements
const heroStep1 = document.getElementById("hero-step-1");
const heroStep2 = document.getElementById("hero-step-2");
const heroStepper1 = document.getElementById("hero-stepper-1");
const heroStepper2 = document.getElementById("hero-stepper-2");
const heroStep1Form = document.getElementById("hero-step1-form");
const heroStep2Form = document.getElementById("hero-step2-form");
const heroRegisterFields = document.getElementById("hero-register-fields");
const heroStateCityRow = document.getElementById("hero-state-city-row");
const heroConsentRow = document.getElementById("hero-consent-row");
const heroFullNameInput = document.getElementById("hero-full-name");
const heroEmailInput = document.getElementById("hero-email");
const heroStateSelect = document.getElementById("hero-state");
const heroCitySelect = document.getElementById("hero-city");
const heroCountryCodeSelect = document.getElementById("hero-country-code");
const heroMobileInput = document.getElementById("hero-mobile-number");
const heroOtpInput = document.getElementById("hero-otp-input");
const heroSendOtpBtn = document.getElementById("hero-send-otp-btn");
const heroOtpFeedback = document.getElementById("hero-otp-feedback");
const heroRegisterBtn = document.getElementById("hero-register-btn");
const heroSkipOtpBtn = document.getElementById("hero-skip-otp-btn");
const heroAuthToggle = document.getElementById("hero-auth-toggle");
const heroAccountPrompt = document.getElementById("hero-account-prompt");
const heroFormTitle = document.getElementById("hero-form-title");
const heroVerifiedPhone = document.getElementById("hero-verified-phone");
const heroBackStep1Btn = document.getElementById("hero-back-step1");
const heroAcademicStatusSelect = document.getElementById("hero-academic-status");
const heroLevelSelect = document.getElementById("hero-programme-level");
const heroDegreeSelect = document.getElementById("hero-degree");
const heroProgrammeSelect = document.getElementById("hero-preferred-programme");

const portalDetailsForm = document.getElementById("portal-details-form");
const portalFirstName = document.getElementById("portal-first-name");
const portalMiddleName = document.getElementById("portal-middle-name");
const portalLastName = document.getElementById("portal-last-name");
const portalEmailReadonly = document.getElementById("portal-email-readonly");
const portalPhoneReadonly = document.getElementById("portal-phone-readonly");
const portalChipPhone = document.getElementById("portal-chip-phone");
const portalSelectedMeta = document.getElementById("portal-selected-meta");
const portalStateSelect = document.getElementById("portal-state");
const portalCityInput = document.getElementById("portal-city");
const portalSaveStatus = document.getElementById("portal-save-status");
const portalAutosaveStatus = document.getElementById("portal-autosave-status");
const portalFillTestBtn = document.getElementById("portal-fill-test");
const portalResetAuthBtn = document.getElementById("portal-reset-auth");
const portalSkipOtpBtn = document.getElementById("portal-skip-otp");
const portalResetTestBtn = document.getElementById("portal-reset-test");
const portalRailSteps = Array.from(document.querySelectorAll("[data-portal-step]"));
const portalPanels = Array.from(document.querySelectorAll("[data-portal-panel]"));
const portalFeeForm = document.getElementById("portal-fee-form");
const portalWaiverInput = document.getElementById("portal-waiver-code");
const portalApplyWaiverBtn = document.getElementById("portal-apply-waiver");
const portalWaiverStatus = document.getElementById("portal-waiver-status");
const portalFeeAmount = document.getElementById("portal-fee-amount");
const portalProfileForm = document.getElementById("portal-profile-form");
const profileNameInput = document.getElementById("profile-name");
const profileApplyingForSelect = document.getElementById("profile-applying-for");
const portalSlotForm = document.getElementById("portal-slot-form");
const portalExamSlotSelect = document.getElementById("portal-exam-slot");
const portalMeritNextBtn = document.getElementById("portal-merit-next");
const portalScheduledSlotNote = document.getElementById("portal-scheduled-slot-note");
const portalExamCompleteBtn = document.getElementById("portal-exam-complete");
const portalConfirmAdmissionBtn = document.getElementById("portal-confirm-admission");
const portalAdmissionConfirmedMsg = document.getElementById("portal-admission-confirmed-msg");

const WHATSAPP_BASE = "https://wa.me/918067178000";
function buildWhatsAppProgrammeHref(progName) {
  const msg = progName
    ? `Hi, I would like to enquire about ${progName} at S-VYASA.`
    : "Hi, I would like to enquire about admissions at S-VYASA.";
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;
}

let otpSent = false;
const PORTAL_STORAGE_KEY = "svyasa_portal_draft_v1";

const portalCatalogueByLevel = {
  ug: [
    {
      degree: "B.Tech.",
      label: "B.Tech. — Bachelor of Technology",
      programmes: [
        "B.Tech. — Computer Science and Engineering",
        "B.Tech. — CSE (Artificial Intelligence & Machine Learning)",
        "B.Tech. — CSE (IoT, Cyber Security & Blockchain Technology) with AI",
        "B.Tech. — CSE (Artificial Intelligence)",
        "B.Tech. — Artificial Intelligence & Machine Learning",
        "B.Tech. — Artificial Intelligence & Data Science",
        "B.Tech. — Robotics & Artificial Intelligence",
        "B.Tech. — ECE with VLSI Design & Semiconductor Technology",
        "B.Tech. — EEE (EV Technology) with Mahindra Electric",
      ],
    },
    {
      degree: "BCA",
      label: "BCA — Bachelor of Computer Applications",
      programmes: [
        "BCA — Cyber Security, Ethical Hacking & Digital Forensics",
        "BCA — AI, ML & DS",
      ],
    },
    {
      degree: "BBA",
      label: "BBA — Bachelor of Business Administration",
      programmes: [
        "BBA — Aviation, Logistics and Supply Chain Management",
        "BBA — Artificial Intelligence, Digital Marketing and Business Analytics",
      ],
    },
    {
      degree: "B.Com.",
      label: "B.Com. — Bachelor of Commerce (ACCA)",
      programmes: ["B.Com. — International Accounting and Finance Integrated with ACCA"],
    },
    {
      degree: "B.Sc.",
      label: "B.Sc. — Psychology (Clinical)",
      programmes: ["B.Sc. — Psychology (Clinical)"],
    },
    {
      degree: "BOT",
      label: "BOT — Bachelor of Occupational Therapy",
      programmes: ["BOT — Bachelor of Occupational Therapy"],
    },
  ],
  pg: [
    {
      degree: "M.Tech.",
      label: "M.Tech. — Master of Technology",
      programmes: [
        "M.Tech. — Computer Science and Engineering",
        "M.Tech. — CSE (Cyber Security)",
        "M.Tech. — Artificial Intelligence and Data Science",
        "M.Tech. — Electronics and Communication Engineering",
        "M.Tech. (WP) — Artificial Intelligence and Data Science",
        "M.Tech. (WP) — Computer Science and Engineering",
      ],
    },
    {
      degree: "MCA",
      label: "MCA — Master of Computer Applications",
      programmes: [
        "MCA — Cloud Computing and DevOps",
        "MCA — Cyber Security, Ethical Hacking & Digital Forensics",
        "MCA — Artificial Intelligence, Machine Learning and Data Science",
      ],
    },
    {
      degree: "MBA",
      label: "MBA Professional",
      programmes: [
        "MBA Professional — Business Analytics",
        "MBA Professional — Artificial Intelligence",
        "MBA Professional — Finance",
        "MBA Professional — Fintech",
        "MBA Professional — Marketing",
        "MBA Professional — Logistics & Supply Chain Management",
        "MBA Professional — Human Resources (HR)",
        "MBA Professional — Innovation & Entrepreneurship",
      ],
    },
    {
      degree: "M.Sc.",
      label: "M.Sc. — Master of Science",
      programmes: [
        "M.Sc. — Cloud Computing and DevOps",
        "M.Sc. — Cyber Security, Ethical Hacking & Digital Forensics",
        "M.Sc. — Artificial Intelligence, Machine Learning and Data Science",
        "M.Sc. — Psychology (Clinical)",
        "M.Sc. — Psychology (Neuro)",
        "M.Sc. — Psychology (Counselling)",
      ],
    },
  ],
};

function renderProgrammesForDegree(programmeSelect, levelKey, degreeCode) {
  if (!programmeSelect) return;
  const degrees = portalCatalogueByLevel[levelKey] || portalCatalogueByLevel.ug;
  const match = degrees.find((d) => d.degree === degreeCode) || degrees[0];
  programmeSelect.innerHTML = "";
  (match?.programmes || []).forEach((name) => {
    programmeSelect.add(new Option(name, name));
  });
}

function renderDegreesForLevel(degreeSelect, programmeSelect, levelKey) {
  const degrees = portalCatalogueByLevel[levelKey] || portalCatalogueByLevel.ug;
  if (degreeSelect) {
    degreeSelect.innerHTML = "";
    degrees.forEach((d) => {
      degreeSelect.add(new Option(d.label, d.degree));
    });
  }
  renderProgrammesForDegree(programmeSelect, levelKey, degrees[0]?.degree);
}

function bindLevelAndStatusSync(levelSelect, degreeSelect, statusSelect, programmeSelect) {
  renderDegreesForLevel(degreeSelect, programmeSelect, levelSelect?.value || "ug");

  levelSelect?.addEventListener("change", () => {
    renderDegreesForLevel(degreeSelect, programmeSelect, levelSelect.value);
  });

  degreeSelect?.addEventListener("change", () => {
    renderProgrammesForDegree(programmeSelect, levelSelect?.value || "ug", degreeSelect.value);
  });

  statusSelect?.addEventListener("change", () => {
    const val = statusSelect.value;
    const targetLevel = val === "Graduate" || val === "Working Professional" ? "pg" : "ug";
    if (levelSelect && levelSelect.value !== targetLevel) {
      levelSelect.value = targetLevel;
      renderDegreesForLevel(degreeSelect, programmeSelect, targetLevel);
    }
  });
}

bindLevelAndStatusSync(portalLevelSelect, portalDegreeSelect, portalAcademicStatusSelect, portalProgrammeSelect);
bindLevelAndStatusSync(heroLevelSelect, heroDegreeSelect, heroAcademicStatusSelect, heroProgrammeSelect);

function splitFullName(rawName) {
  const fullName = (rawName || "Aarav Sharma").trim().replace(/\s+/g, " ");
  const parts = fullName ? fullName.split(" ") : ["Aarav", "Sharma"];
  return {
    firstName: parts[0] || "Aarav",
    middleName: parts.length > 2 ? parts.slice(1, -1).join(" ") : "",
    lastName: parts.length > 1 ? parts[parts.length - 1] : "Sharma",
  };
}

function setModalStep(step) {
  const isStep2 = step === "step2";
  if (portalStep1) portalStep1.hidden = isStep2;
  if (portalStep2) portalStep2.hidden = !isStep2;
  if (stepperPill1) {
    stepperPill1.classList.toggle("is-active", !isStep2);
    stepperPill1.classList.toggle("is-done", isStep2);
  }
  if (stepperPill2) {
    stepperPill2.classList.toggle("is-active", isStep2);
  }
}

function resetOtpState() {
  otpSent = false;
  if (portalOtpBox) portalOtpBox.hidden = true;
  if (applyOtpInput) {
    applyOtpInput.value = "123456";
  }
  if (portalOtpError) portalOtpError.hidden = true;
  if (portalStep1Submit) {
    portalStep1Submit.innerHTML = 'SEND VERIFICATION OTP <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>';
  }
}

function fillTestApplicantData() {
  if (applyFullNameInput) applyFullNameInput.value = "Aarav Kumar Sharma";
  if (applyEmailInput) applyEmailInput.value = "test.applicant@example.com";
  if (applyCountryCodeSelect) applyCountryCodeSelect.value = "+91";
  if (applyMobileInput) applyMobileInput.value = "9876543210";
  if (portalFirstName) portalFirstName.value = "Aarav";
  if (portalMiddleName) portalMiddleName.value = "Kumar";
  if (portalLastName) portalLastName.value = "Sharma";
  if (portalEmailReadonly) portalEmailReadonly.value = "test.applicant@example.com";
  if (portalPhoneReadonly) portalPhoneReadonly.value = "+919876543210";
  if (portalChipPhone) portalChipPhone.textContent = "+919876543210";
  if (portalStateSelect) portalStateSelect.value = "Karnataka";
  if (portalCityInput) portalCityInput.value = "Bengaluru";
}

let currentPortalStep = 1;
const completedPortalSteps = new Set();

function goToPortalWorkspaceStep(stepNum, { focusHeading = false } = {}) {
  currentPortalStep = stepNum;
  let activePanel = null;
  portalPanels.forEach((panel) => {
    const num = Number(panel.getAttribute("data-portal-panel"));
    const match = num === stepNum;
    panel.hidden = !match;
    if (match) activePanel = panel;
  });
  portalRailSteps.forEach((btn) => {
    const num = Number(btn.getAttribute("data-portal-step"));
    const isActive = num === stepNum;
    const isDone = completedPortalSteps.has(num) && !isActive;
    btn.classList.toggle("is-active", isActive);
    btn.classList.toggle("is-done", isDone);
    if (isActive) {
      btn.setAttribute("aria-current", "step");
    } else {
      btn.removeAttribute("aria-current");
    }
  });
  if (focusHeading && activePanel) {
    activePanel.querySelector("h2[tabindex]")?.focus();
  }
}

function resetPortalDemo() {
  resetOtpState();
  fillTestApplicantData();
  if (portalAcademicStatusSelect) portalAcademicStatusSelect.value = "Class 12";
  if (portalLevelSelect) {
    portalLevelSelect.value = "ug";
    renderDegreesForLevel(portalDegreeSelect, portalProgrammeSelect, "ug");
  }
  completedPortalSteps.clear();
  if (portalFeeAmount) portalFeeAmount.textContent = "₹1,000";
  if (portalWaiverInput) portalWaiverInput.value = "SVYASA50";
  if (portalWaiverStatus) portalWaiverStatus.hidden = true;
  if (portalAdmissionConfirmedMsg) portalAdmissionConfirmedMsg.hidden = true;
  if (portalSaveStatus) portalSaveStatus.hidden = true;
  if (portalAutosaveStatus) portalAutosaveStatus.textContent = "Test Mode · Ready";
  try {
    localStorage.removeItem(PORTAL_STORAGE_KEY);
  } catch {
    // Ignore storage failures.
  }
  setModalStep("step1");
  if (portalPanels.length) goToPortalWorkspaceStep(1);
}

function autosavePortalDraft() {
  try {
    const existing = JSON.parse(localStorage.getItem(PORTAL_STORAGE_KEY) || "{}");
    const draft = {
      ...existing,
      firstName: portalFirstName?.value || "",
      middleName: portalMiddleName?.value || "",
      lastName: portalLastName?.value || "",
      email: portalEmailReadonly?.value || "",
      phone: portalPhoneReadonly?.value || existing.phone || "+919876543210",
      state: portalStateSelect?.value || "",
      city: portalCityInput?.value || "",
    };
    localStorage.setItem(PORTAL_STORAGE_KEY, JSON.stringify(draft));
    if (portalAutosaveStatus) {
      portalAutosaveStatus.textContent = "Saved just now";
    }
  } catch {
    // Ignore storage failures in restricted contexts.
  }
}

function hydrateStandalonePortalPage() {
  if (!portalDetailsForm) return;
  let stored = {};
  try {
    stored = JSON.parse(localStorage.getItem(PORTAL_STORAGE_KEY) || "{}");
  } catch {
    stored = {};
  }

  const params = new URLSearchParams(window.location.search);
  const firstName = params.get("firstName") || stored.firstName || "Aarav";
  const middleName = params.get("middleName") ?? stored.middleName ?? "Kumar";
  const lastName = params.get("lastName") || stored.lastName || "Sharma";
  const email = params.get("email") || stored.email || "test.applicant@example.com";
  const phone = params.get("phone") || stored.phone || "+919876543210";
  const role = params.get("role") || stored.role || "Student";
  const status = params.get("status") || stored.status || "Class 12";
  const programme = params.get("programme") || stored.programme || "B.Tech. — Computer Science and Engineering";
  const state = params.get("state") || stored.state || "Karnataka";
  const city = params.get("city") || stored.city || "Bengaluru";

  if (portalFirstName) portalFirstName.value = firstName;
  if (portalMiddleName) portalMiddleName.value = middleName;
  if (portalLastName) portalLastName.value = lastName;
  if (portalEmailReadonly) portalEmailReadonly.value = email;
  if (portalPhoneReadonly) portalPhoneReadonly.value = phone;
  if (portalChipPhone) portalChipPhone.textContent = phone;
  if (portalStateSelect && state) portalStateSelect.value = state;
  if (portalCityInput && city) portalCityInput.value = city;
  if (profileNameInput && !profileNameInput.value) {
    profileNameInput.value = [firstName, middleName, lastName].filter(Boolean).join(" ");
  }
  if (profileApplyingForSelect && !profileApplyingForSelect.value) {
    const isPg = /^(M\.|MCA|MBA)/i.test(programme);
    profileApplyingForSelect.value = isPg ? "Postgraduate (PG)" : "Undergraduate (UG)";
  }
  if (portalSelectedMeta && programme) {
    portalSelectedMeta.textContent = `${role} · ${status} · ${programme}`;
    portalSelectedMeta.hidden = false;
  }
  goToPortalWorkspaceStep(1);
}

function openApplyModal() {
  if (!applyDialog) return;
  const openMediaDialog = document.getElementById("media-dialog");
  if (openMediaDialog?.open) {
    openMediaDialog.close();
  }
  applyDialog.showModal();
  if (!portalStep2?.hidden) {
    portalProgrammeSelect?.focus();
  } else {
    applyFullNameInput?.focus();
  }
}

document.querySelectorAll("[data-open-apply-modal]").forEach((btn) => {
  btn.addEventListener("click", openApplyModal);
});

portalModalClose?.addEventListener("click", () => {
  applyDialog?.close();
});

portalChangePhoneBtn?.addEventListener("click", () => {
  resetOtpState();
  applyMobileInput?.focus();
});

function advanceToStep2() {
  const fullPhone = `${applyCountryCodeSelect?.value || "+91"}${applyMobileInput?.value || "9876543210"}`;
  if (portalOtpError) portalOtpError.hidden = true;
  if (portalVerifiedPhone) portalVerifiedPhone.textContent = fullPhone;
  setModalStep("step2");
}

portalFillTestBtn?.addEventListener("click", () => {
  fillTestApplicantData();
  applyFullNameInput?.focus();
});

portalResetAuthBtn?.addEventListener("click", resetPortalDemo);
portalResetTestBtn?.addEventListener("click", resetPortalDemo);
portalSkipOtpBtn?.addEventListener("click", advanceToStep2);

portalStep1Form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const fullPhone = `${applyCountryCodeSelect?.value || "+91"}${applyMobileInput?.value || "9876543210"}`;

  if (!otpSent) {
    otpSent = true;
    if (portalOtpPhone) portalOtpPhone.textContent = fullPhone;
    if (portalOtpBox) portalOtpBox.hidden = false;
    if (applyOtpInput && !applyOtpInput.value) {
      applyOtpInput.value = "123456";
    }
    if (portalStep1Submit) {
      portalStep1Submit.innerHTML = 'VERIFY &amp; CONTINUE <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>';
    }
    applyOtpInput?.focus();
    return;
  }

  advanceToStep2();
});

function navigateToPortalPage({ fullName, email, phone, role, status, programme, state, city }) {
  const names = splitFullName(fullName);
  const payload = {
    ...names,
    email: (email || "test.applicant@example.com").trim(),
    phone,
    role,
    status,
    programme,
    state: state || "Karnataka",
    city: city || "Bengaluru",
  };

  try {
    localStorage.setItem(PORTAL_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage failures.
  }

  const query = new URLSearchParams({
    firstName: payload.firstName,
    middleName: payload.middleName,
    lastName: payload.lastName,
    email: payload.email,
    phone: payload.phone,
    role: payload.role,
    status: payload.status,
    programme: payload.programme,
    state: payload.state,
    city: payload.city,
  });

  applyDialog?.close();
  window.location.href = `portal.html?${query.toString()}`;
}

portalStep2Form?.addEventListener("submit", (e) => {
  e.preventDefault();
  navigateToPortalPage({
    fullName: applyFullNameInput?.value,
    email: applyEmailInput?.value,
    phone: `${applyCountryCodeSelect?.value || "+91"}${applyMobileInput?.value || "9876543210"}`,
    role: portalStep2Form.querySelector('input[name="applicantRole"]:checked')?.value || "Student",
    status: portalAcademicStatusSelect?.value || "Class 12",
    programme: portalProgrammeSelect?.value || "B.Tech. — Computer Science and Engineering",
  });
});

// Hero Inline Form Handlers
const citiesByState = {
  Karnataka: ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi-Dharwad", "Belagavi", "Other"],
  "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Tirupati", "Other"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Salem", "Tiruchirappalli", "Other"],
  Telangana: ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar", "Other"],
  Kerala: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur", "Other"],
  Maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik", "Thane", "Other"],
  "Delhi NCR": ["New Delhi", "Gurugram", "Noida", "Faridabad", "Ghaziabad", "Other"],
  Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Other"],
  Rajasthan: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Other"],
  "Uttar Pradesh": ["Lucknow", "Kanpur", "Varanasi", "Agra", "Prayagraj", "Other"],
  "West Bengal": ["Kolkata", "Howrah", "Siliguri", "Durgapur", "Other"],
  Other: ["Other"],
};

function populateHeroCities(state, preferredCity = "") {
  if (!heroCitySelect) return;
  const list = citiesByState[state] || [];
  heroCitySelect.innerHTML = "";
  heroCitySelect.add(new Option("Select City *", ""));
  list.forEach((city) => {
    heroCitySelect.add(new Option(city, city));
  });
  if (preferredCity && list.includes(preferredCity)) {
    heroCitySelect.value = preferredCity;
  }
}

if (heroStateSelect) {
  populateHeroCities(heroStateSelect.value || "Karnataka", "Bengaluru");
  heroStateSelect.addEventListener("change", () => {
    populateHeroCities(heroStateSelect.value);
  });
}

let heroLoginMode = false;

function setHeroStep(step) {
  const isStep2 = step === "step2";
  if (heroStep1) heroStep1.hidden = isStep2;
  if (heroStep2) heroStep2.hidden = !isStep2;
  if (heroStepper1) {
    heroStepper1.classList.toggle("is-active", !isStep2);
    heroStepper1.classList.toggle("is-done", isStep2);
  }
  if (heroStepper2) {
    heroStepper2.classList.toggle("is-active", isStep2);
  }
  if (isStep2) {
    heroAcademicStatusSelect?.focus();
  } else {
    heroMobileInput?.focus();
  }
}

function advanceHeroToStep2() {
  const phone = `${heroCountryCodeSelect?.value || "+91"}${heroMobileInput?.value || "9876543210"}`;
  if (heroVerifiedPhone) heroVerifiedPhone.textContent = phone;
  setHeroStep("step2");
}

heroSendOtpBtn?.addEventListener("click", () => {
  const phone = `${heroCountryCodeSelect?.value || "+91"}${heroMobileInput?.value || "9876543210"}`;
  if (heroOtpInput && !heroOtpInput.value) {
    heroOtpInput.value = "123456";
  }
  if (heroOtpFeedback) {
    heroOtpFeedback.textContent = `Demo OTP 123456 sent to ${phone}`;
    heroOtpFeedback.hidden = false;
  }
  heroOtpInput?.focus();
});

heroAuthToggle?.addEventListener("click", () => {
  heroLoginMode = !heroLoginMode;
  if (heroRegisterFields) heroRegisterFields.hidden = heroLoginMode;
  if (heroStateCityRow) heroStateCityRow.hidden = heroLoginMode;
  if (heroConsentRow) heroConsentRow.hidden = heroLoginMode;
  if (heroFormTitle) {
    heroFormTitle.textContent = heroLoginMode
      ? "Log in to resume your application"
      : "Apply Now";
  }
  if (heroRegisterBtn) {
    heroRegisterBtn.textContent = heroLoginMode ? "Log in & Continue" : "Register";
  }
  if (heroAccountPrompt) {
    heroAccountPrompt.textContent = heroLoginMode ? "New applicant?" : "Already have an account?";
  }
  if (heroAuthToggle) {
    heroAuthToggle.textContent = heroLoginMode ? "Register" : "Log in";
  }
});

heroSkipOtpBtn?.addEventListener("click", advanceHeroToStep2);

heroBackStep1Btn?.addEventListener("click", () => {
  setHeroStep("step1");
});

heroStep1Form?.addEventListener("submit", (e) => {
  e.preventDefault();
  advanceHeroToStep2();
});

heroStep2Form?.addEventListener("submit", (e) => {
  e.preventDefault();
  navigateToPortalPage({
    fullName: heroFullNameInput?.value || "Aarav Sharma",
    email: heroEmailInput?.value || "test.applicant@example.com",
    phone: `${heroCountryCodeSelect?.value || "+91"}${heroMobileInput?.value || "9876543210"}`,
    role: heroStep2Form.querySelector('input[name="heroApplicantRole"]:checked')?.value || "Student",
    status: heroAcademicStatusSelect?.value || "Class 12",
    programme: heroProgrammeSelect?.value || "B.Tech. — Computer Science and Engineering",
    state: heroStateSelect?.value || "Karnataka",
    city: heroCitySelect?.value || "Bengaluru",
  });
});

[portalFirstName, portalMiddleName, portalLastName, portalEmailReadonly, portalStateSelect, portalCityInput].forEach(
  (el) => {
    el?.addEventListener("blur", autosavePortalDraft);
  }
);

portalRailSteps.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = Number(btn.getAttribute("data-portal-step"));
    if (target) goToPortalWorkspaceStep(target, { focusHeading: true });
  });
});

portalDetailsForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  autosavePortalDraft();
  if (profileNameInput) {
    profileNameInput.value = [portalFirstName?.value, portalMiddleName?.value, portalLastName?.value]
      .filter(Boolean)
      .join(" ");
  }
  completedPortalSteps.add(1);
  goToPortalWorkspaceStep(2, { focusHeading: true });
});

portalApplyWaiverBtn?.addEventListener("click", () => {
  const code = (portalWaiverInput?.value || "").trim().toUpperCase();
  if (!code) {
    if (portalFeeAmount) portalFeeAmount.textContent = "₹1,000";
    if (portalWaiverStatus) portalWaiverStatus.hidden = true;
    return;
  }
  const discounted = code === "SVYASA100" ? "₹0" : "₹500";
  if (portalFeeAmount) portalFeeAmount.textContent = discounted;
  if (portalWaiverStatus) {
    portalWaiverStatus.textContent = `Code "${code}" applied (${discounted === "₹0" ? "100%" : "50%"} waiver).`;
    portalWaiverStatus.hidden = false;
  }
});

portalFeeForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  completedPortalSteps.add(2);
  goToPortalWorkspaceStep(3, { focusHeading: true });
});

portalProfileForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  autosavePortalDraft();
  completedPortalSteps.add(3);
  goToPortalWorkspaceStep(4, { focusHeading: true });
});

portalSlotForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (portalScheduledSlotNote && portalExamSlotSelect) {
    portalScheduledSlotNote.textContent = `Scheduled Slot: ${portalExamSlotSelect.value}`;
    portalScheduledSlotNote.hidden = false;
  }
  completedPortalSteps.add(4);
  goToPortalWorkspaceStep(5, { focusHeading: true });
});

portalMeritNextBtn?.addEventListener("click", () => {
  completedPortalSteps.add(5);
  goToPortalWorkspaceStep(6, { focusHeading: true });
});

portalExamCompleteBtn?.addEventListener("click", () => {
  completedPortalSteps.add(6);
  goToPortalWorkspaceStep(7, { focusHeading: true });
});

portalConfirmAdmissionBtn?.addEventListener("click", () => {
  completedPortalSteps.add(7);
  goToPortalWorkspaceStep(7);
  if (portalAdmissionConfirmedMsg) {
    portalAdmissionConfirmedMsg.textContent =
      "[Test Mode] Seat confirmed at S-VYASA Global City Campus, Bengaluru.";
    portalAdmissionConfirmedMsg.hidden = false;
  }
});

hydrateStandalonePortalPage();

// 2b. Programmes Explorer (Level Tabs -> Degree Sidebar -> Expandable Interest Cards)
const progExplorer = document.getElementById("prog-explorer");
if (progExplorer) {
  const levelTabs = Array.from(progExplorer.querySelectorAll(".level-tab"));
  const degreeListEl = document.getElementById("degree-list");
  const schoolEl = document.getElementById("explorer-school");
  const titleEl = document.getElementById("explorer-degree-title");
  const taglineEl = document.getElementById("explorer-tagline");
  const metaEl = document.getElementById("explorer-meta");
  const interestGridEl = document.getElementById("interest-grid");
  const applyBtnEl = document.getElementById("explorer-apply-btn");
  const mobileApplyBtnEl = document.getElementById("explorer-mobile-apply-btn");
  const spotlightImgEl = document.getElementById("spotlight-img");
  const spotlightEyebrowEl = document.getElementById("spotlight-degree-eyebrow");
  const spotlightTitleEl = document.getElementById("spotlight-prog-title");
  const spotlightDescEl = document.getElementById("spotlight-prog-desc");

  const spotlightImages = [
    "images/web/campus/DSC06260.webp",
    "images/web/campus/DSC04913.webp",
    "images/web/campus/DSC07957.webp",
    "images/web/campus/DSC06319.webp",
    "images/web/campus/AB_01421.webp",
    "images/web/campus/DSC07581.webp",
    "images/web/campus/_FX33585.webp",
    "images/web/programmes/cse.webp",
  ];

  // Programme-specific artwork (generated with Magnific) for the preview card, per UG/PG programme.
  const programmeImages = {
    "B.Tech. Computer Science and Engineering": {
      src: "images/web/programmes/cse.webp",
      alt: "Indian B.Tech. students coding together on laptops in the campus computer lab",
    },
    "B.Tech. CSE (Artificial Intelligence & Machine Learning)": {
      src: "images/web/programmes/cse-aiml.webp",
      alt: "Indian students reviewing a machine-learning model on a laptop",
    },
    "B.Tech. CSE (IoT, Cyber Security & Blockchain Technology) with AI": {
      src: "images/web/programmes/cse-cyber.webp",
      alt: "Indian students analysing code and a network map in the cyber security lab",
    },
    "B.Tech. CSE (Artificial Intelligence)": {
      src: "images/web/programmes/cse-ai.webp",
      alt: "Indian student presenting an AI project in front of a neural-network display",
    },
    "B.Tech. (Artificial Intelligence & Machine Learning)": {
      src: "images/web/programmes/ai-ml.webp",
      alt: "Indian students testing a robotic arm in the AI and robotics lab",
    },
    "B.Tech. (Artificial Intelligence & Data Science)": {
      src: "images/web/programmes/ai-ds.webp",
      alt: "Indian students reviewing analytics dashboards on a large screen",
    },
    "B.Tech. Robotics & Artificial Intelligence": {
      src: "images/web/programmes/robotics-ai.webp",
      alt: "Indian students assembling a humanoid robot in the robotics lab",
    },
    "B.Tech. ECE with VLSI Design & Semiconductor Technology": {
      src: "images/web/programmes/ece-vlsi.webp",
      alt: "Indian student inspecting a silicon wafer through a microscope in the semiconductor lab",
    },
    "B.Tech. EEE (EV Technology) with Mahindra Electric": {
      src: "images/web/programmes/eee-ev.webp",
      alt: "Indian students inspecting the battery pack of an electric vehicle in the workshop",
    },
    "BCA Cyber Security, Ethical Hacking & Digital Forensics": {
      src: "images/web/programmes/bca-cyber.webp",
      alt: "Indian BCA students examining a hard drive in the digital forensics lab",
    },
    "BCA AI, ML & DS": {
      src: "images/web/programmes/bca-ai.webp",
      alt: "Indian BCA students training an AI model in the computer lab",
    },
    "BBA Aviation, Logistics and Supply Chain Management": {
      src: "images/web/programmes/bba-aviation.webp",
      alt: "Indian business students planning a supply chain around a model cargo aircraft",
    },
    "BBA Artificial Intelligence, Digital Marketing and Business Analytics": {
      src: "images/web/programmes/bba-ai-marketing.webp",
      alt: "Indian business students planning a digital marketing campaign",
    },
    "B.Com. International Accounting and Finance Integrated with ACCA": {
      src: "images/web/programmes/bcom-acca.webp",
      alt: "Indian commerce students reviewing annual reports and finance models",
    },
    "B.Sc. Psychology (Clinical)": {
      src: "images/web/programmes/bsc-psychology.webp",
      alt: "Indian psychology students practising a supervised clinical interview",
    },
    "BOT – Bachelor of Occupational Therapy": {
      src: "images/web/programmes/bot.webp",
      alt: "Indian occupational therapy students working with adaptive equipment",
    },
    "M.Tech. Computer Science and Engineering": {
      src: "images/web/programmes/mtech-cse.webp",
      alt: "Indian postgraduate students reviewing a system architecture in the computing lab",
    },
    "M.Tech. CSE (Cyber Security)": {
      src: "images/web/programmes/mtech-cyber.webp",
      alt: "Indian M.Tech. students monitoring network traffic in a security operations centre",
    },
    "M.Tech. Artificial Intelligence and Data Science": {
      src: "images/web/programmes/mtech-ai-ds.webp",
      alt: "Indian postgraduate researchers comparing deep-learning results in the AI lab",
    },
    "M.Tech. Electronics and Communication Engineering": {
      src: "images/web/programmes/mtech-ece.webp",
      alt: "Indian postgraduate students testing a circuit board with an oscilloscope",
    },
    "M.Tech. (WP) Artificial Intelligence and Data Science": {
      src: "images/web/programmes/mtech-wp-ai-ds.webp",
      alt: "Indian working professionals presenting an AI case study in an evening class",
    },
    "M.Tech. (WP) Computer Science and Engineering": {
      src: "images/web/programmes/mtech-wp-cse.webp",
      alt: "Indian working professionals collaborating over laptops in a weekend M.Tech. class",
    },
    "MCA Cloud Computing and DevOps": {
      src: "images/web/programmes/mca-cloud.webp",
      alt: "Indian MCA students configuring servers in the cloud computing lab",
    },
    "MCA Cyber Security, Ethical Hacking & Digital Forensics": {
      src: "images/web/programmes/mca-cyber.webp",
      alt: "Indian MCA students investigating a cyber attack in the forensics lab",
    },
    "MCA Artificial Intelligence, Machine Learning and Data Science": {
      src: "images/web/programmes/mca-ai.webp",
      alt: "Indian MCA students reviewing model output on a laptop",
    },
    "MBA Professional – Business Analytics": {
      src: "images/web/programmes/mba-analytics.webp",
      alt: "Indian MBA students reviewing a business analytics dashboard",
    },
    "MBA Professional – Artificial Intelligence": {
      src: "images/web/programmes/mba-ai.webp",
      alt: "Indian MBA students mapping an AI strategy at a whiteboard",
    },
    "MBA Professional – Finance": {
      src: "images/web/programmes/mba-finance.webp",
      alt: "Indian MBA students analysing stock charts in a trading-room classroom",
    },
    "MBA Professional – Fintech": {
      src: "images/web/programmes/mba-fintech.webp",
      alt: "Indian MBA students testing a mobile payments prototype",
    },
    "MBA Professional – Marketing": {
      src: "images/web/programmes/mba-marketing.webp",
      alt: "Indian MBA students reviewing a brand campaign on a pin board",
    },
    "MBA Professional – Logistics & Supply Chain Management": {
      src: "images/web/programmes/mba-logistics.webp",
      alt: "Indian MBA students checking inventory in a distribution centre",
    },
    "MBA Professional – Human Resources (HR)": {
      src: "images/web/programmes/mba-hr.webp",
      alt: "Indian MBA students running a mock interview",
    },
    "MBA Professional – Innovation & Entrepreneurship": {
      src: "images/web/programmes/mba-entrepreneurship.webp",
      alt: "Indian MBA students pitching a startup idea in an incubator space",
    },
    "M.Sc. Cloud Computing and DevOps": {
      src: "images/web/programmes/msc-cloud.webp",
      alt: "Indian M.Sc. students checking a server console in the data centre",
    },
    "M.Sc. Cyber Security, Ethical Hacking & Digital Forensics": {
      src: "images/web/programmes/msc-cyber.webp",
      alt: "Indian M.Sc. students examining evidence in a digital forensics lab",
    },
    "M.Sc. Artificial Intelligence, Machine Learning and Data Science": {
      src: "images/web/programmes/msc-ai.webp",
      alt: "Indian M.Sc. students reviewing a neural-network visualisation",
    },
    "M.Sc. Psychology (Clinical)": {
      src: "images/web/programmes/msc-psych-clinical.webp",
      alt: "Indian clinical psychology trainees in a hospital consultation room",
    },
    "M.Sc. Psychology (Neuro)": {
      src: "images/web/programmes/msc-psych-neuro.webp",
      alt: "Indian neuropsychology students recording an EEG in the lab",
    },
    "M.Sc. Psychology (Counselling)": {
      src: "images/web/programmes/msc-psych-counselling.webp",
      alt: "Indian counselling psychology students in a session",
    },
  };

  const catalogue = {
    ug: [
      {
        code: "B.Tech.",
        school: "School of Engineering and Technology",
        title: "Bachelor of Technology",
        tagline: "Build your future in engineering and emerging technologies.",
        meta: "Undergraduate • 9 Programme Options",
        interests: [
          {
            title: "Computer Science & Emerging Technologies",
            accent: "#2563eb",
            items: [
              "B.Tech. Computer Science and Engineering",
              "B.Tech. CSE (Artificial Intelligence & Machine Learning)",
              "B.Tech. CSE (IoT, Cyber Security & Blockchain Technology) with AI",
              "B.Tech. CSE (Artificial Intelligence)",
            ],
          },
          {
            title: "Artificial Intelligence & Robotics",
            accent: "#9333ea",
            items: [
              "B.Tech. (Artificial Intelligence & Machine Learning)",
              "B.Tech. (Artificial Intelligence & Data Science)",
              "B.Tech. Robotics & Artificial Intelligence",
            ],
          },
          {
            title: "Electronics & Semiconductors",
            accent: "#f39625",
            items: ["B.Tech. ECE with VLSI Design & Semiconductor Technology"],
          },
          {
            title: "Electric Vehicles & Future Mobility",
            accent: "#0d9488",
            items: ["B.Tech. EEE (EV Technology) with Mahindra Electric"],
          },
        ],
      },
      {
        code: "BCA",
        school: "School of Computer Science and Applications",
        title: "Bachelor of Computer Applications",
        tagline: "Master software development, cybersecurity, and applied AI.",
        meta: "Undergraduate • 2 Programme Options",
        interests: [
          {
            title: "Cyber Security & Digital Forensics",
            accent: "#2563eb",
            items: ["BCA Cyber Security, Ethical Hacking & Digital Forensics"],
          },
          {
            title: "Artificial Intelligence & Data Science",
            accent: "#9333ea",
            items: ["BCA AI, ML & DS"],
          },
        ],
      },
      {
        code: "BBA",
        school: "School of Management and Commerce",
        title: "Bachelor of Business Administration",
        tagline: "Develop business leadership for aviation, logistics, and digital commerce.",
        meta: "Undergraduate • 2 Programme Options",
        interests: [
          {
            title: "Aviation, Logistics & Supply Chain",
            accent: "#f39625",
            items: ["BBA Aviation, Logistics and Supply Chain Management"],
          },
          {
            title: "AI, Digital Marketing & Analytics",
            accent: "#2563eb",
            items: ["BBA Artificial Intelligence, Digital Marketing and Business Analytics"],
          },
        ],
      },
      {
        code: "B.Com.",
        school: "School of Management and Commerce",
        title: "Bachelor of Commerce",
        tagline: "Global accounting and corporate finance integrated with ACCA.",
        meta: "Undergraduate • 1 Programme Option",
        interests: [
          {
            title: "International Accounting & Finance",
            accent: "#0d9488",
            items: ["B.Com. International Accounting and Finance Integrated with ACCA"],
          },
        ],
      },
      {
        code: "B.Sc.",
        school: "School of Allied Health Sciences",
        title: "Bachelor of Science",
        tagline: "Evidence-based clinical psychology training and research.",
        meta: "Undergraduate • 1 Programme Option",
        interests: [
          {
            title: "Clinical Psychology",
            accent: "#9333ea",
            items: ["B.Sc. Psychology (Clinical)"],
          },
        ],
      },
      {
        code: "BOT",
        school: "School of Allied Health Sciences",
        title: "Bachelor of Occupational Therapy",
        tagline: "Prepare for clinical rehabilitation and allied healthcare practice.",
        meta: "Undergraduate • 1 Programme Option",
        interests: [
          {
            title: "Occupational Therapy",
            accent: "#0d9488",
            items: ["BOT – Bachelor of Occupational Therapy"],
          },
        ],
      },
    ],
    pg: [
      {
        code: "M.Tech.",
        school: "School of Engineering and Technology",
        title: "Master of Technology",
        tagline: "Specialise in advanced computing, AI, cybersecurity, electronics, and working professionals tracks.",
        meta: "Postgraduate • 6 Programme Options",
        interests: [
          {
            title: "Computer Science & Cyber Security",
            accent: "#2563eb",
            items: [
              "M.Tech. Computer Science and Engineering",
              "M.Tech. CSE (Cyber Security)",
            ],
          },
          {
            title: "AI, Data Science & Communication",
            accent: "#9333ea",
            items: [
              "M.Tech. Artificial Intelligence and Data Science",
              "M.Tech. Electronics and Communication Engineering",
            ],
          },
          {
            title: "M.Tech. for Working Professionals",
            accent: "#f39625",
            items: [
              "M.Tech. (WP) Artificial Intelligence and Data Science",
              "M.Tech. (WP) Computer Science and Engineering",
            ],
          },
        ],
      },
      {
        code: "MCA",
        school: "School of Computer Science and Applications",
        title: "Master of Computer Applications",
        tagline: "Lead cloud architecture, DevOps, cybersecurity, and AI engineering teams.",
        meta: "Postgraduate • 3 Programme Options",
        interests: [
          {
            title: "Cloud, DevOps & Cyber Security",
            accent: "#2563eb",
            items: [
              "MCA Cloud Computing and DevOps",
              "MCA Cyber Security, Ethical Hacking & Digital Forensics",
            ],
          },
          {
            title: "Artificial Intelligence & Data Science",
            accent: "#9333ea",
            items: ["MCA Artificial Intelligence, Machine Learning and Data Science"],
          },
        ],
      },
      {
        code: "MBA",
        school: "School of Management and Commerce",
        title: "MBA Professional",
        tagline: "Choose any two specialisations during the 3rd & 4th Semester.",
        meta: "Postgraduate • 8 Specialisation Tracks",
        interests: [
          {
            title: "Analytics, AI, Finance & Fintech",
            accent: "#f39625",
            items: [
              "MBA Professional – Business Analytics",
              "MBA Professional – Artificial Intelligence",
              "MBA Professional – Finance",
              "MBA Professional – Fintech",
            ],
          },
          {
            title: "Marketing, Operations, HR & Entrepreneurship",
            accent: "#0d9488",
            items: [
              "MBA Professional – Marketing",
              "MBA Professional – Logistics & Supply Chain Management",
              "MBA Professional – Human Resources (HR)",
              "MBA Professional – Innovation & Entrepreneurship",
            ],
          },
        ],
      },
      {
        code: "M.Sc.",
        school: "Computer Science & Allied Health Sciences",
        title: "Master of Science",
        tagline: "Advanced postgraduate pathways across computing and clinical psychology.",
        meta: "Postgraduate • 6 Programme Options",
        interests: [
          {
            title: "Cloud, Cyber Security & AI",
            accent: "#2563eb",
            items: [
              "M.Sc. Cloud Computing and DevOps",
              "M.Sc. Cyber Security, Ethical Hacking & Digital Forensics",
              "M.Sc. Artificial Intelligence, Machine Learning and Data Science",
            ],
          },
          {
            title: "Psychology Specialisations",
            accent: "#9333ea",
            items: [
              "M.Sc. Psychology (Clinical)",
              "M.Sc. Psychology (Neuro)",
              "M.Sc. Psychology (Counselling)",
            ],
          },
        ],
      },
    ],
  };

  let currentLevel = "ug";
  let currentDegreeIdx = 0;
  let currentProgIdx = 0;

  function updateApplyHref(name) {
    const href = buildWhatsAppProgrammeHref(name);
    if (applyBtnEl) {
      applyBtnEl.setAttribute("data-select-programme", name);
      applyBtnEl.href = href;
    }
    if (mobileApplyBtnEl) {
      mobileApplyBtnEl.setAttribute("data-select-programme", name);
      mobileApplyBtnEl.href = href;
    }
  }

  // Warm the cache for the current degree's artwork so hover/click swaps are instant.
  const preloadedProgrammeImages = new Set();
  function preloadProgrammeImages(progNames) {
    progNames.forEach((name) => {
      const src = programmeImages[name]?.src;
      if (!src || preloadedProgrammeImages.has(src)) return;
      preloadedProgrammeImages.add(src);
      const img = new Image();
      img.decoding = "async";
      img.src = src;
    });
  }

  function updateSpotlightPreview(deg, progName, idx) {
    const programmeImage = programmeImages[progName];
    if (spotlightImgEl) {
      spotlightImgEl.src = programmeImage?.src || spotlightImages[idx % spotlightImages.length];
      spotlightImgEl.alt = programmeImage?.alt || progName;
    }
    if (spotlightEyebrowEl) spotlightEyebrowEl.textContent = deg.title;
    if (spotlightTitleEl) spotlightTitleEl.textContent = progName;
    if (spotlightDescEl) spotlightDescEl.textContent = deg.tagline;
    updateApplyHref(progName);
  }

  function renderDegreeDetail() {
    const deg = catalogue[currentLevel][currentDegreeIdx];
    if (!deg) return;

    if (schoolEl) schoolEl.textContent = deg.school;
    if (titleEl) titleEl.textContent = deg.title;
    if (taglineEl) taglineEl.textContent = deg.tagline;
    if (metaEl) metaEl.textContent = deg.meta;

    const flatProgs = deg.interests.flatMap((group) => group.items);
    if (currentProgIdx >= flatProgs.length) currentProgIdx = 0;

    if (interestGridEl) {
      interestGridEl.innerHTML = "";
      flatProgs.forEach((progName, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "spotlight-item-btn";
        btn.setAttribute("role", "option");
        btn.setAttribute("aria-selected", String(idx === currentProgIdx));
        const labelSpan = document.createElement("span");
        labelSpan.textContent = progName;
        const chevron = document.createElement("i");
        chevron.className = "fa-solid fa-chevron-right";
        chevron.setAttribute("aria-hidden", "true");
        btn.replaceChildren(labelSpan, chevron);

        const activate = () => {
          currentProgIdx = idx;
          Array.from(interestGridEl.children).forEach((el, i) => {
            el.setAttribute("aria-selected", String(i === idx));
          });
          updateSpotlightPreview(deg, progName, idx);
        };

        btn.addEventListener("click", () => {
          activate();
        });
        btn.addEventListener("mouseenter", activate);
        interestGridEl.appendChild(btn);
      });
    }

    if (flatProgs[currentProgIdx]) {
      updateSpotlightPreview(deg, flatProgs[currentProgIdx], currentProgIdx);
    }

    if ("requestIdleCallback" in window) {
      requestIdleCallback(() => preloadProgrammeImages(flatProgs), { timeout: 2000 });
    } else {
      window.setTimeout(() => preloadProgrammeImages(flatProgs), 800);
    }
  }

  function renderDegreeSidebar() {
    if (!degreeListEl) return;
    const degrees = catalogue[currentLevel];
    degreeListEl.innerHTML = "";

    degrees.forEach((deg, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "degree-btn";
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", String(idx === currentDegreeIdx));
      const codeSpan = document.createElement("span");
      codeSpan.textContent = deg.code;
      const chevron = document.createElement("i");
      chevron.className = "fa-solid fa-chevron-right";
      chevron.setAttribute("aria-hidden", "true");
      chevron.style.fontSize = "11px";
      btn.replaceChildren(codeSpan, chevron);
      btn.addEventListener("click", () => {
        currentDegreeIdx = idx;
        currentProgIdx = 0;
        renderDegreeSidebar();
        renderDegreeDetail();
      });
      degreeListEl.appendChild(btn);
    });
  }

  function setLevel(levelKey) {
    currentLevel = levelKey;
    currentDegreeIdx = 0;
    currentProgIdx = 0;
    levelTabs.forEach((tab) => {
      const isSelected = tab.getAttribute("data-level") === levelKey;
      tab.setAttribute("aria-selected", String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
    });
    renderDegreeSidebar();
    renderDegreeDetail();
  }

  levelTabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => {
      setLevel(tab.getAttribute("data-level"));
    });
    tab.addEventListener("keydown", (e) => {
      let nextIdx = null;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % levelTabs.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + levelTabs.length) % levelTabs.length;
      if (nextIdx !== null) {
        e.preventDefault();
        setLevel(levelTabs[nextIdx].getAttribute("data-level"));
        levelTabs[nextIdx].focus();
      }
    });
  });

  setLevel("ug");
}

// 3. Native Video / Media Preview Dialog (lazy-loads MP4 only on click)
const mediaDialog = document.getElementById("media-dialog");
const mediaDialogTitle = document.getElementById("media-dialog-title");
const mediaDialogImg = document.getElementById("media-dialog-img");
const mediaDialogOverlay = document.getElementById("media-dialog-overlay");
const mediaDialogVideo = document.getElementById("media-dialog-video");
const mediaDialogDesc = document.getElementById("media-dialog-desc");

function stopDialogVideo() {
  if (!mediaDialogVideo) return;
  mediaDialogVideo.pause();
  mediaDialogVideo.removeAttribute("src");
  mediaDialogVideo.removeAttribute("poster");
  mediaDialogVideo.load();
  mediaDialogVideo.hidden = true;
  if (mediaDialogImg) mediaDialogImg.hidden = false;
  if (mediaDialogOverlay) mediaDialogOverlay.hidden = false;
}

if (mediaDialog) {
  mediaDialog.addEventListener("close", stopDialogVideo);
}

let activeInlineCard = null;

function stopInlineCardVideo() {
  if (!activeInlineCard) return;
  const { video, btn } = activeInlineCard;
  video.pause();
  video.removeAttribute("src");
  video.removeAttribute("poster");
  video.load();
  video.remove();
  btn.hidden = false;
  activeInlineCard = null;
}

document.querySelectorAll("[data-video-title]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const title = btn.getAttribute("data-video-title") || "Session Preview";
    const desc = btn.getAttribute("data-video-desc") || "";
    const videoSrc = btn.getAttribute("data-video-src");
    const poster =
      btn.getAttribute("data-video-poster") ||
      btn.getAttribute("data-video-img") ||
      "images/web/campus/AB_01421.webp";

    // Play inline on the card when triggered from a carousel card thumbnail
    if (videoSrc && btn.classList.contains("video-thumb-btn")) {
      stopInlineCardVideo();
      const video = document.createElement("video");
      video.className = "card-inline-video";
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.poster = poster;
      video.src = encodeURI(videoSrc);
      video.setAttribute("aria-label", title);

      btn.hidden = true;
      btn.parentElement?.insertBefore(video, btn);
      activeInlineCard = { video, btn };
      video.focus();
      video.play().catch(() => {});
      return;
    }

    if (!mediaDialog) return;
    if (mediaDialogTitle) mediaDialogTitle.textContent = title;
    if (mediaDialogDesc) mediaDialogDesc.textContent = desc;

    if (videoSrc && mediaDialogVideo) {
      if (mediaDialogImg) mediaDialogImg.hidden = true;
      if (mediaDialogOverlay) mediaDialogOverlay.hidden = true;
      mediaDialogVideo.hidden = false;
      mediaDialogVideo.poster = poster;
      mediaDialogVideo.src = encodeURI(videoSrc);
      mediaDialogVideo.play().catch(() => {});
    } else {
      stopDialogVideo();
      if (mediaDialogImg) {
        mediaDialogImg.src = poster;
        mediaDialogImg.alt = title;
      }
    }
    mediaDialog.showModal();
  });
});

// 4. Industry Expert Sessions Carousel (Scroll Snap + Looping + A11y Status)
function initCarousel(carouselEl) {
  const track = carouselEl.querySelector(".carousel-track");
  const prevBtn = carouselEl.querySelector('[data-direction="previous"]');
  const nextBtn = carouselEl.querySelector('[data-direction="next"]');
  const markersNav = carouselEl.querySelector(".carousel-markers");
  const statusEl = carouselEl.querySelector('[role="status"]');
  if (!track || !markersNav) return;

  const slides = Array.from(track.children);
  const total = slides.length;
  if (total === 0) return;

  const isMultiCard = track.classList.contains("carousel-track--multi");

  if (!isMultiCard && !CSS.supports("order: sibling-count()")) {
    track.style.setProperty("--children-count", String(total));
  }

  // Build marker buttons
  const markers = slides.map((slide, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-label", slide.getAttribute("data-marker-name") || `Go to slide ${idx + 1}`);
    btn.addEventListener("click", () => goToSlideByDomIndex(idx));
    markersNav.appendChild(btn);
    return btn;
  });

  let settledDomIndex = 0;
  let pendingDomIndex = null;
  let pendingScrollTargetPos = null;
  let hasUserInteracted = false;
  let rafId = null;
  let replayDirection = null;

  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function getVisualSlides() {
    if (isMultiCard) return slides;
    return [...slides].sort((a, b) => {
      const orderA = parseInt(getComputedStyle(a).order || "0", 10);
      const orderB = parseInt(getComputedStyle(b).order || "0", 10);
      if (orderA !== orderB) return orderA - orderB;
      return slides.indexOf(a) - slides.indexOf(b);
    });
  }

  function getNearestDomIndex() {
    if (isMultiCard) {
      let bestIdx = 0;
      let bestDist = Infinity;
      slides.forEach((slide, idx) => {
        const dist = Math.abs(slide.offsetLeft - track.scrollLeft);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      return bestIdx;
    }
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Infinity;
    slides.forEach((slide, idx) => {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const dist = Math.abs(slideCenter - trackCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    return bestIdx;
  }

  function updateActiveMarker(domIndex) {
    markers.forEach((btn, idx) => {
      if (idx === domIndex) {
        btn.setAttribute("aria-current", "true");
      } else {
        btn.removeAttribute("aria-current");
      }
    });
  }

  function scrollToSlideElement(slideEl, instant = false) {
    const targetLeft = isMultiCard
      ? slideEl.offsetLeft
      : slideEl.offsetLeft - (track.clientWidth - slideEl.offsetWidth) / 2;
    const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
    const clamped = Math.max(0, Math.min(targetLeft, maxScrollLeft));
    pendingScrollTargetPos = clamped;
    track.scrollTo({
      left: clamped,
      behavior: instant || prefersReducedMotion() ? "auto" : "smooth",
    });
  }

  function parkAndCompensate(currentDomIdx, { useOverflowLock = true, setCurrent = true } = {}) {
    const currentSlide = slides[currentDomIdx];
    const beforeOffset = currentSlide.offsetLeft;

    const prevSnap = track.style.scrollSnapType;
    const prevBehavior = track.style.scrollBehavior;
    track.style.scrollSnapType = "none";
    track.style.scrollBehavior = "auto";
    if (useOverflowLock) {
      track.style.overflowX = "hidden";
    }

    if (setCurrent) {
      track.style.setProperty("--current", String(currentDomIdx));
    } else {
      track.style.setProperty("--current", "initial");
    }

    const afterOffset = currentSlide.offsetLeft;
    const delta = afterOffset - beforeOffset;
    if (delta !== 0) {
      track.scrollLeft += delta;
    }

    track.style.scrollSnapType = prevSnap;
    track.style.scrollBehavior = prevBehavior;

    if (useOverflowLock) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          track.style.overflowX = "";
        });
      });
    }
  }

  function stepDirection(dir) {
    hasUserInteracted = true;
    const baseDomIdx = pendingDomIndex !== null ? pendingDomIndex : getNearestDomIndex();
    if (isMultiCard) {
      const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
      let limitIdx = total - 1;
      for (let i = 0; i < total; i++) {
        if (slides[i].offsetLeft >= maxScrollLeft - 4) {
          limitIdx = i;
          break;
        }
      }
      let targetIdx = dir === "next" ? baseDomIdx + 1 : baseDomIdx - 1;
      if (targetIdx > limitIdx) targetIdx = 0;
      if (targetIdx < 0) targetIdx = limitIdx;
      pendingDomIndex = targetIdx;
      updateActiveMarker(targetIdx);
      scrollToSlideElement(slides[targetIdx]);
      return;
    }
    const visual = getVisualSlides();
    const visualPos = visual.indexOf(slides[baseDomIdx]);
    const nextVisualPos = dir === "next" ? visualPos + 1 : visualPos - 1;

    if (nextVisualPos < 0 || nextVisualPos >= visual.length) {
      replayDirection = dir;
      return;
    }

    const targetSlide = visual[nextVisualPos];
    const targetDomIdx = slides.indexOf(targetSlide);
    pendingDomIndex = targetDomIdx;
    updateActiveMarker(targetDomIdx);
    scrollToSlideElement(targetSlide);
  }

  function goToSlideByDomIndex(targetDomIdx) {
    hasUserInteracted = true;
    const currentDomIdx = getNearestDomIndex();
    if (targetDomIdx === currentDomIdx) return;

    // Reset parking to DOM order for direct marker trips
    if (!isMultiCard && total >= 3) {
      parkAndCompensate(currentDomIdx, { useOverflowLock: false, setCurrent: false });
    }
    pendingDomIndex = targetDomIdx;
    updateActiveMarker(targetDomIdx);
    scrollToSlideElement(slides[targetDomIdx]);
  }

  function handleScrollSettled() {
    const nearest = getNearestDomIndex();
    pendingDomIndex = null;
    pendingScrollTargetPos = null;

    if (!isMultiCard && total >= 3) {
      parkAndCompensate(nearest, { useOverflowLock: !replayDirection, setCurrent: true });
    }

    updateActiveMarker(nearest);

    if (hasUserInteracted && nearest !== settledDomIndex && statusEl) {
      statusEl.textContent = `Slide ${nearest + 1} of ${total}`;
    }
    settledDomIndex = nearest;

    if (replayDirection) {
      const dir = replayDirection;
      replayDirection = null;
      stepDirection(dir);
    }
  }

  prevBtn?.addEventListener("click", () => stepDirection("previous"));
  nextBtn?.addEventListener("click", () => stepDirection("next"));

  track.addEventListener("scroll", () => {
    if (pendingDomIndex !== null) return;
    if (rafId !== null) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      updateActiveMarker(getNearestDomIndex());
    });
  }, { passive: true });

  if ("onscrollend" in window) {
    track.addEventListener("scrollend", handleScrollSettled);
  } else {
    let settleTimer = null;
    track.addEventListener("scroll", () => {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(handleScrollSettled, 140);
    }, { passive: true });
  }

  // Initial silent setup
  if (!isMultiCard && total >= 3) {
    track.style.setProperty("--current", "0");
  }
  updateActiveMarker(0);

  // Optional auto-slide support (pauses off-screen and in background tabs)
  const autoMs = parseInt(carouselEl.getAttribute("data-auto-slide") || "0", 10);
  if (autoMs > 0) {
    let autoSlideTimer = null;
    let isCarouselVisible = !("IntersectionObserver" in window);
    const startAuto = () => {
      if (autoSlideTimer !== null) clearInterval(autoSlideTimer);
      if (prefersReducedMotion() || !isCarouselVisible || document.hidden) return;
      autoSlideTimer = setInterval(() => {
        if (mediaDialog?.open || applyDialog?.open || document.hidden) return;
        const playingInline = carouselEl.querySelector(".card-inline-video");
        if (playingInline && !playingInline.paused) return;
        stepDirection("next");
      }, autoMs);
    };
    const stopAuto = () => {
      if (autoSlideTimer !== null) {
        clearInterval(autoSlideTimer);
        autoSlideTimer = null;
      }
    };
    if ("IntersectionObserver" in window) {
      const visibilityObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isCarouselVisible = entry.isIntersecting;
            if (isCarouselVisible) startAuto();
            else stopAuto();
          });
        },
        { threshold: 0.1 }
      );
      visibilityObs.observe(carouselEl);
    }
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopAuto();
      else startAuto();
    });
    carouselEl.addEventListener("mouseenter", stopAuto);
    carouselEl.addEventListener("mouseleave", startAuto);
    carouselEl.addEventListener("focusin", stopAuto);
    carouselEl.addEventListener("focusout", startAuto);
    startAuto();
  }
}

document.querySelectorAll(".carousel").forEach(initCarousel);

// 5. Campus Life Slideshow (single large slide, autoplay + dots + swipe)
const campusSlideshow = document.getElementById("campus-slideshow");

if (campusSlideshow) {
  const track = document.getElementById("campus-slideshow-track");
  const slides = Array.from(track.children);
  const dotsWrap = document.getElementById("campus-slide-dots");
  const viewport = campusSlideshow.querySelector(".campus-slideshow-viewport");
  const prevBtn = campusSlideshow.querySelector('[data-slide-direction="previous"]');
  const nextBtn = campusSlideshow.querySelector('[data-slide-direction="next"]');
  const statusEl = campusSlideshow.querySelector(".campus-slideshow-status");
  const currentEl = document.getElementById("campus-slide-current");
  const totalEl = document.getElementById("campus-slide-total");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const AUTOPLAY_DELAY = 5000;

  let index = 0;
  let autoTimer = null;
  let isSlideshowVisible = !("IntersectionObserver" in window);
  let pointerStartX = null;
  let pointerStartY = null;

  if (totalEl) totalEl.textContent = String(slides.length);

  const dots = slides.map((slide, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute(
      "aria-label",
      `Show photo ${idx + 1}: ${slide.getAttribute("data-video-title") || ""}`
    );
    dot.addEventListener("click", () => goToSlide(idx));
    dotsWrap.appendChild(dot);
    return dot;
  });

  slides.forEach((slide, idx) => {
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", `${idx + 1} of ${slides.length}`);
  });

  function goToSlide(nextIndex, announce = true) {
    index = (nextIndex + slides.length) % slides.length;
    track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;

    slides.forEach((slide, idx) => {
      const active = idx === index;
      slide.classList.toggle("is-active", active);
      slide.tabIndex = active ? 0 : -1;
      slide.setAttribute("aria-hidden", active ? "false" : "true");
    });

    dots.forEach((dot, idx) => {
      const active = idx === index;
      dot.classList.toggle("is-active", active);
      if (active) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });

    if (currentEl) currentEl.textContent = String(index + 1);
    if (announce && statusEl) {
      const label = slides[index].getAttribute("data-video-title") || "";
      statusEl.textContent = `${index + 1} of ${slides.length}: ${label}`;
    }
  }

  function nextSlide() {
    goToSlide(index + 1);
  }

  function prevSlide() {
    goToSlide(index - 1);
  }

  function stopAuto() {
    if (autoTimer !== null) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function startAuto() {
    stopAuto();
    if (reduceMotion.matches || slides.length < 2 || !isSlideshowVisible || document.hidden) return;
    autoTimer = setInterval(() => {
      if (mediaDialog?.open || applyDialog?.open || document.hidden) return;
      nextSlide();
    }, AUTOPLAY_DELAY);
  }

  if ("IntersectionObserver" in window) {
    const slideshowObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isSlideshowVisible = entry.isIntersecting;
          if (isSlideshowVisible) startAuto();
          else stopAuto();
        });
      },
      { threshold: 0.1 }
    );
    slideshowObs.observe(campusSlideshow);
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAuto();
    else startAuto();
  });

  prevBtn?.addEventListener("click", () => {
    prevSlide();
    startAuto();
  });
  nextBtn?.addEventListener("click", () => {
    nextSlide();
    startAuto();
  });

  campusSlideshow.addEventListener("pointerenter", stopAuto);
  campusSlideshow.addEventListener("pointerleave", startAuto);
  campusSlideshow.addEventListener("focusin", stopAuto);
  campusSlideshow.addEventListener("focusout", startAuto);

  campusSlideshow.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextSlide();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      prevSlide();
    }
  });

  viewport.addEventListener("pointerdown", (event) => {
    pointerStartX = event.clientX;
    pointerStartY = event.clientY;
  });

  viewport.addEventListener("pointerup", (event) => {
    if (pointerStartX === null) return;
    const deltaX = event.clientX - pointerStartX;
    const deltaY = event.clientY - pointerStartY;
    pointerStartX = null;
    pointerStartY = null;

    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY)) return;
    if (deltaX < 0) nextSlide();
    else prevSlide();
    startAuto();
  });

  goToSlide(0, false);
  startAuto();
}

// 6. Interactive Admission Journey Process
const processWrap = document.getElementById("admission-process");
if (processWrap) {
  const stepBtns = Array.from(processWrap.querySelectorAll(".process-step-btn"));
  const badgeEl = document.getElementById("process-detail-badge");
  const titleEl = document.getElementById("process-detail-title");
  const descEl = document.getElementById("process-detail-desc");
  const nextStepBtn = document.getElementById("process-next-btn");
  const ctaLink = document.getElementById("process-cta-link");

  const stepsData = [
    {
      badge: "Step 01 of 04",
      title: "Choose Your Right-Fit UG or PG Specialisation",
      desc: "Shortlist from Engineering, Computer Science, Management, or Allied Health programmes with 1-on-1 counsellor guidance.",
      ctaLabel: "Browse Programmes",
      ctaHref: "#programmes",
    },
    {
      badge: "Step 02 of 04",
      title: "Submit Your Online Application",
      desc: "Fill out the digital application form, upload academic transcripts, and receive guided support at every step.",
      ctaLabel: "WhatsApp Admissions",
      ctaHref: "https://wa.me/918067178000",
    },
    {
      badge: "Step 03 of 04",
      title: "Entrance Test (Where Applicable)",
      desc: "Complete the entrance test, where applicable, as part of the selection process for your chosen programme.",
      ctaLabel: "Speak to a Counsellor",
      ctaHref: "tel:+918067178000",
    },
    {
      badge: "Step 04 of 04",
      title: "Confirm Your Seat for 2027–28",
      desc: "Receive your official offer letter, complete admission fee formalities, and get ready for orientation at Sattva Global City Campus.",
      ctaLabel: "Call Admissions",
      ctaHref: "tel:+918067178000",
    },
  ];

  let activeStep = 0;

  function setProcessStep(idx) {
    activeStep = Math.max(0, Math.min(idx, stepsData.length - 1));
    const progress = (activeStep / (stepsData.length - 1)) * 100;
    processWrap.style.setProperty("--process-progress", `${progress}%`);

    stepBtns.forEach((btn, i) => {
      btn.classList.toggle("is-active", i === activeStep);
      btn.classList.toggle("is-completed", i < activeStep);
      btn.setAttribute("aria-pressed", String(i === activeStep));
    });

    const data = stepsData[activeStep];
    if (badgeEl) badgeEl.textContent = data.badge;
    if (titleEl) titleEl.textContent = data.title;
    if (descEl) descEl.textContent = data.desc;
    if (ctaLink) {
      ctaLink.href = data.ctaHref;
      ctaLink.innerHTML = `${data.ctaLabel} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>`;
    }
    if (nextStepBtn) {
      nextStepBtn.innerHTML =
        activeStep === stepsData.length - 1
          ? `Restart <i class="fa-solid fa-rotate-left" aria-hidden="true"></i>`
          : `Next Step <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>`;
    }
  }

  stepBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => setProcessStep(idx));
  });

  nextStepBtn?.addEventListener("click", () => {
    setProcessStep((activeStep + 1) % stepsData.length);
  });

  setProcessStep(0);
}

// 7. Back to Top Button (visible only when scrolled to the bottom of the page)
const backToTopBtn = document.getElementById("back-to-top");
if (backToTopBtn) {
  const siteFooter = document.querySelector(".site-footer");

  const setBackToTopVisible = (visible) => {
    if (!visible && document.activeElement === backToTopBtn) {
      backToTopBtn.blur();
    }
    backToTopBtn.hidden = !visible;
  };

  if (siteFooter && "IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setBackToTopVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.1 }
    );
    footerObserver.observe(siteFooter);
  } else {
    const toggleBackToTop = () => {
      const atBottom =
        window.scrollY > 100 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120;
      setBackToTopVisible(atBottom);
    };
    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    toggleBackToTop();
  }

  backToTopBtn.addEventListener("click", () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });
}

// 8. Show Sticky Footer Bar only when reaching Campus Life (#campus) or below (zero scroll layout reads)
const stickyBar = document.querySelector(".sticky-bar");
const stickyLowerTargets = document.querySelectorAll("#campus, #discover-campus, #faqs, .site-footer");
if (stickyBar && stickyLowerTargets.length) {
  if ("IntersectionObserver" in window) {
    const visibleLower = new Set();
    const stickyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleLower.add(entry.target);
          else visibleLower.delete(entry.target);
        });
        stickyBar.classList.toggle("is-visible", visibleLower.size > 0);
      },
      { rootMargin: "0px 0px -20% 0px", threshold: 0 }
    );
    stickyLowerTargets.forEach((el) => stickyObserver.observe(el));
  } else {
    const campusSection = document.getElementById("campus");
    const toggleStickyBar = () => {
      if (!campusSection) return;
      const reached = campusSection.getBoundingClientRect().top <= window.innerHeight * 0.8;
      stickyBar.classList.toggle("is-visible", reached);
    };
    window.addEventListener("scroll", toggleStickyBar, { passive: true });
    toggleStickyBar();
  }
}

// 9. Discover Campus Banner Slideshow (pauses off-screen and in background tabs)
const campusBannerMedia = document.querySelector(".campus-banner-media");
const campusBannerImgs = Array.from(document.querySelectorAll(".campus-banner-media img"));
if (campusBannerImgs.length > 1) {
  let bannerIdx = 0;
  let bannerTimer = null;
  let isBannerVisible = !("IntersectionObserver" in window);
  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const stopBannerAuto = () => {
    if (bannerTimer !== null) {
      clearInterval(bannerTimer);
      bannerTimer = null;
    }
  };

  const startBannerAuto = () => {
    stopBannerAuto();
    if (reduceMotionQuery.matches || !isBannerVisible || document.hidden) return;
    bannerTimer = setInterval(() => {
      campusBannerImgs[bannerIdx].classList.remove("is-active");
      bannerIdx = (bannerIdx + 1) % campusBannerImgs.length;
      campusBannerImgs[bannerIdx].classList.add("is-active");
    }, 4000);
  };

  if (campusBannerMedia && "IntersectionObserver" in window) {
    const bannerObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isBannerVisible = entry.isIntersecting;
          if (isBannerVisible) startBannerAuto();
          else stopBannerAuto();
        });
      },
      { threshold: 0.1 }
    );
    bannerObs.observe(campusBannerMedia);
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopBannerAuto();
    else startBannerAuto();
  });
  startBannerAuto();
}
})();

// Exercise Library Dataset
const exercises = [
  {
    id: 1,
    title: "목 당기기 및 승모근 이완 스트레칭",
    category: "neck_shoulder",
    categoryLabel: "목 & 어깨",
    sets: "3세트 / 좌우 각 15초 유지",
    caution: "목을 갑자기 강하게 누르면 경추에 무리가 가므로 점진적으로 늘려주세요.",
    desc: "오랜 시간 컴퓨터 사용이나 스마트폰 사용으로 거북목 현상이나 승모근이 딱딱하게 뭉친 분들에게 좋은 스트레칭입니다. 경추 정렬을 개선하고 두통 예방에 효과적입니다.",
    svg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <!-- Head tilting side -->
            <circle cx="50" cy="22" r="7" />
            <path d="M50 29 C45 35 45 42 45 60" />
            <path d="M50 29 C55 33 60 40 60 60" />
            <!-- Neck stretch direction arrows -->
            <path d="M38 18 C33 22 33 26 38 30" stroke="#10b981" stroke-width="1.5" />
            <path d="M34 24 L38 27 L34 30" stroke="#10b981" stroke-width="1.5" fill="none" />
            <!-- Shoulder line -->
            <path d="M30 45 C35 42 45 40 50 40 C55 40 65 42 70 45" />
            <!-- Back / Trunk -->
            <path d="M45 60 L45 85 M60 60 L60 85" />
          </svg>`,
    steps: [
      "허리와 어깨를 곧게 펴고 앉거나 똑바로 섭니다.",
      "오른손을 머리 위로 넘겨 왼쪽 귀 윗부분에 손을 얹습니다.",
      "숨을 내쉬며 오른손에 지긋이 힘을 주어 고개를 오른쪽 어깨 방향으로 당깁니다.",
      "이때 왼쪽 어깨가 따라 올라가지 않도록 고정하고 바닥으로 지긋이 밀어 내립니다.",
      "목 옆선과 승모근이 이완되는 것을 느끼며 15초 유지 후 좌우 동일하게 실시합니다."
    ]
  },
  {
    id: 2,
    title: "흉추 가동성 스트레칭 (Open Book)",
    category: "neck_shoulder",
    categoryLabel: "목 & 어깨",
    sets: "3세트 / 좌우 각 10회 반복",
    caution: "회전 시 골반과 무릎은 뜨지 않도록 바닥에 확실히 밀착시켜 줍니다.",
    desc: "어깨 통증과 목 굳어짐의 근본적 원인이 될 수 있는 흉추(등뼈)의 움직임을 개선합니다. 굽은 어깨(라운드 숄더) 교정에 필수적입니다.",
    svg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <!-- Lying Spine Twist posture -->
            <path d="M25 75 L75 75" stroke-dasharray="4 4" stroke-width="1.5" />
            <circle cx="35" cy="55" r="7" />
            <path d="M35 62 C40 65 55 60 60 68" />
            <!-- Arms opening wide -->
            <path d="M35 62 L20 45" />
            <path d="M35 62 L65 40" />
            <!-- Arc representing motion -->
            <path d="M25 40 A 25 25 0 0 1 60 38" stroke="#10b981" stroke-width="1.5" stroke-dasharray="3 3" />
            <path d="M57 34 L62 38 L57 42" stroke="#10b981" stroke-width="1.5" />
          </svg>`,
    steps: [
      "옆으로 누운 자세에서 양 무릎을 포개어 골반 높이까지 구부려 올려 바닥에 고정합니다.",
      "양팔은 가슴 앞으로 쭉 뻗어 두 손바닥을 서로 포갭니다.",
      "위에 있는 팔을 머리 위로 원을 그리듯 회전시키며 몸통을 뒤로 열어줍니다.",
      "시선은 넘어가는 손끝을 바라보고, 양어깨가 모두 바닥에 닿는 느낌으로 가슴을 활짝 엽니다.",
      "등(흉추) 부위가 회전하는 자극을 충분히 느낀 뒤 천천히 시작 위치로 돌아옵니다."
    ]
  },
  {
    id: 3,
    title: "요추 유연성을 위한 고양이-낙타 동작",
    category: "back",
    categoryLabel: "허리",
    sets: "2세트 / 10회 반복",
    caution: "디스크 증상이 있거나 과도한 통증이 발생하면 허리를 젖히는 낙타 자세는 피하고 고양이 자세만 수행하세요.",
    desc: "네발기기 자세에서 척추를 분절시켜 등과 허리의 미세 근육을 이완하고 통증을 완화하는 대표적인 요추 가동성 운동입니다.",
    svg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <!-- Cat Camel arch -->
            <circle cx="25" cy="42" r="6" />
            <!-- Spine arched UP (Cat) -->
            <path d="M25 48 C40 30 60 30 75 48" stroke-width="3" />
            <!-- Limbs -->
            <path d="M30 48 L30 75 M70 48 L70 75" />
            <path d="M25 75 L75 75" stroke-width="1.5" />
            <!-- Arrow indicating up movement -->
            <path d="M50 45 L50 25 M45 30 L50 25 L55 30" stroke="#10b981" stroke-width="1.5" />
          </svg>`,
    steps: [
      "양손은 어깨너비로 어깨 바로 아래, 무릎은 골반너비로 골반 바로 아래 오도록 네발기기 자세를 취합니다.",
      "숨을 내쉬며 골반을 굴려 배꼽을 척추 쪽으로 당기고, 등을 둥글게 말아 천장 쪽으로 밀어 올립니다 (고양이 자세).",
      "이때 턱을 가슴 쪽으로 당겨 목 뒤까지 부드럽게 늘여 줍니다.",
      "숨을 들이마시며 반대로 꼬리뼈를 치켜들고 허리를 바닥 쪽으로 내리면서 턱을 들어 올려 가슴을 정면을 향하게 합니다 (낙타 자세).",
      "호흡의 흐름에 따라 척추 마디마디가 분절되어 움직이는 것에 집중합니다."
    ]
  },
  {
    id: 4,
    title: "장요근 스트레칭 (골반 및 요추 통증 예방)",
    category: "back",
    categoryLabel: "허리",
    sets: "3세트 / 좌우 각 20초 유지",
    caution: "허리를 너무 젖히면 오히려 요추에 강한 압박이 올 수 있으므로 아랫배의 긴장감을 꼭 유지해 주세요.",
    desc: "오래 앉아 있을 때 과도하게 단축되는 장요근(엉덩이허리근)을 효과적으로 스트레칭해 줍니다. 골반 전방 경사와 이로 인한 요통 완화에 매우 큰 도움이 됩니다.",
    svg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <!-- Half kneeling posture -->
            <circle cx="50" cy="20" r="7" />
            <path d="M50 27 L50 50" />
            <!-- Forward bending leg -->
            <path d="M50 50 L65 50 L65 80" />
            <!-- Backward kneeling leg -->
            <path d="M50 50 L35 65 L20 65" />
            <!-- Ground -->
            <path d="M15 80 L80 80" stroke-width="1.5" />
            <!-- Glow highlight on hip flexor area -->
            <circle cx="45" cy="55" r="4" fill="#10b981" stroke="none" />
            <path d="M48 50 L55 58" stroke="#10b981" stroke-width="1.5" />
          </svg>`,
    steps: [
      "바닥에 한쪽 무릎을 꿇고 반대쪽 발은 앞으로 내딛어 90도 각도로 세우는 반무릎 자세(런지 자세)를 취합니다.",
      "상체를 지탱하며 양손은 앞쪽에 딛고 서 있는 허벅지 위에 올려놓습니다.",
      "골반을 앞과 아래쪽으로 서서히 밀어 넣으며 꿇고 있는 다리 골반 앞부분과 허벅지 앞쪽이 늘어나는 자극에 집중합니다.",
      "이때 엉덩이에 힘을 주고 아랫배를 살짝 당겨 척추가 불필요하게 꺾이지 않도록 안정적으로 지지합니다.",
      "자극점을 느낀 채 깊게 호흡하며 20초를 유지하고 양발을 바꾸어 교대합니다."
    ]
  },
  {
    id: 5,
    title: "무릎 전방 압박 완화를 위한 대퇴사두근 스트레칭",
    category: "lower",
    categoryLabel: "무릎 & 발목",
    sets: "3세트 / 좌우 각 20초 유지",
    caution: "균형이 무너져 넘어질 수 있으니 꼭 한 손으로 벽이나 기둥을 단단히 잡고 진행하십시오.",
    desc: "허벅지 앞쪽의 단단한 대퇴사두근을 풀어주어 슬개골에 가해지는 과도한 압력을 해소하고, 러너스 니(Runner's Knee)와 같은 무릎 통증 질환을 예방합니다.",
    svg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <!-- Standing leg holding ankle -->
            <circle cx="50" cy="18" r="6" />
            <path d="M50 24 L50 50" />
            <!-- Supporting leg -->
            <path d="M50 50 L50 80" />
            <!-- Bent leg being held -->
            <path d="M50 50 C44 55 42 62 42 70 C42 65 46 62 50 62" />
            <circle cx="42" cy="70" r="3" fill="#10b981" stroke="none" />
            <!-- Hand reaching down -->
            <path d="M50 30 L42 65" />
            <path d="M40 80 L60 80" stroke-width="1.5" />
          </svg>`,
    steps: [
      "벽이나 의자 옆에 곧게 서서 한 손으로 벽을 짚어 균형을 잡습니다.",
      "반대쪽 무릎을 뒤로 접고 같은 방향 손으로 발목이나 발등을 단단하게 움켜잡습니다.",
      "발꿈치를 엉덩이 쪽으로 부드럽게 당깁니다.",
      "이때 무릎이 옆으로 과하게 벌어지지 않도록 양쪽 무릎 위치를 나란히 맞추고 골반을 앞으로 지긋이 펴줍니다.",
      "허벅지 앞면 전체가 길게 이완되는 느낌을 유지하며 20초간 호흡하고 반대쪽도 똑같이 수행합니다."
    ]
  },
  {
    id: 6,
    title: "발목 부상 예방을 위한 종아리 & 아킬레스건 이완",
    category: "lower",
    categoryLabel: "무릎 & 발목",
    sets: "3세트 / 좌우 각 15초 유지",
    caution: "뒤쪽 발가락 방향이 바깥쪽으로 돌아가지 않고 앞쪽을 정면으로 똑바로 보도록 정렬해 주셔야 올바른 자극이 전달됩니다.",
    desc: "비복근과 가자미근, 그리고 아킬레스건을 신장시켜 발목의 유연성(Dorsiflexion 가동성)을 향상합니다. 발목을 자주 삐끗하거나 족저근막염이 있는 분들에게 매우 권장됩니다.",
    svg: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <!-- Wall push calf stretch -->
            <circle cx="40" cy="22" r="6" />
            <path d="M40 28 L50 48" />
            <!-- Arms pushed forward -->
            <path d="M45 34 L65 30" />
            <!-- Front leg bent -->
            <path d="M50 48 L60 55 L60 80" />
            <!-- Back leg straight stretching -->
            <path d="M50 48 L30 62 L20 80" />
            <!-- Wall Line -->
            <path d="M68 20 L68 80" stroke-width="1.5" />
            <path d="M15 80 L75 80" stroke-width="1.5" />
            <!-- Highlights on calf -->
            <path d="M26 68 Q 28 72 25 75" stroke="#10b981" stroke-width="2" />
          </svg>`,
    steps: [
      "양손을 벽에 대고 곧게 선 다음, 스트레칭을 원하는 다리를 한 보 크게 뒤로 내딛습니다.",
      "앞쪽 다리의 무릎을 천천히 구부리면서 상체를 앞쪽 벽면으로 지긋이 이동시킵니다.",
      "뒤쪽 발의 뒤꿈치가 바닥에서 절대 떨어지지 않도록 확실하게 눌러주고, 무릎을 팽팽하게 폅니다.",
      "종아리 뒷근육이 전체적으로 팽팽하게 당겨지는 것을 느낍니다.",
      "15초를 유지한 뒤, 뒤쪽 무릎을 아주 미세하게 굽혀주면 아킬레스건 쪽 깊숙한 가자미근까지 자극이 들어옵니다. 좌우 교대로 시행합니다."
    ]
  }
];

// Navigation Scrolling Highlight & Background adjustment
window.addEventListener("scroll", () => {
  const header = document.getElementById("header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
  
  // Highlight active nav link on scroll
  const sections = document.querySelectorAll("section");
  const navItems = document.querySelectorAll(".nav-item");
  
  let currentActiveId = "";
  sections.forEach(sec => {
    const sectionTop = sec.offsetTop;
    const sectionHeight = sec.clientHeight;
    if (window.scrollY >= (sectionTop - 150)) {
      currentActiveId = sec.getAttribute("id");
    }
  });

  navItems.forEach(item => {
    item.classList.remove("active");
    if (item.getAttribute("href") === `#${currentActiveId}`) {
      item.classList.add("active");
    }
  });
});

// Mobile Navigation Toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const navLinks = document.getElementById("nav-links");

mobileMenuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  const isOpen = navLinks.classList.contains("active");
  mobileMenuBtn.innerHTML = isOpen ? `<i data-lucide="x"></i>` : `<i data-lucide="menu"></i>`;
  lucide.createIcons();
});

// Close mobile menu when clicking link
document.querySelectorAll(".nav-item").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    mobileMenuBtn.innerHTML = `<i data-lucide="menu"></i>`;
    lucide.createIcons();
  });
});

// Scroll Reveal Animation (Intersection Observer)
const revealElements = document.querySelectorAll(".reveal");
const observerOptions = {
  root: null,
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

revealElements.forEach(el => revealObserver.observe(el));

// ----------------------------------------------------
// 1. Self-Diagnosis Wizard Logic
// ----------------------------------------------------
let currentStep = 1;
const totalSteps = 4;
let userAnswers = {
  injured_area: "",
  pain_intensity: 0,
  duration: 0,
  mobility_limit: 0
};

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const progressBar = document.getElementById("wizard-progress-bar");
const wizardFooter = document.getElementById("wizard-footer");

// Option Buttons Selection
document.querySelectorAll(".wizard-step").forEach((stepDiv) => {
  const stepNum = parseInt(stepDiv.getAttribute("data-step"));
  if (!stepNum) return; // Skip results block
  
  const options = stepDiv.querySelectorAll(".option-btn");
  options.forEach(option => {
    option.addEventListener("click", () => {
      // Remove selection from sister options
      options.forEach(opt => opt.classList.remove("selected"));
      option.classList.add("selected");
      
      // Store value
      const val = option.getAttribute("data-value");
      if (stepNum === 1) {
        userAnswers.injured_area = val;
      } else if (stepNum === 2) {
        userAnswers.pain_intensity = parseInt(val);
      } else if (stepNum === 3) {
        userAnswers.duration = parseInt(val);
      } else if (stepNum === 4) {
        userAnswers.mobility_limit = parseInt(val);
      }
      
      // Enable NEXT button
      nextBtn.removeAttribute("disabled");
    });
  });
});

// Update Wizard UI (Steps & Progress)
function updateWizard() {
  // Hide all steps
  document.querySelectorAll(".wizard-step").forEach(step => {
    step.classList.remove("active");
  });
  
  // Show active step
  const activeStepDiv = document.querySelector(`.wizard-step[data-step="${currentStep}"]`);
  if (activeStepDiv) {
    activeStepDiv.classList.add("active");
  }
  
  // Update progress bar
  const progressPercent = ((currentStep - 1) / totalSteps) * 100;
  progressBar.style.width = `${progressPercent}%`;
  
  // Update Footer buttons visibility
  if (currentStep === 1) {
    prevBtn.style.visibility = "hidden";
  } else {
    prevBtn.style.visibility = "visible";
  }
  
  // Check if active step has a selected answer to enable nextBtn
  const activeAnswer = getStepAnswer(currentStep);
  if (activeAnswer) {
    nextBtn.removeAttribute("disabled");
  } else {
    nextBtn.setAttribute("disabled", "true");
  }
  
  if (currentStep > totalSteps) {
    // We reached result screen, hide wizard footer entirely
    wizardFooter.style.display = "none";
    progressBar.style.width = "100%";
    renderResult();
  } else {
    wizardFooter.style.display = "flex";
  }
  
  // Re-run lucide icons to update any icons inside steps
  lucide.createIcons();
}

function getStepAnswer(step) {
  if (step === 1) return userAnswers.injured_area;
  if (step === 2) return userAnswers.pain_intensity;
  if (step === 3) return userAnswers.duration;
  if (step === 4) return userAnswers.mobility_limit;
  return null;
}

// Navigation Events
nextBtn.addEventListener("click", () => {
  if (currentStep <= totalSteps) {
    currentStep++;
    updateWizard();
  }
});

prevBtn.addEventListener("click", () => {
  if (currentStep > 1) {
    currentStep--;
    updateWizard();
  }
});

// Render Result Screen
function renderResult() {
  const resultDiv = document.getElementById("wizard-result");
  resultDiv.classList.add("active");
  
  // Sum scoring (ranges from 3 to 13)
  const score = userAnswers.pain_intensity + userAnswers.duration + userAnswers.mobility_limit;
  
  const badgeEl = document.getElementById("result-badge");
  const titleEl = document.getElementById("result-title");
  const descEl = document.getElementById("result-desc");
  const actionTitleEl = document.getElementById("result-action-title");
  const actionDescEl = document.getElementById("result-action-desc");
  
  // Custom text configuration depending on score
  if (score <= 5) {
    // Low Risk
    badgeEl.className = "result-badge low";
    badgeEl.textContent = "안정 관리 단계 (위험도 낮음)";
    titleEl.textContent = "가벼운 피로 누적 및 스트레칭 필요 상태";
    descEl.textContent = "신체 부하로 인한 가벼운 근육 뭉침 및 초기 뻣뻣함 상태입니다. 관절 조직의 심각한 훼손보다는 규칙적 예방 스트레칭과 수분 섭취, 충분한 휴식만으로 충분히 원래의 컨디션을 회복할 수 있습니다.";
    actionTitleEl.innerHTML = `<i data-lucide="check-circle-2"></i> 추천 관리 방향`;
    actionDescEl.textContent = "매일 15분 이상 아픈 부위 주변의 운동 가이드 스트레칭을 정성스럽게 진행해 주세요. 무리한 운동 강도는 일시적으로 피하고 점진적으로 신체 부하를 높여 나가시는 것을 권장합니다.";
  } else if (score <= 9) {
    // Medium Risk
    badgeEl.className = "result-badge medium";
    badgeEl.textContent = "주의 및 집중 재활 단계 (위험도 보통)";
    titleEl.textContent = "근건 조직 손상 의심 및 기능적 재활 권장";
    descEl.textContent = "관절 주위 연부조직(인대/건/근막)에 무리한 부하가 걸려 일부 조직 염증 또는 경미한 손상이 발생했을 가능성이 있습니다. 방치할 경우 만성 통증으로 발전할 우려가 있으므로, 체계적인 가동성 및 근력 재건이 꼭 필요한 시점입니다.";
    actionTitleEl.innerHTML = `<i data-lucide="alert-triangle" style="color: #f59e0b"></i> 권장 스트레칭 및 수칙`;
    actionDescEl.textContent = "아래의 부위별 스트레칭 중 가벼운 강도의 동작부터 통증이 없는 한계 지점까지만 매일 아침저녁으로 반복하세요. 통증이 2주 이상 지속된다면, 전문의의 검진 및 스포츠 재활 센터 방문을 병행하여 불균형을 교정하는 것을 추천해 드립니다.";
  } else {
    // High Risk
    badgeEl.className = "result-badge high";
    badgeEl.textContent = "전문의 검진 요구 단계 (위험도 높음)";
    titleEl.textContent = "정밀 진단 필수 및 통증 제어 최우선";
    descEl.textContent = "인대 파열, 연골 손상, 혹은 척추 관절의 구조적 변형 등 강한 염증 상태나 구조물 손상이 깊게 의심되는 단계입니다. 현재 수준에서 혼자 강제로 버티며 홈 스트레칭을 세게 하는 것은 부상 악화를 초래할 수 있습니다.";
    actionTitleEl.innerHTML = `<i data-lucide="shield-alert" style="color: #ef4444"></i> 의학적 조치 가이드`;
    actionDescEl.textContent = "임의로 운동을 이어나가기보다 즉시 스포츠의학 전문 정형외과 혹은 전문 물리치료 클리닉을 방문하여 엑스레이, 초음파 등의 영상 의학 검사를 진행하세요. 치료 초기에 통증과 부기가 잡힌 후에 당사 사이트의 1-2단계 재활을 적용해야 안전합니다.";
  }
  
  // Set up Result CTA Button behaviour (scroll to stretching library and pre-filter based on body part)
  const ctaBtn = document.getElementById("result-cta-btn");
  ctaBtn.onclick = () => {
    document.getElementById("library").scrollIntoView({ behavior: "smooth" });
    
    // Map selected injured area to filter categories
    let targetFilter = "all";
    if (userAnswers.injured_area === "neck_shoulder") {
      targetFilter = "neck_shoulder";
    } else if (userAnswers.injured_area === "back") {
      targetFilter = "back";
    } else if (userAnswers.injured_area === "knee" || userAnswers.injured_area === "ankle_foot") {
      targetFilter = "lower";
    }
    
    // Trigger filter update
    const matchingBtn = document.querySelector(`.filter-btn[data-filter="${targetFilter}"]`);
    if (matchingBtn) {
      matchingBtn.click();
    }
  };
  
  // Refresh Lucide Icons for dynamic results
  lucide.createIcons();
}

// Reset / Restart Wizard Button
document.getElementById("restart-btn").addEventListener("click", () => {
  currentStep = 1;
  userAnswers = {
    injured_area: "",
    pain_intensity: 0,
    duration: 0,
    mobility_limit: 0
  };
  
  // Unselect all option buttons
  document.querySelectorAll(".option-btn").forEach(opt => {
    opt.classList.remove("selected");
  });
  
  // Hide result screen class
  document.getElementById("wizard-result").classList.remove("active");
  
  updateWizard();
});

// Initialize progress bar
updateWizard();


// ----------------------------------------------------
// 2. Exercise Library & Filtering Logic
// ----------------------------------------------------
const libraryGrid = document.getElementById("library-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

// Render exercise library cards into the grid
function renderLibrary(filter = "all") {
  libraryGrid.innerHTML = "";
  
  const filtered = filter === "all" 
    ? exercises 
    : exercises.filter(ex => ex.category === filter);
  
  filtered.forEach(ex => {
    const card = document.createElement("div");
    card.className = "library-card glass-panel reveal active"; // Active immediately to show filtered
    card.innerHTML = `
      <div class="card-img-wrapper">
        <span class="card-badge">${ex.categoryLabel}</span>
        ${ex.svg}
      </div>
      <div class="card-content">
        <h3 class="card-title">${ex.title}</h3>
        <p class="card-desc">${ex.desc.substring(0, 50)}...</p>
        <div class="card-footer">
          <span><i data-lucide="clock" style="width: 14px; height: 14px;"></i> ${ex.sets.split("/")[1] || "시간 유지"}</span>
          <span>자세히 보기 <i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i></span>
        </div>
      </div>
    `;
    
    // Click event to open Modal
    card.addEventListener("click", () => openModal(ex));
    libraryGrid.appendChild(card);
  });
  
  lucide.createIcons();
}

// Handle Filter Click Events
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    
    const filterValue = btn.getAttribute("data-filter");
    renderLibrary(filterValue);
  });
});

// Initial Exercise Render
renderLibrary();


// ----------------------------------------------------
// 3. Modal Popup Logic
// ----------------------------------------------------
const modal = document.getElementById("exercise-modal");
const modalBackdrop = document.getElementById("modal-backdrop");
const modalClose = document.getElementById("modal-close");

function openModal(exercise) {
  document.getElementById("modal-category").textContent = exercise.categoryLabel;
  document.getElementById("modal-title").textContent = exercise.title;
  document.getElementById("modal-desc").textContent = exercise.desc;
  document.getElementById("modal-sets").textContent = exercise.sets;
  document.getElementById("modal-caution").textContent = exercise.caution;
  
  // Replace Modal SVG visual with current exercise SVG
  const modalImgWrapper = document.querySelector(".modal-img-wrapper");
  modalImgWrapper.innerHTML = exercise.svg;
  
  // Render steps list
  const stepsList = document.getElementById("modal-steps-list");
  stepsList.innerHTML = "";
  exercise.steps.forEach((step, idx) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="step-marker">${idx + 1}</div>
      <div class="step-text">${step}</div>
    `;
    stepsList.appendChild(li);
  });
  
  // Lock body scroll and open modal
  document.body.style.overflow = "hidden";
  modal.classList.add("active");
  lucide.createIcons();
}

function closeModal() {
  document.body.style.overflow = "";
  modal.classList.remove("active");
}

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

// Close on ESC key press
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    closeModal();
  }
});

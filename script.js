/* ============================================
   شركة الفتح للمقاولات العامة — Main Script
   ============================================ */

// ===== LOADER =====
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("done");
  }, 2000);
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
});

// ===== HAMBURGER =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        counterObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.5 }
);

document
  .querySelectorAll(".stat-num")
  .forEach((el) => counterObserver.observe(el));

// ===== REVEAL ON SCROLL =====
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add("visible"), i * 100);
      }
    });
  },
  { threshold: 0.1 }
);

document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

// ===== PROJECTS DATA =====
const projects = [
  {
    id: 1,
    title: "مسجد الهدى — أقواس الزينة",
    desc: "تنفيذ أقواس زينة بفكرة مبتكرة: بروز فوق متحمل بشوك مرمية في السقف داخل متر ونص، مع كوابيل خارجة من الأعمدة الرئيسية.",
    type: "minecraft",
    tags: ["مسجد", "أقواس", "بروزات", "خرسانة"],
    img: "assets/images/project-masjid.jpg",
    color: "#1a1305",
  },
  {
    id: 2,
    title: "مبنى سكني — خوازيق وأساسات",
    desc: "تنفيذ خوازيق اهتزاز في أرض رملية، مع دراسة تقرير الجسة وعمل تربة إحلال بالنسب المعيارية واختبار الدك أكثر من 95%.",
    type: "real",
    tags: ["خوازيق", "أساسات", "إحلال", "سكني"],
    img: "assets/images/sakny.jpeg",
    color: "#0d1a0d",
  },
  {
    id: 3,
    title: "نموذج Minecraft — برج سكني",
    desc: "نموذج أولي واقعي لبرج سكني متعدد الأدوار في Minecraft، يتضمن تصميم الأعمدة والكمرات والواجهات الخارجية.",
    type: "minecraft",
    tags: ["Minecraft", "نموذج", "برج", "تصميم"],
    img: "assets/images/df.jpeg",
    color: "#0a1a0a",
  },
  {
    id: 4,
    title: "مبنى تجاري — هيكل إنشائي",
    desc: "تنفيذ الهيكل الإنشائي الكامل: أعمدة خرسانية مسلحة، كمرات، وبلاطات مع ضبط المناسيب باستخدام جهاز القامة الهندسي.",
    type: "real",
    tags: ["تجاري", "أعمدة", "كمرات", "هيكل"],
    img: "assets/images/part.jpeg",
    color: "#0d0d1a",
  },
  {
    id: 5,
    title: "نموذج Minecraft — مسجد تقليدي",
    desc: "نموذج مسجد بتفاصيل دقيقة في Minecraft: قباب، مئذنة، وأقواس داخلية وخارجية محاكاة لواقع التنفيذ.",
    type: "minecraft",
    tags: ["Minecraft", "مسجد", "قباب", "أقواس"],
    img: "assets/images/mine.jpeg",
    color: "#1a0d0d",
  },
  {
    id: 6,
    title: "فيلا سكنية — تشطيبات كاملة",
    desc: "تشطيب داخلي وخارجي متكامل لفيلا سكنية: أرضيات رخام، دهانات، واجهة حجرية طبيعية مع عزل تام.",
    type: "real",
    tags: ["فيلا", "تشطيبات", "رخام", "واجهة"],
    img: "assets/images/vela.jpeg",
    color: "#1a1305",
  },
];

let currentFilter = "all";

function renderProjects(filter) {
  const grid = document.getElementById("projectsGrid");
  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.type === filter);
  grid.innerHTML = "";
  filtered.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "project-card reveal";
    card.style.animationDelay = `${i * 0.1}s`;
    card.innerHTML = `
      <div class="project-img">
        <div class="project-img-inner">
        <img src="${p.img}" alt="${
      p.title
    }" style="width:100%;height:100%;object-fit:cover;" />
        </div>
        <div class="project-tag">${
          p.type === "minecraft" ? "🎮 Minecraft" : "🏗️ حقيقي"
        }</div>
      </div>
      <div class="project-info">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="project-meta">
          ${p.tags.map((t) => `<span>${t}</span>`).join("")}
        </div>
      </div>
    `;
    grid.appendChild(card);
    setTimeout(() => revealObserver.observe(card), 50);
  });
}

renderProjects("all");

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderProjects(currentFilter);
  });
});

// ===== CONTACT FORM (AJAX FETCH) =====
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // نمنع الانتقال لصفحة Formspree

  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  const originalText = btn.innerHTML;

  // تغيير شكل الزر أثناء الإرسال
  btn.textContent = "جاري إرسال الطلب... ⏳";
  btn.disabled = true;

  // جمع البيانات من الفورم تلقائياً
  const formData = new FormData(form);

  // إرسال البيانات في الخلفية
  fetch(form.action, {
    method: form.method,
    body: formData,
    headers: {
      Accept: "application/json",
    },
  })
    .then((response) => {
      if (response.ok) {
        // نجاح الإرسال: تغيير شكل الزر وعمل Reset للفورم
        btn.textContent = "✅ تم الإرسال بنجاح!";
        btn.style.background = "#2d8a4e";
        btn.style.borderColor = "#2d8a4e";
        btn.style.color = "#fff";
        form.reset(); // تفريغ الحقول
      } else {
        // لو السيرفر رجع خطأ
        throw new Error("حدث خطأ في السيرفر");
      }
    })
    .catch((error) => {
      // لو حصلت مشكلة في النت أو الاتصال
      btn.textContent = "❌ عذراً، فشل الإرسال";
      btn.style.background = "#d9534f";
      btn.style.borderColor = "#d9534f";
      btn.style.color = "#fff";
    })
    .finally(() => {
      // إرجاع الزر لوضعه الطبيعي بعد 4 ثوانٍ
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        btn.style.background = "";
        btn.style.borderColor = "";
        btn.style.color = "";
      }, 4000);
    });
});
// ? For Form
let contactIcon = document.getElementById("contactIcon");
contactIcon.addEventListener("click", () => {
  window.open(
    "https://wa.me/201036503507?text=أود%20أن%20أسأل%20عن%20خدمات%20شركة%20الفتح%20للمقاولات%20العامة",
    "_blank"
  );
});

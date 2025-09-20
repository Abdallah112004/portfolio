/* ========================================================== */
/* Dark Mode Toggle (Desktop + Mobile)                        */
/* ========================================================== */
const body = document.body;
const modeToggle = document.getElementById("modeToggle");
const modeToggleMobile = document.getElementById("modeToggleMobile");

function toggleDarkMode() {
  // تبديل بين الوضع الداكن والفاتح
  body.classList.toggle("dark-mode");
  body.classList.toggle("light-mode");

  // تغيير الأيقونة حسب الوضع الحالي
  const icon = body.classList.contains("dark-mode") ? "fa-sun" : "fa-moon";
  modeToggle.innerHTML = `<i class="fas ${icon}"></i>`;
  modeToggleMobile.innerHTML = `<i class="fas ${icon}"></i> Dark Mode`;
}

// إضافة الأحداث للأزرار (ديسكتوب + موبايل)
modeToggle.addEventListener("click", toggleDarkMode);
modeToggleMobile.addEventListener("click", toggleDarkMode);


/* ========================================================== */
/* Typing Effect (Hero Section - Animated Text)                */
/* ========================================================== */
const typingElement = document.getElementById("typing");
const texts = ["Frontend Developer", "AI Enthusiast", "Problem Solver"];
let index = 0, charIndex = 0, currentText = texts[index];

function typeEffect() {
  if (charIndex < currentText.length) {
    // كتابة النص حرف حرف
    typingElement.textContent += currentText.charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 100);
  } else {
    // الانتظار ثم مسح النص
    setTimeout(eraseEffect, 2000);
  }
}

function eraseEffect() {
  if (charIndex > 0) {
    // مسح النص حرف حرف
    typingElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseEffect, 50);
  } else {
    // الانتقال للنص التالي في القائمة
    index = (index + 1) % texts.length;
    currentText = texts[index];
    setTimeout(typeEffect, 300);
  }
}

// تشغيل الـ typing effect عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", typeEffect);


/* ========================================================== */
/* Offcanvas Menu Animation (Mobile Navigation)                */
/* ========================================================== */
const mobileMenu = document.getElementById("mobileMenu");

mobileMenu.addEventListener("show.bs.offcanvas", () => {
  // تفعيل أنيميشن عند فتح القائمة
  document.querySelector(".navbar-toggler").classList.add("active");
});

mobileMenu.addEventListener("hide.bs.offcanvas", () => {
  // إضافة كلاس مؤقت للحركة عند الإغلاق
  mobileMenu.classList.add("hiding");
  document.querySelector(".navbar-toggler").classList.remove("active");
});

mobileMenu.addEventListener("hidden.bs.offcanvas", () => {
  // إزالة الكلاس بعد انتهاء الإغلاق
  mobileMenu.classList.remove("hiding");
});


/* ========================================================== */
/* Initialize AOS Animations (On Scroll Animations)            */
/* ========================================================== */
AOS.init({
  duration: 1000, // مدة الأنيميشن
  once: true      // الأنيميشن يشتغل مرة واحدة فقط
});


/* ========================================================== */
/* Floating Action Button (FAB - Social Media Links Toggle)    */
/* ========================================================== */
document.getElementById("fabToggle").addEventListener("click", function () {
  document.querySelector(".fab-container").classList.toggle("active");
});


 // تهيئة AOS للانيميشن
        AOS.init({
            duration: 1000,
            once: true
        });
        
        // دالة لإرسال النموذج (يمكن تطويرها لاحقًا)
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('شكرًا لك على رسالتك! سأعود إليك قريبًا.');
            this.reset();
        });

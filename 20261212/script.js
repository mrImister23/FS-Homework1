// ===== Shared scripts (ใช้ทั้งหน้า index และ contact) =====

// ปีปัจจุบันใน footer
document.getElementById("year").textContent = new Date().getFullYear();

// โหมดมืด / สว่าง (จำค่าไว้ใน localStorage)
const themeBtn = document.getElementById("themeBtn");
function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeBtn.textContent = dark ? "☀️" : "🌙";
}
applyTheme(localStorage.getItem("theme") === "dark");
themeBtn.addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");
  localStorage.setItem("theme", dark ? "dark" : "light");
  applyTheme(dark);
});

// ===== เฉพาะหน้าประวัติ =====

// ข้อความพิมพ์อัตโนมัติ
const typingEl = document.getElementById("typing");
if (typingEl) {
  const words = ["นักศึกษา", "Web Developer มือใหม่", "คนชอบเรียนรู้สิ่งใหม่"];
  let w = 0, c = 0, deleting = false;

  function type() {
    const word = words[w];
    typingEl.textContent = word.slice(0, c);
    if (!deleting && c < word.length) c++;
    else if (deleting && c > 0) c--;
    else if (!deleting) { deleting = true; return setTimeout(type, 1500); }
    else { deleting = false; w = (w + 1) % words.length; }
    setTimeout(type, deleting ? 50 : 100);
  }
  type();
}

// แถบทักษะค่อย ๆ เติมเมื่อเลื่อนมาเห็น
const bars = document.querySelectorAll(".bar-fill");
if (bars.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.level + "%";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  bars.forEach((bar) => observer.observe(bar));
}

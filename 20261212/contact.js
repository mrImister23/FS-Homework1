// ===== ตรวจสอบฟอร์มติดต่อ =====
const form = document.getElementById("contactForm");
const message = document.getElementById("message");
const charCount = document.getElementById("charCount");

// กฎการตรวจสอบของแต่ละช่อง: คืนค่าข้อความ error หรือ "" ถ้าถูกต้อง
const rules = {
  name: (v) => (v === "" ? "กรุณากรอกชื่อ-นามสกุล" : ""),
  email: (v) => {
    if (v === "") return "กรุณากรอกอีเมล";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "รูปแบบอีเมลไม่ถูกต้อง";
    return "";
  },
  phone: (v) => {
    if (v === "") return "กรุณากรอกเบอร์โทรศัพท์";
    if (!/^0\d{8,9}$/.test(v)) return "เบอร์โทรต้องเป็นตัวเลข 9-10 หลัก ขึ้นต้นด้วย 0";
    return "";
  },
  subject: (v) => (v === "" ? "กรุณาเลือกหัวข้อ" : ""),
  message: (v) => (v === "" ? "กรุณากรอกข้อความ" : ""),
};

// ตรวจสอบช่องเดียว แล้วแสดง/ซ่อนข้อความ error
function validateField(id) {
  const input = document.getElementById(id);
  const group = input.closest(".form-group");
  const error = rules[id](input.value.trim());
  group.classList.toggle("invalid", error !== "");
  group.querySelector(".error-msg").textContent = error;
  return error === "";
}

// ตรวจสอบใหม่ทันทีเมื่อผู้ใช้แก้ไขช่องที่เคยผิด
Object.keys(rules).forEach((id) => {
  const input = document.getElementById(id);
  const evt = input.tagName === "SELECT" ? "change" : "input";
  input.addEventListener(evt, () => {
    if (input.closest(".form-group").classList.contains("invalid")) validateField(id);
  });
});

// นับจำนวนตัวอักษรของข้อความ
message.addEventListener("input", () => {
  charCount.textContent = message.value.length;
});

// เมื่อกดส่ง
form.addEventListener("submit", (e) => {
  e.preventDefault();

  // ตรวจทุกช่อง (ใช้ map เพื่อให้ทุกช่องแสดง error พร้อมกัน)
  const results = Object.keys(rules).map(validateField);
  const allValid = results.every(Boolean);

  if (!allValid) {
    // เลื่อนไปยังช่องแรกที่ผิด
    form.querySelector(".invalid input, .invalid select, .invalid textarea").focus();
    alert("กรุณากรอกข้อมูลให้ครบถ้วน");
    return;
  }

  alert("ส่งข้อความเสร็จสิ้น");
  form.reset();
  charCount.textContent = 0;
});

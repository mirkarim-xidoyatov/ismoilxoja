//  =============================================
// JAVASCRIPT
// Faqat Header uchun: burger menu toggle
// 📌 DARS: Tailwind'ning hidden/block classlari
// JS orqali toggle qilinadi
// ============================================== 

const burgerBtn  = document.getElementById("burger-btn");
const mobileMenu = document.getElementById("mobile-menu");
const iconOpen   = document.getElementById("icon-open");
const iconClose  = document.getElementById("icon-close");

burgerBtn.addEventListener("click", () => {
  const isOpen = !mobileMenu.classList.contains("hidden");
  
  // Menyuni ochish / yopish
  mobileMenu.classList.toggle("hidden");
  
  // Ikonkani almashtirish
  iconOpen.classList.toggle("hidden", !isOpen);
  iconClose.classList.toggle("hidden", isOpen);
  
  // Accessibility atributi
  burgerBtn.setAttribute("aria-expanded", String(!isOpen));
});

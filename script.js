// script.js — تأثيرات خفيفة
document.addEventListener('DOMContentLoaded', () => {
  console.log('☕ DOBA CAFE • منيو بألوان دافئة');

  // ظهور تدريجي لكروت الأقسام
  const sections = document.querySelectorAll('.section');
  sections.forEach((section, idx) => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(10px)';
    setTimeout(() => {
      section.style.transition = 'opacity 0.6s ease, transform 0.4s ease';
      section.style.opacity = '1';
      section.style.transform = 'translateY(0)';
    }, idx * 45);
  });
});

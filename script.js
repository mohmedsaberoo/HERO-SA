// تأثير بسيط في الخلفية
document.addEventListener("mousemove", e => {
  const light = document.querySelector(".overlay");
  light.style.background = `radial-gradient(circle at ${e.clientX}px ${e.clientY}px, rgba(140,0,255,0.2), transparent 60%)`;
});
document.addEventListener("DOMContentLoaded", () => {
  const card = document.querySelector(".profile-card");

  if (!card) return;

  // Card tilt + neon glow
  card.addEventListener("mousemove", (e) => {
    const { width, height, left, top } = card.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    const centerX = width / 2;
    const centerY = height / 2;

    // Rotate card
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;

    // Glow intensity based on cursor distance
    const distanceX = Math.abs(centerX - x);
    const distanceY = Math.abs(centerY - y);
    const intensity = 1 - Math.min(distanceX / centerX, distanceY / centerY);
    card.style.boxShadow = `0 0 ${20 + intensity * 30}px rgba(0,255,234,0.6), 0 0 ${40 + intensity * 40}px rgba(255,0,255,0.5)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
    card.style.boxShadow = "0 0 20px rgba(0,255,234,0.2)";
  });

  // Optional: subtle pulsing neon
  let glowDirection = 1;
  setInterval(() => {
    const currentShadow = parseFloat(getComputedStyle(card).getPropertyValue("box-shadow").split(" ")[3]) || 20;
    let newShadow = currentShadow + glowDirection * 0.5;
    if (newShadow > 50 || newShadow < 20) glowDirection *= -1;
    card.style.boxShadow = `0 0 ${newShadow}px rgba(0,255,234,0.6), 0 0 ${newShadow*2}px rgba(255,0,255,0.5)`;
  }, 50);
});

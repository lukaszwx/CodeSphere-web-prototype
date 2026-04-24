// animação inicial
gsap.from(".login-card", {
  opacity: 0,
  y: 50,
  duration: 1,
  ease: "power3.out"
});

gsap.from(".input-group", {
  opacity: 0,
  y: 20,
  stagger: 0.2,
  delay: 0.3
});

// planeta girando
gsap.to(".planet", {
  rotate: 360,
  duration: 20,
  repeat: -1,
  ease: "linear"
});

// botão feedback
document.querySelector(".btn").addEventListener("click", (e) => {
  e.preventDefault();

  gsap.to(".btn", {
    scale: 0.95,
    duration: 0.1,
    yoyo: true,
    repeat: 1
  });
});
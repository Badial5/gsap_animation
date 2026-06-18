import gsap from "gsap";


gsap.to(".card", {
    duration: 5,
    opacity: 1,
    scale: 1,
    // ease: "elastic.out(1, 0.5)",
    onComplete: () => {
        gsap.to(".card", {
            y: -20,
           duration: 0.3,
            repeat: -1,
            yoyo: true,
        });
    }
})


 // Pulsing glow animation
    gsap.to(".card", {
      boxShadow: "0 20px 80px rgba(29, 209, 161, 0.6)",
      repeat: -1,
      yoyo: true,
      duration: 1,
    });
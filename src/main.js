import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);

CustomEase.create("hop", "0.75, 0, 0.2, 1");

const introCards = document.querySelectorAll(".intro-cards .card");
const introCardsCount = introCards.length;
const radius = window.innerWidth < 1000 ? 250 : 300; 

introCards.forEach((card, index) => {
  const angle = (index / introCardsCount) * Math.PI * 2 - Math.PI / 2;
  const x = Math.cos(angle) * radius;
  const y = Math.sin(angle) * radius;

  gsap.set(card, {
    x,
    y,
    rotation: (angle * 180) / Math.PI + 90,
    transformOrigin: "center center",
    scale: 0,
  });

  const outroCards = document.querySelectorAll(".outro-cards .card");
  const firestIntroCardAngle = (0 / introCardsCount) * Math.PI * 2 - Math.PI / 2;
  const firstIntroCardX = Math.cos(firestIntroCardAngle) * radius;
  const firstIntroCardY = Math.sin(firestIntroCardAngle) * radius;

  outroCards.forEach((card, index) => {
    gsap.set(card, {
      x: firstIntroCardX,
      y: firstIntroCardY,
      rotation: (firestIntroCardAngle * 180) / Math.PI + 90,
      rotationY: index === 0 ? 0 : 180,
      transformPerspective: 800,
      transformOrigin: "center center",
      zIndex: 5 - index, 
      opacity: 0,
    })
  })

  const t1 = gsap.timeline({delay: 0.5});

  t1.to(introCards, {
    scale: 1,
    duration: 1,
    stagger: 0.1,
    ease: "hop",
    onComplete: () => {
      gsap.set(outroCards, {opacity: 1});
      gsap.set(outroCards[0], {scale: 1, rotation:0});
      gsap.set(outroCards[1], {scale: 0.1, rotation: -90});
      gsap.set(outroCards[2], {scale: 0.1, rotation: -45});
      gsap.set(outroCards[3], {scale: 0.1, rotation: 90});
      gsap.set(outroCards[4], {scale: 0.1, rotation: 45});
    }
  })

  t1.to(introCards, {
    scale: 0,
    duration: 1,
    stagger: 0.1,
    ease: "hop",
  }).to(
    outroCards, {
      y:window.innerWidth < 1000 ? -100 : -125,
      duration: 1.5,
      ease: "hop",
    },
    "-=0.25"
  ).to(
    outroCards[0], {
      rotationY: 180,
      duration: 1.5,
      ease: "hop",
    },
    "<"
  ).to(
    outroCards, {
      x:(index) => {
        const viewportWidth = window.innerWidth;
        const cardRect = outroCards[0].getBoundingClientRect();
        const cardWidth = cardRect.width;
        const padding = viewportWidth < 1000 ? 16 : 32;
        const maxLeftPos = -(viewportWidth / 3) + padding + cardWidth / 3;
        const maxRightPos = (viewportWidth / 3) - padding - cardWidth / 3;

        const positions = [
        0, 
        maxLeftPos,
        maxLeftPos / 2,
         maxRightPos / 2,
         maxRightPos,
        ];
        return positions[index];
      },
      scale: 1,
      rotation: 0,
      duration: 1.5,
      ease: "hop",
    },
    "<"
  )

})
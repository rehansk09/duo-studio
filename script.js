function init() {
  gsap.registerPlugin(ScrollTrigger);

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true,
  });

  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: document.querySelector("#main").style.transform
      ? "transform"
      : "fixed",
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

  ScrollTrigger.refresh();
  window.addEventListener("load", () => ScrollTrigger.refresh());
  document.fonts.ready.then(() => ScrollTrigger.refresh());
  return locoScroll;
}

const locoScroll = init();

document.querySelectorAll(".page3-part1").forEach(function (row) {
  const items = row.querySelectorAll(".work-item");
  const entrance = gsap.timeline({
    scrollTrigger: {
      trigger: row,
      scroller: "#main",
      start: "top 75%",
      end: "top 30%",
      scrub: 1.2,
    },
  });

  entrance.from(items[0], { xPercent: -50, opacity: 0, ease: "none" }, 0);
  entrance.from(items[1], { xPercent: 50, opacity: 0, ease: "none" }, 0);
});

let cursor = document.querySelector("#cursor");
let main = document.querySelector("#main");
let videos = document.querySelectorAll("video");

document.addEventListener("mousemove", function (dets) {
  gsap.to(cursor, {
    x: dets.clientX,
    y: dets.clientY,
    duration: 0.3,
    ease: "power2.out",
  });
});

videos.forEach(function (video) {
  video.addEventListener("mouseenter", function () {
    cursor.textContent = "sound";

    gsap.to(cursor, {
      width: 80,
      height: 25,
      borderRadius: "6px",
      duration: 0.2,
      textAlign: "center",
    });
  });

  video.addEventListener("mouseleave", function () {
    cursor.textContent = "";

    gsap.to(cursor, {
      width: 20,
      height: 20,
      borderRadius: "50%",
      duration: 0.2,
    });
  });
});

let tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".page1",
    scroller: "#main",
    start: "top top",
    end: "+=300",
    scrub: 3,
    onScrubComplete: () => locoScroll.update(),
  },
});

tl.to(
  ".page1 h1",
  {
    x: -90,
    duration: 1,
  },
  "anim",
);

tl.to(
  ".page1 h2",
  {
    x: 100,
    duration: 1,
  },
  "anim",
);

tl.to(
  ".page1 video",
  {
    width: "90%",
  },
  "anim",
);

let tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: ".page1 h1",
    scroller: "#main",
    start: "top -115%",
    end: "top -120%",
    scrub: 3,
  },
});

tl2.to("#main", {
  backgroundColor: "white",
});

let heroTextTl = gsap.timeline({ delay: 0.3 });

heroTextTl.from(".page1 h1 span", {
  opacity: 0,
  x: "-100",
  duration: 2.2,
  ease: "power2.out",
});

heroTextTl.from(
  ".page1 h2 span",
  {
    opacity: 0,
    x: "100",
    duration: 2.2,
    ease: "power2.out",
  },
  "-=1.2",
);

let tl3 = gsap.timeline({
  scrollTrigger: {
    trigger: ".page1 h1",
    scroller: "#main",
    start: "top -300%",
    end: "top -380%",
    scrub: 3,
  },
});

tl3.to("#main", {
  backgroundColor: "#0f0d0f",
});

const boxes = document.querySelectorAll(".box");
boxes.forEach((elem) => {
  elem.addEventListener("mouseenter", () => {
    let attr = elem.getAttribute("data-image");
    cursor.style.height = "240px";
    cursor.style.width = "340px";
    cursor.style.borderRadius = "0";
    cursor.style.backgroundImage = `url(${attr})`;
  });
  elem.addEventListener("mouseleave", () => {
    cursor.style.height = "20px";
    cursor.style.width = "20px";
    cursor.style.borderRadius = "50%";
    cursor.style.backgroundImage = "none";
  });
});

let item = document.querySelectorAll("#nav-part1 h4:not(:first-child)");
let overlay = document.querySelector(".overlay");
let overlayTexts = overlay.querySelectorAll(".overlay-track span");

item.forEach((elem) => {
  elem.addEventListener("mouseenter", () => {
    overlayTexts.forEach((text) => {
      text.textContent = (
        elem.textContent.trim() + "\u00a0\u00a0\u00a0"
      ).repeat(8);
    });
    overlay.classList.add("is-visible");
  });
  elem.addEventListener("mouseleave", () => {
    overlay.classList.remove("is-visible");
  });
});

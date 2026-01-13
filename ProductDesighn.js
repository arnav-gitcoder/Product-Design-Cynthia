var timeout;

const scroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
});

function firstPageAnim() {
  var tl = gsap.timeline();

  tl.from("#nav", {
    y: "-10",
    opacity: 0,
    duration: 1.4,
    ease: Expo.easeInOut,
  })
    .to(".boundingelem", {
      y: 0,
      ease: Expo.easeInOut,
      duration: 1.4,
      delay: -1,
      stagger: 0.2,
    })
    .from("#herofooter", {
      y: -10,
      opacity: 0,
      duration: 1.4,
      delay: -1,
      ease: Expo.easeInOut,
    });
}

function circleChaptaKaro() {
  // define default scale value
  var xscale = 1;
  var yscale = 1;

  var xprev = 0;
  var yprev = 0;

  window.addEventListener("mousemove", function (dets) {
    clearTimeout(timeout);

    xscale = gsap.utils.clamp(0.8, 1.2, dets.clientX - xprev);
    yscale = gsap.utils.clamp(0.8, 1.2, dets.clientY - yprev);

    xprev = dets.clientX;
    yprev = dets.clientY;

    circleMouseFollower(xscale, yscale);

    timeout = setTimeout(function () {
      document.querySelector(
        "#minicircle"
      ).style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(1, 1)`;
    }, 100);
  });
}

function circleMouseFollower(xscale, yscale) {
  window.addEventListener("mousemove", function (dets) {
    document.querySelector(
      "#minicircle"
    ).style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale}, ${yscale})`;
  });
}

circleChaptaKaro();
circleMouseFollower();
firstPageAnim();

// teeno element ko sleect karo, uske baad teeno par ek mousemove lagao, jab mousemove ho to ye pata karo ki mouse kaha par hai, 
// jiska matlab hai mouse ki x and y position pata karo, 
// ab mouse ki x y position ke badle us image ko show karo and us image ko move karo,
// move karte waqt rotate karo, and jaise jaise mouse tez chale waise waise rotation bhi tez ho jaye

document.querySelectorAll(".elem1").forEach(function (elem) {
    const img = elem.querySelector("img");
    let lastX = 0;
    let targetX = 0, targetY = 0; // Target positions
    let currentX = 0, currentY = 0; // Smooth-follow positions

    // Mouse move: set target position + show image
    elem.addEventListener("mousemove", function (details) {
        const bounds = elem.getBoundingClientRect();
        targetX = details.clientX - bounds.left - img.width / 2;
        targetY = details.clientY - bounds.top - img.height / 2;

        // Calculate speed for rotation
        let speed = details.clientX - lastX;
        lastX = details.clientX;

        gsap.set(img, { display: "block" }); // Make image visible

        // Animate rotation based on speed
        gsap.to(img, {
            rotation: speed * 0.5,
            ease: "power2.out",
            duration: 0.3
        });
    });

    // Mouse leave: fade out and hide
    elem.addEventListener("mouseleave", function () {
        gsap.to(img, {
            opacity: 0,
            duration: 0.4,
            onComplete: () => gsap.set(img, { display: "none" })
        });
    });

    // Smooth follow loop (runs constantly)
    function followImage() {
        currentX += (targetX - currentX) * 0.1; // 0.1 = smoothness factor
        currentY += (targetY - currentY) * 0.1;

        gsap.set(img, {
            x: currentX,
            y: currentY,
            opacity: 1
        });

        requestAnimationFrame(followImage);
    }

    followImage();
});





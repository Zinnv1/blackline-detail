// ==========================================
// BLACKLINE DETAIL
// INTERAÇÕES DO SITE
// ==========================================


/* ==========================================
   ANTES × DEPOIS
========================================== */

const comparison = document.querySelector(".comparison");
const before = document.querySelector(".comparison-before");
const line = document.querySelector(".comparison-line");
const handle = document.querySelector(".comparison-handle");

if (comparison && before && line && handle) {

  let isDragging = false;

  function updateComparison(clientX) {

    const rect = comparison.getBoundingClientRect();

    let position = clientX - rect.left;

    position = Math.max(0, Math.min(position, rect.width));

    const percentage = (position / rect.width) * 100;

    before.style.width = `${percentage}%`;
    line.style.left = `${percentage}%`;
    handle.style.left = `${percentage}%`;
  }


  // MOUSE / TOUCH / CANETA

  comparison.addEventListener("pointerdown", (event) => {

    isDragging = true;

    comparison.setPointerCapture(event.pointerId);

    updateComparison(event.clientX);
  });


  comparison.addEventListener("pointermove", (event) => {

    if (!isDragging) return;

    updateComparison(event.clientX);
  });


  comparison.addEventListener("pointerup", () => {

    isDragging = false;
  });


  comparison.addEventListener("pointercancel", () => {

    isDragging = false;
  });


  // Permite clicar em qualquer lugar da imagem

  comparison.addEventListener("click", (event) => {

    updateComparison(event.clientX);
  });

}


/* ==========================================
   ANIMAÇÃO AUTOMÁTICA DO ANTES × DEPOIS
========================================== */

let comparisonAnimated = false;

const comparisonSection = document.querySelector(".before-after");

if (comparisonSection && comparison) {

  const comparisonObserver = new IntersectionObserver(

    (entries) => {

      entries.forEach((entry) => {

        if (
          entry.isIntersecting &&
          !comparisonAnimated
        ) {

          comparisonAnimated = true;

          animateComparison();

        }

      });

    },

    {
      threshold: 0.4
    }

  );

  comparisonObserver.observe(comparisonSection);

}


function setComparisonPosition(percentage) {

  if (!before || !line || !handle) return;

  before.style.width = `${percentage}%`;

  line.style.left = `${percentage}%`;

  handle.style.left = `${percentage}%`;
}


function animateComparison() {

  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {

    setComparisonPosition(50);

    return;
  }


  setTimeout(() => {

    setComparisonPosition(70);

  }, 400);


  setTimeout(() => {

    setComparisonPosition(30);

  }, 1200);


  setTimeout(() => {

    setComparisonPosition(50);

  }, 2000);

}


/* ==========================================
   NOSSO PROCESSO
========================================== */

const processSection =
  document.querySelector(".process");

const processProgress =
  document.querySelector(".process-progress");


if (processSection && processProgress) {

  const processObserver =
    new IntersectionObserver(

      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            processProgress.style.width = "100%";

          }

        });

      },

      {
        threshold: 0.45
      }

    );


  processObserver.observe(processSection);

}


/* ==========================================
   LINKS INTERNOS / SCROLL SUAVE
========================================== */

const internalLinks =
  document.querySelectorAll('a[href^="#"]');


internalLinks.forEach((link) => {

  link.addEventListener("click", (event) => {

    const href =
      link.getAttribute("href");


    if (
      !href ||
      href === "#"
    ) {

      return;

    }


    const target =
      document.querySelector(href);


    if (!target) return;


    event.preventDefault();


    target.scrollIntoView({

      behavior: "smooth",

      block: "start"

    });

  });

});


/* ==========================================
   ANIMAÇÃO SOBRE + CONTATO
========================================== */

const revealElements = document.querySelectorAll(
  ".about, .contact-message"
);


const revealObserver = new IntersectionObserver(

  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.classList.add("show");

        revealObserver.unobserve(entry.target);

      }

    });

  },

  {
    threshold: 0.2
  }

);


revealElements.forEach((element) => {

  revealObserver.observe(element);

});
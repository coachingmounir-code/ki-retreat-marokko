/* Slideshow Logic */
let slideIndex = 1;

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");
    if (!slides.length) return;
    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active-dot", "");
    }
    slides[slideIndex - 1].style.display = "block";
    if (dots.length > 0) {
        dots[slideIndex - 1].className += " active-dot";
    }
}

// Next/previous controls
function plusSlides(n) {
    showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
    showSlides(slideIndex = n);
}

document.addEventListener('DOMContentLoaded', () => {
    // Initialisiere Slideshow
    showSlides(slideIndex);

    // Auto-Slide alle 5 Sekunden
    setInterval(() => {
        plusSlides(1);
    }, 5000);

    const introLoader = document.getElementById('intro-loader');
    const mainContent = document.getElementById('main-content');
    const body = document.body;

    /*
      Animation Timeline (basierend auf CSS Keyframes):
      0.0s - 0.5s: Dunkler Screen, warten.
      0.5s - 1.5s: "RAUSCHEN AUS." (1s Sichtbarkeit)
      1.5s - 2.0s: "FOKUS AN." (0.5s kurzer Flash)
      2.0s - 5.5s: "KI-POTENZIAL ENTFESSELN." blitzt monumental auf und bleibt.

      Bei ca. 5.2 Sekunden Starten wir den fließenden Fade Out des Loaders.
    */

    setTimeout(() => {
        // Overlay sanft ausblenden
        introLoader.classList.add('fade-out');

        // Nach Abschluss der 1s CSS Transition (Fade-Out des Loaders):
        // Loader entfernen, Hero Content einblenden und Scrollen wieder aktivieren
        setTimeout(() => {
            introLoader.style.display = 'none';
            mainContent.classList.add('visible');
            body.classList.remove('no-scroll');
        }, 1000); // Entspricht der CSS Transition (opacity 1s) der .intro-overlay Klasse

    }, 5200); // Nach insgesamt 5.2 Sekunden startet der Fade-Out Effekt

    /*
      Intersection Observer für Fade-In Elemente in Sektion 2 und 3
    */
    const fadeElements = document.querySelectorAll('.fade-in, .quote-block');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Nur einmalig einblenden
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    /*
      Akkordeon Logik (Programm Sektion)
    */
    const accordions = document.querySelectorAll('.accordion-header');

    accordions.forEach(acc => {
        acc.addEventListener('click', function () {
            // Toggle active state on header
            const isExpanded = this.getAttribute('aria-expanded') === 'true';

            // Optional: Wenn alle anderen zugehen sollen beim Klick auf eins:
            accordions.forEach(otherAcc => {
                otherAcc.setAttribute('aria-expanded', 'false');
                otherAcc.nextElementSibling.style.maxHeight = null;
            });

            if (!isExpanded) {
                this.setAttribute('aria-expanded', 'true');
                const content = this.nextElementSibling;
                // scrollHeight liefert uns die exakte Höhe des Inhalts
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
});

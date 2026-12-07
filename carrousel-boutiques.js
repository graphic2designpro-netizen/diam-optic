
/* Navigation du carrousel 3D DIAM OPTIC */
document.addEventListener("DOMContentLoaded", function () {

    const root = document.getElementById("diamStoresCarousel");

    if (!root || root.dataset.ready === "true") return;

    const cards = Array.from(root.querySelectorAll(".diam-store-card"));
    const dotsWrap = document.querySelector(".diam-store-dots");
    const count = document.querySelector(".diam-store-count");
    const prev = root.querySelector(".diam-store-prev");
    const next = root.querySelector(".diam-store-next");

    const total = cards.length;

    if (!total || !dotsWrap || !count || !prev || !next) return;

    root.dataset.ready = "true";

    let index = 0;
    let startX = null;

    // Création des indicateurs
    dotsWrap.innerHTML = "";

    cards.forEach(function (card, i) {

        const dot = document.createElement("button");

        dot.type = "button";
        dot.className = "diam-store-dot";
        dot.setAttribute("aria-label", "Afficher la boutique " + (i + 1));

        dot.addEventListener("click", function () {
            index = i;
            render();
        });

        dotsWrap.appendChild(dot);

        card.addEventListener("click", function () {
            if (i !== index) {
                index = i;
                render();
            }
        });
    });

    const dots = Array.from(dotsWrap.children);

    // Affichage des cartes
    function render() {

        const cardWidth = cards[0].getBoundingClientRect().width;
        const step = Math.min(cardWidth + 30, root.clientWidth * 0.72);

        cards.forEach(function (card, i) {

            let offset = i - index;

            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const distance = Math.abs(offset);

            card.style.transform =
                `translateX(calc(-50% + ${offset * step}px))
                 translateZ(${-distance * 155}px)
                 rotateY(${-offset * 23}deg)`;

            card.style.opacity =
                distance > 2 ? "0" :
                distance === 2 ? "0.28" :
                distance === 1 ? "0.68" : "1";

            card.style.filter =
                distance === 0 ? "none" :
                `blur(${distance * 0.6}px) saturate(.78) brightness(.94)`;

            card.style.zIndex = String(20 - distance);
            card.style.pointerEvents = distance > 1 ? "none" : "auto";

            card.setAttribute("aria-hidden", distance === 0 ? "false" : "true");
            card.tabIndex = distance === 0 ? 0 : -1;
        });

        dots.forEach(function (dot, i) {
            dot.classList.toggle("is-active", i === index);
            dot.setAttribute("aria-current", i === index ? "true" : "false");
        });

        count.textContent =
            String(index + 1).padStart(2, "0") +
            " / " +
            String(total).padStart(2, "0");
    }

    function go(direction) {
        index = (index + direction + total) % total;
        render();
    }

    prev.addEventListener("click", function () {
        go(-1);
    });

    next.addEventListener("click", function () {
        go(1);
    });

    root.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(-1);
        }

        if (e.key === "ArrowRight") {
            e.preventDefault();
            go(1);
        }
    });

    // Navigation tactile
    root.addEventListener("pointerdown", function (e) {
        startX = e.clientX;
    });

    root.addEventListener("pointerup", function (e) {
        if (startX === null) return;

        const delta = e.clientX - startX;
        startX = null;

        if (Math.abs(delta) > 40) {
            go(delta < 0 ? 1 : -1);
        }
    });

    // Recalcul lors du redimensionnement
    window.addEventListener("resize", render);

    render();
});

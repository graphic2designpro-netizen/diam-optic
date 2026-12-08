
document.addEventListener("DOMContentLoaded", function () {

    const photosVue = [
        "vue/vue_01_carre.jpg",
        "vue/vue_02_carre.jpg",
        "vue/vue_03.JPG_carre.jpg",
        "vue/vue_04.JPG1_carre.jpg",
        "vue/vue_05.JPG1_carre.jpg",
        "vue/vue_06.JPG(1).jpg",
        "vue/vue_07.JPG(1).jpg",
        "vue/vue_08.JPG_carre.jpg",
        "vue/vue_09.JPG_carre.jpg",
        "vue/vue_10.JPG1_carre.jpg",
        "vue/vue_11.JPG_carre.jpg",
        "vue/vue_12.JPG1_carre.jpg",
        "vue/vue_13_carre.jpg",
        "vue/vue_14_carre.jpg",
        "vue/vue_15.JPG_carre.jpg",
        "vue/vue_16_carre.jpg",
        "vue/vue_17_carre.jpg",
        "vue/vue_18.JPG_carre.jpg",
        "vue/vue_19.JPG_carre.jpg"
    ];

    const photosSoleil = [
        "soleil/soleil_01.JPG.jpeg",
        "soleil/soleil_02.JPG.webp",
        "soleil/soleil_03.JPG.jpeg",
        "soleil/soleil_04.JPG.jpeg",
        "soleil/soleil_05.JPG.jpeg",
        "soleil/soleil_06.JPG.jpeg",
        "soleil/soleil_07.JPG.webp",
        "soleil/soleil_08.JPG.jpeg",
        "soleil/soleil_09.JPG.jpeg",
        "soleil/soleil_10.JPG.jpeg",
        "soleil/soleil_11.JPG.jpeg",
        "soleil/soleil_12.JPG.jpeg",
        "vue/soleil_13.JPG_carre.jpg",
        "vue/soleil_14.JPG_carre.jpg",
        "vue/soleil_15.JPG_carre.jpg",
        "vue/soleil_16.JPG_carre.jpg",
        "vue/soleil_17.JPG_carre.jpg",
        "vue/soleil_18.JPG_carre.jpg"
    ];

    function creerCarrousel(photos, identifiant, categorie) {

        const galerie = document.getElementById(identifiant);
        if (!galerie) return;

        galerie.innerHTML = "";

        const carrousel = document.createElement("div");
        carrousel.className = "collection-carousel";

        const piste = document.createElement("div");
        piste.className = "collection-track";

        const cartes = photos.map(function (photo, index) {

            const carte = document.createElement("article");
            carte.className = "collection-card";
            carte.setAttribute("role", "button");
            carte.setAttribute("tabindex", "0");

            const image = document.createElement("img");
            image.src = "image/lunette/" + photo;
            image.alt = categorie + " DIAM OPTIC " + (index + 1);
            image.loading = "lazy";

            image.onerror = function () {
                carte.classList.add("image-error");
                console.error("Image introuvable :", image.src);
            };

            carte.appendChild(image);
            piste.appendChild(carte);

            return carte;
        });

        const boutonPrecedent = document.createElement("button");
        boutonPrecedent.className = "collection-arrow collection-prev";
        boutonPrecedent.type = "button";
        boutonPrecedent.setAttribute("aria-label", "Photo précédente");
        boutonPrecedent.innerHTML = "&#10094;";

        const boutonSuivant = document.createElement("button");
        boutonSuivant.className = "collection-arrow collection-next";
        boutonSuivant.type = "button";
        boutonSuivant.setAttribute("aria-label", "Photo suivante");
        boutonSuivant.innerHTML = "&#10095;";

        const compteur = document.createElement("div");
        compteur.className = "collection-counter";

        carrousel.appendChild(piste);
        carrousel.appendChild(boutonPrecedent);
        carrousel.appendChild(boutonSuivant);
        carrousel.appendChild(compteur);

        galerie.appendChild(carrousel);

        let indexActuel = 0;

        function afficherCartes() {

            const total = cartes.length;

            cartes.forEach(function (carte, index) {

                let position = index - indexActuel;

                if (position > total / 2) position -= total;
                if (position < -total / 2) position += total;

                carte.dataset.position = position;

                carte.classList.toggle("is-active", position === 0);

                if (position !== 0) carte.classList.remove("is-zoomed");

                const estMasquee = Math.abs(position) > 2;
                const estZoomee = carte.classList.contains("is-zoomed");
                carte.setAttribute("aria-hidden", estMasquee ? "true" : "false");
                carte.setAttribute("tabindex", estMasquee ? "-1" : "0");
                carte.setAttribute("aria-pressed", estZoomee ? "true" : "false");
                carte.setAttribute(
                    "aria-label",
                    (estZoomee ? "Réduire " : "Afficher et agrandir ") +
                    categorie +
                    " " +
                    (index + 1)
                );
            });

            compteur.textContent =
                String(indexActuel + 1).padStart(2, "0") +
                " / " +
                String(total).padStart(2, "0");
        }

        boutonPrecedent.addEventListener("click", function () {
            indexActuel = (indexActuel - 1 + cartes.length) % cartes.length;
            afficherCartes();
        });

        boutonSuivant.addEventListener("click", function () {
            indexActuel = (indexActuel + 1) % cartes.length;
            afficherCartes();
        });

        cartes.forEach(function (carte, index) {
            carte.addEventListener("click", function () {
                const etaitZoomee = carte.classList.contains("is-zoomed");
                cartes.forEach(function (autreCarte) {
                    autreCarte.classList.remove("is-zoomed");
                });
                indexActuel = index;
                if (!etaitZoomee) carte.classList.add("is-zoomed");
                afficherCartes();
            });

            carte.addEventListener("keydown", function (event) {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    carte.click();
                }
            });
        });

        afficherCartes();
    }

    creerCarrousel(
        photosVue,
        "vue-gallery",
        "Lunettes de vue"
    );

    creerCarrousel(
        photosSoleil,
        "soleil-gallery",
        "Lunettes de soleil"
    );

});

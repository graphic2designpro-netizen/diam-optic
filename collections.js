
document.addEventListener("DOMContentLoaded", function () {

    const photosVue = [
        "vue_01.webp",
        "vue_02.webp",
        "vue_03.JPG.webp",
        "vue_04.JPG(1).jpeg",
        "vue_05.JPG(1).jpeg",
        "vue_06.JPG(1).jpeg",
        "vue_07.JPG(1).jpeg",
        "vue_08.JPG.jpeg",
        "vue_09.JPG.jpeg",
        "vue_10.JPG(1).jpeg",
        "vue_11.JPG.jpeg",
        "vue_12.JPG(1).jpeg",
        "vue_13.webp",
        "vue_14.webp"
    ];

    const photosSoleil = [
        "soleil_01.JPG.jpeg",
        "soleil_02.JPG.webp",
        "soleil_03.JPG.jpeg",
        "soleil_04.JPG.jpeg",
        "soleil_05.JPG.jpeg",
        "soleil_06.JPG.jpeg",
        "soleil_07.JPG.webp",
        "soleil_08.JPG.jpeg",
        "soleil_09.JPG.jpeg",
        "soleil_10.JPG.jpeg",
        "soleil_11.JPG.jpeg",
        "soleil_12.JPG.jpeg",
        "soleil_13.JPG.webp",
        "soleil_14.JPG.jpeg",
        "soleil_15.JPG.jpeg",
        "soleil_16.JPG.jpeg",
        "soleil_17.JPG.webp",
        "soleil_18.JPG.webp"
    ];

    function creerCarrousel(photos, dossier, identifiant, categorie) {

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

            const image = document.createElement("img");
            image.src = "image/lunette/" + dossier + "/" + photo;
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

                carte.setAttribute(
                    "aria-hidden",
                    Math.abs(position) > 2 ? "true" : "false"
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
                indexActuel = index;
                afficherCartes();
            });
        });

        afficherCartes();
    }

    creerCarrousel(
        photosVue,
        "vue",
        "vue-gallery",
        "Lunettes de vue"
    );

    creerCarrousel(
        photosSoleil,
        "soleil",
        "soleil-gallery",
        "Lunettes de soleil"
    );

});


document.addEventListener("DOMContentLoaded", function () {

    const planches = [
        {
            image: "01.jpg",
            choix: ["Je ne vois rien", "12", "2"],
            reference: "12",
            explication: "Tout le monde doit normalement voir le chiffre 12."
        },
        {
            image: "02.jpg",
            choix: ["3", "8", "Je ne vois rien"],
            reference: "8",
            explication: "Vision de référence : 8. Déficience rouge-vert : 3."
        },
        {
            image: "03.jpg",
            choix: ["5", "6", "0"],
            reference: "6",
            explication: "Vision de référence : 6. Déficience rouge-vert : 5."
        },
        {
            image: "04.jpg",
            choix: ["0", "29", "70"],
            reference: "29",
            explication: "Vision de référence : 29. Déficience rouge-vert : 70."
        },
        {
            image: "05.jpg",
            choix: ["70", "57", "35"],
            reference: "57",
            explication: "Vision de référence : 57. Déficience rouge-vert : 35."
        },
        {
            image: "06.jpg",
            choix: ["2", "5", "3"],
            reference: "5",
            explication: "Vision de référence : 5. Déficience rouge-vert : 2."
        },
        {
            image: "07.jpg",
            choix: ["2", "3", "5"],
            reference: "3",
            explication: "Vision de référence : 3. Déficience rouge-vert : 5."
        },
        {
            image: "08.jpg",
            choix: ["1", "17", "15"],
            reference: "15",
            explication: "Vision de référence : 15. Déficience rouge-vert : 17."
        },
        {
            image: "09.jpg",
            choix: ["21", "12", "74"],
            reference: "74",
            explication: "Vision de référence : 74. Déficience rouge-vert : 21."
        },
        {
            image: "10.jpg",
            choix: ["Je ne vois rien", "2", "3"],
            reference: "2",
            explication: "Vision de référence : 2. Certaines personnes présentant une déficience peuvent ne rien distinguer."
        },
        {
            image: "11.jpg",
            choix: ["6", "Je ne vois rien", "63"],
            reference: "6",
            explication: "Vision de référence : 6. Certaines personnes présentant une déficience peuvent ne rien distinguer."
        },
        {
            image: "12.jpg",
            choix: ["9", "97", "Je ne vois rien"],
            reference: "97",
            explication: "Vision de référence : 97. Certaines personnes présentant une déficience peuvent ne rien distinguer."
        }
    ];

    let index = 0;
    let reponses = [];

    const image = document.getElementById("plate-image");
    const number = document.getElementById("plate-number");
    const stepLabel = document.getElementById("step-label");
    const progressPercent = document.getElementById("progress-percent");
    const progressFill = document.getElementById("progress-fill");
    const answersList = document.getElementById("answers-list");
    const validateBtn = document.getElementById("validate-btn");
    const nextBtn = document.getElementById("next-btn");
    const feedback = document.getElementById("feedback");
    const questionArea = document.getElementById("question-area");
    const resultArea = document.getElementById("result-area");
    const resultCount = document.getElementById("result-count");
    const resultMessage = document.getElementById("result-message");
    const restartBtn = document.getElementById("restart-btn");

    function afficherPlanche() {
        const planche = planches[index];
        const numero = String(index + 1).padStart(2, "0");
        const progression = Math.round(((index + 1) / planches.length) * 100);

        number.textContent = numero;
        stepLabel.textContent = "PLANCHE " + numero + " / 12";
        progressPercent.textContent = progression + " %";
        progressFill.style.width = progression + "%";

        image.src = "image/image-test/" + planche.image;
        image.alt = "Planche de test numéro " + (index + 1);

        answersList.innerHTML = "";

        planche.choix.forEach(function (choix, i) {
            const label = document.createElement("label");
            label.className = "answer-option";

            const input = document.createElement("input");
            input.type = "radio";
            input.name = "reponse-planche-" + index;
            input.value = choix;
            input.id = "reponse-" + index + "-" + i;

            const span = document.createElement("span");
            span.textContent = choix;

            label.appendChild(input);
            label.appendChild(span);
            answersList.appendChild(label);
        });

        feedback.hidden = true;
        feedback.innerHTML = "";
        validateBtn.hidden = false;
        nextBtn.hidden = true;
        validateBtn.disabled = false;
    }

    validateBtn.addEventListener("click", function () {
        const selection = answersList.querySelector("input:checked");

        if (!selection) {
            feedback.hidden = false;
            feedback.innerHTML = "Veuillez sélectionner une réponse avant de continuer.";
            return;
        }

        const planche = planches[index];
        const reponse = selection.value;

        reponses[index] = reponse;

        const correspond = reponse === planche.reference;

        feedback.hidden = false;
        feedback.innerHTML =
            "<strong>Référence de cette planche :</strong><br>" +
            planche.explication +
            "<br><br>" +
            (correspond
                ? "Votre réponse correspond à la valeur de référence indiquée."
                : "Votre réponse est différente de la valeur de référence indiquée.");

        answersList.querySelectorAll("input").forEach(function (input) {
            input.disabled = true;
        });

        validateBtn.hidden = true;
        nextBtn.hidden = false;

        nextBtn.textContent =
            index === planches.length - 1
                ? "Voir le bilan final"
                : "Planche suivante";
    });

    nextBtn.addEventListener("click", function () {
        if (index < planches.length - 1) {
            index++;
            afficherPlanche();
        } else {
            afficherResultat();
        }
    });

    function afficherResultat() {
        questionArea.hidden = true;
        resultArea.hidden = false;

        const correspondances = reponses.filter(function (reponse, i) {
            return reponse === planches[i].reference;
        }).length;

        resultCount.textContent = reponses.length + " / 12";

        resultMessage.textContent =
            correspondances + " réponse(s) sur 12 correspondent aux valeurs " +
            "de référence présentées dans ce test. Ce décompte est uniquement " +
            "informatif : il ne permet pas de déterminer si vous êtes daltonien. " +
            "Un examen visuel réalisé par un professionnel est nécessaire " +
            "pour évaluer votre perception des couleurs.";
    }

    restartBtn.addEventListener("click", function () {
        index = 0;
        reponses = [];

        resultArea.hidden = true;
        questionArea.hidden = false;

        afficherPlanche();
    });

    afficherPlanche();

});

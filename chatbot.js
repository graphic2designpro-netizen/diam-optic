(function () {
    const whatsappNumber = "221778639897";
    const widget = document.createElement("section");
    widget.className = "diam-chatbot";
    widget.innerHTML = `
        <button class="diam-chatbot__toggle" type="button" aria-expanded="false" aria-controls="diam-chatbot-panel">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-11.3 6.46L4 19l1.04-4.1A7.5 7.5 0 1 1 20 11.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
            <span>Une question ?</span>
        </button>
        <section class="diam-chatbot__panel" id="diam-chatbot-panel" aria-label="Assistant DIAM OPTIC" hidden>
            <header class="diam-chatbot__header">
                <div>
                    <strong>Assistant DIAM OPTIC</strong>
                    <span>Réponses rapides · sans IA</span>
                </div>
                <button class="diam-chatbot__close" type="button" aria-label="Fermer l’assistant">×</button>
            </header>
            <div class="diam-chatbot__messages" role="log" aria-live="polite" aria-relevant="additions text"></div>
            <div class="diam-chatbot__quick" aria-label="Questions fréquentes">
                <button type="button" data-question="Quels sont vos horaires ?">Horaires</button>
                <button type="button" data-question="Quelles collections proposez-vous ?">Collections</button>
                <button type="button" data-question="Où trouver le test du daltonisme ?">Test de perception</button>
            </div>
            <form class="diam-chatbot__form">
                <label class="diam-chatbot__sr-only" for="diam-chatbot-input">Votre question</label>
                <input id="diam-chatbot-input" type="text" maxlength="400" autocomplete="off" placeholder="Écrivez votre question…" required>
                <button type="submit" aria-label="Envoyer la question">Envoyer</button>
            </form>
            <a class="diam-chatbot__whatsapp" href="https://wa.me/221778639897" target="_blank" rel="noopener noreferrer">
                Continuer sur WhatsApp
            </a>
            <p class="diam-chatbot__privacy">Vos questions restent dans cette page. WhatsApp ne s’ouvre que si vous cliquez sur le lien.</p>
        </section>`;

    document.body.appendChild(widget);

    const toggle = widget.querySelector(".diam-chatbot__toggle");
    const panel = widget.querySelector(".diam-chatbot__panel");
    const closeButton = widget.querySelector(".diam-chatbot__close");
    const messages = widget.querySelector(".diam-chatbot__messages");
    const form = widget.querySelector(".diam-chatbot__form");
    const input = widget.querySelector("#diam-chatbot-input");
    const quickQuestions = widget.querySelector(".diam-chatbot__quick");
    const whatsappLink = widget.querySelector(".diam-chatbot__whatsapp");

    function setOpen(isOpen) {
        panel.hidden = !isOpen;
        toggle.setAttribute("aria-expanded", String(isOpen));
        if (!isOpen) toggle.focus();
    }

    function addMessage(text, kind, action) {
        const message = document.createElement("div");
        message.className = "diam-chatbot__message diam-chatbot__message--" + kind;

        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        message.appendChild(paragraph);

        if (action) {
            const link = document.createElement("a");
            link.className = "diam-chatbot__action";
            link.href = action.href;
            link.textContent = action.label;
            if (action.external) {
                link.target = "_blank";
                link.rel = "noopener noreferrer";
            }
            message.appendChild(link);
        }

        messages.appendChild(message);
        messages.scrollTop = messages.scrollHeight;
    }

    function getAnswer(question) {
        const normalized = question
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9\s]/g, " ");

        if (/\b(prix|tarif\w*|paiement\w*|livraison\w*|ordonnance\w*|garantie\w*|reparation\w*|lentille\w*|disponibilite\w*)\b/.test(normalized)) {
            return {
                text: "Pour une information précise sur les prix, les disponibilités ou un service, contactez directement l’équipe.",
                action: { label: "Poser ma question sur WhatsApp", href: whatsappLink.href, external: true }
            };
        }
        if (/\b(horair\w*|heure\w*|ouvert\w*|ouvr\w*|ferm\w*|dimanche)\b/.test(normalized)) {
            return {
                text: "Les horaires affichés sur le site sont du lundi au samedi, de 8 h à 23 h, et le dimanche fermé. Ils peuvent varier selon la boutique : vérifiez avant de vous déplacer.",
                action: { label: "Voir les boutiques", href: "contact.html#contact-stores" }
            };
        }
        if (/\b(adresse\w*|boutique\w*|magasin\w*|localis\w*|situ\w*|trouv\w*)\b/.test(normalized)) {
            return {
                text: "DIAM OPTIC dispose de six boutiques à Dakar. Retrouvez leurs adresses et leurs numéros de téléphone sur la page Contact.",
                action: { label: "Adresses et téléphones", href: "contact.html#contact-stores" }
            };
        }
        if (/\b(collection\w*|lunette\w*|monture\w*|vue|solaire\w*|soleil\w*)\b/.test(normalized)) {
            return {
                text: "Découvrez les lunettes de vue et de soleil présentées dans nos collections.",
                action: { label: "Voir les collections", href: "collections.html" }
            };
        }
        if (/\b(daltonisme\w*|test\w*|couleur\w*|perception\w*)\b/.test(normalized)) {
            return {
                text: "Le test de perception des couleurs est indicatif et ne remplace pas un examen réalisé par un professionnel de santé.",
                action: { label: "Accéder au test", href: "test.html" }
            };
        }
        if (/\b(contact\w*|whatsapp|telephone\w*|appel\w*|humain\w*|conseiller\w*|rendez\s+vous|equipe\w*)\b/.test(normalized)) {
            return {
                text: "Vous pouvez joindre l’équipe directement sur WhatsApp. Votre message ne sera transmis qu’après votre validation dans WhatsApp.",
                action: { label: "Contacter DIAM OPTIC", href: whatsappLink.href, external: true }
            };
        }
        return {
            text: "Je ne trouve pas de réponse fiable dans cette FAQ. Vous pouvez transmettre votre question à l’équipe sur WhatsApp.",
            action: { label: "Demander à l’équipe sur WhatsApp", href: whatsappLink.href, external: true }
        };
    }

    function ask(question) {
        const cleanQuestion = question.trim();
        if (!cleanQuestion) return;

        addMessage(cleanQuestion, "user");
        const handoffMessage = "Bonjour, j’ai une question pour DIAM OPTIC : " + cleanQuestion;
        whatsappLink.href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(handoffMessage);
        quickQuestions.hidden = true;

        const answer = getAnswer(cleanQuestion);
        if (answer.action && answer.action.external) {
            answer.action.href = whatsappLink.href;
        }
        addMessage(answer.text, "assistant", answer.action);
    }

    toggle.addEventListener("click", function () {
        setOpen(panel.hidden);
    });

    closeButton.addEventListener("click", function () {
        setOpen(false);
    });

    widget.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !panel.hidden) setOpen(false);
    });

    quickQuestions.addEventListener("click", function (event) {
        const button = event.target.closest("button[data-question]");
        if (button) ask(button.dataset.question);
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        ask(input.value);
        input.value = "";
    });

    addMessage(
        "Bonjour ! Je peux vous renseigner sur les boutiques, les horaires, les collections et le test de perception des couleurs.",
        "assistant"
    );
})();

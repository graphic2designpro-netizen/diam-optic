(function () {
    const form = document.getElementById("diam-contact-form");
    const status = document.getElementById("contact-form-status");

    if (!form || !status) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const values = {
            firstName: document.getElementById("contact-firstname").value.trim(),
            lastName: document.getElementById("contact-lastname").value.trim(),
            email: document.getElementById("contact-email").value.trim(),
            phone: document.getElementById("contact-phone").value.trim(),
            subject: document.getElementById("contact-subject").value,
            message: document.getElementById("contact-message").value.trim()
        };

        const message = [
            "Bonjour DIAM OPTIC,",
            "",
            "Nom : " + values.firstName + " " + values.lastName,
            "E-mail : " + values.email,
            values.phone ? "Téléphone : " + values.phone : "",
            "Sujet : " + values.subject,
            "",
            values.message
        ].filter(Boolean).join("\n");
        const whatsappUrl = "https://wa.me/221778639897?text=" + encodeURIComponent(message);

        status.replaceChildren();
        status.appendChild(document.createTextNode(
            "Votre message est prêt. Vérifiez-le puis appuyez sur Envoyer dans WhatsApp. Si WhatsApp ne s’ouvre pas, "
        ));

        const link = document.createElement("a");
        link.href = whatsappUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "ouvrez WhatsApp avec votre message prérempli";
        status.appendChild(link);
        status.hidden = false;

        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
})();

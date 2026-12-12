/* =========================================================
   External JavaScript - Mashael Almojally CV

   Contents
    1. Start-up
    2. Footer year
    3. Save CV as PDF
    4. Contact form: validation and pre-filled email
    5. Certificate viewer: full-size images
   ========================================================= */

/* ---------- 1. Start-up: run each feature once the page has loaded ---------- */
document.addEventListener("DOMContentLoaded", function () {
    setFooterYear();
    setUpPrintButton();
    setUpContactForm();
    setUpCertificateViewer();
});

/* ---------- 2. Footer year ---------- */
function setFooterYear() {
    var yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}

/* ---------- 3. Save CV as PDF ---------- */
function setUpPrintButton() {
    var button = document.getElementById("print-button");
    if (!button) {
        return;
    }

    // The print dialog offers "Save as PDF";
    // the @media print rules in style.css give the clean CV layout.
    button.addEventListener("click", function () {
        window.print();
    });
}

/* ---------- 4. Contact form ---------- */
function setUpContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) {
        return;
    }

    var nameInput = document.getElementById("cf-name");
    var emailInput = document.getElementById("cf-email");
    var subjectSelect = document.getElementById("cf-subject");
    var messageInput = document.getElementById("cf-message");
    var status = document.getElementById("form-status");
    var checkedInputs = [nameInput, emailInput, messageInput];
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    // Show (or clear, when text is "") the error message under a field
    function showError(input, text) {
        var errorSpan = document.getElementById(input.id + "-error");
        var hasError = text !== "";

        input.parentNode.classList.toggle("has-error", hasError);
        input.setAttribute("aria-invalid", hasError ? "true" : "false");
        if (errorSpan) {
            errorSpan.textContent = text;
        }
    }

    // Check every field; return the first invalid field, or null
    function validate() {
        var firstInvalid = null;

        if (nameInput.value.trim().length < 2) {
            showError(nameInput, "Enter your name.");
            firstInvalid = firstInvalid || nameInput;
        } else {
            showError(nameInput, "");
        }

        if (!emailPattern.test(emailInput.value.trim())) {
            showError(emailInput, "Enter a valid email address, such as name@example.com.");
            firstInvalid = firstInvalid || emailInput;
        } else {
            showError(emailInput, "");
        }

        if (messageInput.value.trim().length < 10) {
            showError(messageInput, "Write a message of at least 10 characters.");
            firstInvalid = firstInvalid || messageInput;
        } else {
            showError(messageInput, "");
        }

        return firstInvalid;
    }

    function setStatus(text, isError) {
        status.textContent = text;
        status.classList.toggle("is-error", isError);
    }

    // Clear a field's error as soon as the visitor edits it
    for (var i = 0; i < checkedInputs.length; i++) {
        checkedInputs[i].addEventListener("input", function () {
            showError(this, "");
            setStatus("", false);
        });
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        var firstInvalid = validate();
        if (firstInvalid) {
            setStatus("", false);
            firstInvalid.focus();
            return;
        }

        var recipient = form.getAttribute("data-recipient");
        if (!recipient) {
            setStatus("The contact email address has not been set yet.", true);
            return;
        }

        var visitorName = nameInput.value.trim();
        var subject = subjectSelect.value + " - from " + visitorName;
        var body =
            "Hello Mashael,\n\n" +
            messageInput.value.trim() + "\n\n" +
            "Best regards,\n" +
            visitorName + "\n" +
            emailInput.value.trim();

        // Open the visitor's email app with everything filled in
        window.location.href = "mailto:" + recipient +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(body);

        setStatus("Your email app should now open with the message ready to send. " +
            "If it does not, write directly to " + recipient + ".", false);
    });

    form.addEventListener("reset", function () {
        for (var j = 0; j < checkedInputs.length; j++) {
            showError(checkedInputs[j], "");
        }
        setStatus("", false);
    });
}

/* ---------- 5. Certificate viewer ---------- */
function setUpCertificateViewer() {
    var thumbs = document.querySelectorAll(".certificate-thumb");
    var viewer = document.getElementById("viewer");
    if (thumbs.length === 0 || !viewer) {
        return;
    }

    var content = document.getElementById("viewer-content");
    var caption = document.getElementById("viewer-caption");
    var closeButton = document.getElementById("viewer-close");
    var prevButton = document.getElementById("viewer-prev");
    var nextButton = document.getElementById("viewer-next");
    var currentIndex = 0;
    var lastFocused = null;

    // Create the full-size image once and place it above the caption
    var image = document.createElement("img");
    image.id = "viewer-image";
    content.insertBefore(image, caption);

    // Previous/next buttons only make sense with two or more certificates
    var hasSeveral = thumbs.length > 1;
    prevButton.hidden = !hasSeveral;
    nextButton.hidden = !hasSeveral;

    function show(index) {
        currentIndex = (index + thumbs.length) % thumbs.length;
        var thumb = thumbs[currentIndex];

        image.src = thumb.getAttribute("data-full");
        image.alt = thumb.querySelector("img").alt;
        caption.textContent = thumb.getAttribute("data-caption") +
            (hasSeveral ? "  (" + (currentIndex + 1) + " of " + thumbs.length + ")" : "");
    }

    function open(index) {
        lastFocused = document.activeElement;
        show(index);
        viewer.hidden = false;
        document.body.classList.add("viewer-open");
        closeButton.focus();
    }

    function close() {
        viewer.hidden = true;
        document.body.classList.remove("viewer-open");
        image.removeAttribute("src");
        if (lastFocused) {
            lastFocused.focus();
        }
    }

    // Each thumbnail opens the viewer at its own position
    for (var i = 0; i < thumbs.length; i++) {
        thumbs[i].setAttribute("data-index", i);
        thumbs[i].addEventListener("click", function () {
            open(Number(this.getAttribute("data-index")));
        });
    }

    closeButton.addEventListener("click", close);
    prevButton.addEventListener("click", function () { show(currentIndex - 1); });
    nextButton.addEventListener("click", function () { show(currentIndex + 1); });

    // A click on the dark background (not the image) closes the viewer
    viewer.addEventListener("click", function (event) {
        if (event.target === viewer) {
            close();
        }
    });

    // Keyboard: Esc closes, arrows move, Tab stays inside the viewer
    document.addEventListener("keydown", function (event) {
        if (viewer.hidden) {
            return;
        }

        if (event.key === "Escape") {
            close();
        } else if (event.key === "ArrowLeft" && hasSeveral) {
            show(currentIndex - 1);
        } else if (event.key === "ArrowRight" && hasSeveral) {
            show(currentIndex + 1);
        } else if (event.key === "Tab") {
            var focusable = hasSeveral ? [closeButton, prevButton, nextButton] : [closeButton];
            var position = focusable.indexOf(document.activeElement);
            var step = event.shiftKey ? -1 : 1;

            event.preventDefault();
            focusable[(position + step + focusable.length) % focusable.length].focus();
        }
    });
}

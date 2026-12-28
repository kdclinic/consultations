(function () {
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.querySelector("#appointment-form");
  if (!form) return;

  const preview = document.querySelector("#request-preview");
  const message = document.querySelector("#request-message");
  const whatsappLink = document.querySelector("#whatsapp-link");
  const editButton = document.querySelector("#edit-request");
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .split("T")[0];
  const dateInput = document.querySelector("#date-preference");
  if (dateInput) dateInput.min = localToday;

  function setError(field, messageText, errorId) {
    const error = document.querySelector(`#${errorId || `${field.id}-error`}`);
    field.setAttribute("aria-invalid", "true");
    if (error) error.textContent = messageText;
  }

  function clearErrors() {
    form.querySelectorAll("[aria-invalid]").forEach((field) => {
      field.removeAttribute("aria-invalid");
    });
    form.querySelectorAll(".field-error").forEach((error) => {
      error.textContent = "";
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors();

    const fullName = form.elements.fullName;
    const mobile = form.elements.mobile;
    const consultation = form.elements.consultation;
    const date = form.elements.date;
    const consent = form.elements.consent;
    let valid = true;

    if (fullName.value.trim().length < 2) {
      setError(fullName, "Please enter your full name.", "name-error");
      valid = false;
    }
    const digits = mobile.value.replace(/\D/g, "");
    if (digits.length < 10) {
      setError(mobile, "Please enter a valid mobile number.");
      valid = false;
    }
    if (!consultation.value) {
      setError(consultation, "Please choose a consultation type.");
      valid = false;
    }
    if (!date.value) {
      setError(date, "Please choose a date preference.");
      valid = false;
    } else if (date.value < localToday) {
      setError(date, "Please choose today or a future date.");
      valid = false;
    }
    if (!consent.checked) {
      setError(consent, "Please confirm your WhatsApp consent.", "consent-error");
      valid = false;
    }

    if (!valid) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const lines = [
      "Hello G.One Care Hospitals,",
      `I would like to request: ${consultation.value}.`,
      `Name: ${fullName.value.trim()}`,
      `Mobile: ${mobile.value.trim()}`,
      `Preferred date: ${date.value}`,
      "Please confirm availability and fee guidance.",
      "I consent to this WhatsApp appointment request."
    ];
    message.textContent = lines.join("\n");
    whatsappLink.href = `https://wa.me/919634018094?text=${encodeURIComponent(lines.join("\n"))}`;
    form.hidden = true;
    preview.hidden = false;
    preview.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  editButton?.addEventListener("click", () => {
    preview.hidden = true;
    form.hidden = false;
    form.querySelector("input")?.focus();
  });
})();

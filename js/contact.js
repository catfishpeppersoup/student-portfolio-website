(function () {
  "use strict";

  const contactForm = document.getElementById("contact-form");
  if (!contactForm) return;

  const formFields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    phone: document.getElementById("phone"),
    message: document.getElementById("message"),
  };
  const statusElement = document.getElementById("form-status");

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_PATTERN = /^[0-9]{7,15}$/;

  function validateField(fieldName) {
    const fieldValue = formFields[fieldName].value.trim();

    if (!fieldValue) {
      return "This field cannot be empty.";
    }
    if (fieldName === "email" && !EMAIL_PATTERN.test(fieldValue)) {
      return "Please enter a valid email address (e.g. name@example.com).";
    }
    if (fieldName === "phone" && !PHONE_PATTERN.test(fieldValue)) {
      return "Phone number must contain digits only (7–15 digits).";
    }
    return "";
  }

  function showFieldResult(fieldName, errorMessage) {
    const fieldElement = formFields[fieldName];
    const fieldWrapper = fieldElement.closest(".form-field");
    const errorElement = fieldWrapper.querySelector(".error-msg");
    fieldWrapper.classList.remove("valid", "invalid");
    if (errorMessage) {
      fieldWrapper.classList.add("invalid");
      errorElement.textContent = errorMessage;
      fieldElement.setAttribute("aria-invalid", "true");
    } else {
      fieldWrapper.classList.add("valid");
      errorElement.textContent = "";
      fieldElement.setAttribute("aria-invalid", "false");
    }
  }

  Object.keys(formFields).forEach(function (fieldName) {
    formFields[fieldName].addEventListener("blur", function () {
      showFieldResult(fieldName, validateField(fieldName));
    });
    formFields[fieldName].addEventListener("input", function () {
      if (
        formFields[fieldName]
          .closest(".form-field")
          .classList.contains("invalid")
      ) {
        showFieldResult(fieldName, validateField(fieldName));
      }
    });
  });

  contactForm.addEventListener("submit", function (submitEvent) {
    submitEvent.preventDefault();
    let firstInvalidField = null;
    let allFieldsValid = true;

    Object.keys(formFields).forEach(function (fieldName) {
      const errorMessage = validateField(fieldName);
      showFieldResult(fieldName, errorMessage);
      if (errorMessage) {
        allFieldsValid = false;
        if (!firstInvalidField) firstInvalidField = formFields[fieldName];
      }
    });

    if (!allFieldsValid) {
      statusElement.className = "form-status";
      statusElement.textContent = "";
      if (firstInvalidField) firstInvalidField.focus();
      return;
    }

    statusElement.className = "form-status success";
    statusElement.textContent =
      "✓ Thanks, " +
      formFields.name.value.trim() +
      "! Your message has been sent.";
    contactForm.reset();
    Object.keys(formFields).forEach(function (fieldName) {
      formFields[fieldName]
        .closest(".form-field")
        .classList.remove("valid", "invalid");
    });
  });
})();

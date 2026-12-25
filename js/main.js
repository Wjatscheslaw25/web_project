document.addEventListener("DOMContentLoaded", function () {
  var burgerBtn = document.getElementById("burger-btn");
  var mobileMenu = document.getElementById("mobile-menu");

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener("click", function () {
      var expanded = burgerBtn.getAttribute("aria-expanded") === "true";
      burgerBtn.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });
  }

  var accButtons = document.querySelectorAll(".mobile-acc__btn");
  accButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var panel = btn.nextElementSibling;
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      if (panel) {
        panel.hidden = expanded;
      }
    });
  });

  var reviews = [
    {
      quote: "«Команда оперативно решила задачу с оптимизацией запросов и настроила регулярные бэкапы. Сайт работает стабильно.»",
      author: "Сергей Воробьёв, руководитель отдела разработки"
    },
    {
      quote: "«Перенесли проект на новый сервер без простоя и помогли привести в порядок модули интеграции.»",
      author: "Анна Морозова, продакт-менеджер"
    },
    {
      quote: "«Прозрачная оценка часов и быстрая реакция по SLA — удобно для постоянного сопровождения.»",
      author: "Дмитрий Соколов, коммерческий директор"
    }
  ];
  var reviewIndex = 0;
  var reviewText = document.getElementById("review-text");
  var reviewAuthor = document.getElementById("review-author");
  var reviewCounter = document.getElementById("review-counter");
  var prevBtn = document.getElementById("prev-review");
  var nextBtn = document.getElementById("next-review");

  function renderReview() {
    if (!reviewText || !reviewAuthor || !reviewCounter) {
      return;
    }
    var item = reviews[reviewIndex];
    reviewText.textContent = item.quote;
    reviewAuthor.textContent = item.author;
    reviewCounter.textContent = "0" + (reviewIndex + 1) + " / 0" + reviews.length;
  }
  renderReview();

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      reviewIndex = (reviewIndex - 1 + reviews.length) % reviews.length;
      renderReview();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      reviewIndex = (reviewIndex + 1) % reviews.length;
      renderReview();
    });
  }

  var form = document.getElementById("contact-form");
  var submitBtn = document.getElementById("submit-btn");
  var statusEl = document.getElementById("form-status");
  var FORM_ENDPOINT = "https://formcarry.com/s/gLxDSJ3_Net";

  function sanitizePhone(value) {
    var trimmed = value.trim();
    var hasLeadingPlus = trimmed.charAt(0) === "+";
    var digitsOnly = trimmed.replace(/\D/g, "");
    return hasLeadingPlus ? "+" + digitsOnly : digitsOnly;
  }

  function sanitizeName(value) {
    return value.replace(/[^A-Za-zА-Яа-яЁё\s-]/g, "");
  }

  function isValidPhone(value) {
    var digits = value.replace(/\D/g, "");
    return /^\+?[0-9]{10,15}$/.test(value) && digits.length >= 10 && digits.length <= 15;
  }

  function isValidName(value) {
    return /^[A-Za-zА-Яа-яЁё][A-Za-zА-Яа-яЁё\s-]{1,59}$/.test(value.trim());
  }

  function isValidEmail(value) {
    return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value.trim());
  }

  function setFieldInvalid(field, invalid) {
    if (!field) {
      return;
    }
    if (invalid) {
      field.classList.add("is-invalid");
    } else {
      field.classList.remove("is-invalid");
    }
  }

  if (form && submitBtn && statusEl) {
    var nameInput = form.elements.name;
    var phoneInput = form.elements.phone;
    var emailInput = form.elements.email;
    var consentInput = form.elements.consent;

    nameInput.addEventListener("input", function () {
      var filtered = sanitizeName(nameInput.value);
      if (nameInput.value !== filtered) {
        nameInput.value = filtered;
      }
      setFieldInvalid(nameInput, false);
    });

    phoneInput.addEventListener("input", function () {
      var filtered = sanitizePhone(phoneInput.value);
      if (phoneInput.value !== filtered) {
        phoneInput.value = filtered;
      }
      setFieldInvalid(phoneInput, false);
    });

    emailInput.addEventListener("input", function () {
      setFieldInvalid(emailInput, false);
    });

    consentInput.addEventListener("change", function () {
      setFieldInvalid(consentInput, false);
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = nameInput.value.trim();
      var phone = sanitizePhone(phoneInput.value.trim());
      var email = emailInput.value.trim();
      var consent = consentInput.checked;

      phoneInput.value = phone;

      var nameOk = isValidName(name);
      var phoneOk = isValidPhone(phone);
      var emailOk = isValidEmail(email);
      var consentOk = Boolean(consent);

      setFieldInvalid(nameInput, !nameOk);
      setFieldInvalid(phoneInput, !phoneOk);
      setFieldInvalid(emailInput, !emailOk);
      setFieldInvalid(consentInput, !consentOk);

      var errors = [];
      var firstInvalid = null;

      if (!nameOk) {
        errors.push("имя (от 2 букв, пробел или дефис)");
        firstInvalid = firstInvalid || nameInput;
      }
      if (!phoneOk) {
        errors.push("телефон (10–15 цифр, необязательный + в начале, например 89783168530)");
        firstInvalid = firstInvalid || phoneInput;
      }
      if (!emailOk) {
        errors.push("e-mail (например name@domain.ru)");
        firstInvalid = firstInvalid || emailInput;
      }
      if (!consentOk) {
        errors.push("согласие на обработку персональных данных");
        firstInvalid = firstInvalid || consentInput;
      }

      if (errors.length > 0) {
        statusEl.textContent = "Проверьте поля: " + errors.join("; ") + ".";
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Отправка...";
      statusEl.textContent = "";

      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: name,
          phone: phone,
          email: email,
          message: form.elements.message.value.trim()
        })
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error("Network error");
          }
          statusEl.textContent = "Заявка отправлена. Мы свяжемся с вами в ближайшее время.";
          form.reset();
          setFieldInvalid(nameInput, false);
          setFieldInvalid(phoneInput, false);
          setFieldInvalid(emailInput, false);
          setFieldInvalid(consentInput, false);
        })
        .catch(function () {
          statusEl.textContent = "Не удалось отправить форму. Попробуйте отправить ещё раз.";
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = "Связь с нами";
        });
    });
  }
});

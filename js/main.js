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
  var FORM_ENDPOINT = "https://formcarry.com/s/YOUR_FORM_ID";

  if (form && submitBtn && statusEl) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = form.elements.name.value.trim();
      var phone = form.elements.phone.value.trim();
      var email = form.elements.email.value.trim();
      var consent = form.elements.consent.checked;

      if (!name || !phone || !email || !consent) {
        statusEl.textContent = "Заполните обязательные поля и подтвердите согласие.";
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

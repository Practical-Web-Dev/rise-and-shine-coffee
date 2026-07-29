//Enable progressive enhancement styles
const documentElement = document.documentElement;
documentElement.classList.add("js-enabled");

//DOM Elements
const mobileMenuButton = document.querySelector(".mobile-menu-button");
const navMenuContainer = document.querySelector(".nav-menu-container");
const navLinks = document.querySelectorAll(".nav-link");
const faqButtons = document.querySelectorAll(".faq-button");
const newsletterForms = document.querySelectorAll(".newsletter-form");
const revealElements = document.querySelectorAll(".reveal-content");
const currentYear = document.querySelector("#current-year");
const amazonLinks = document.querySelectorAll(".amazon-link");

/* 




Mobile Navigation




*/

function openMobileMenu() {
  if (!mobileMenuButton || !navMenuContainer) {
    return;
  }

  mobileMenuButton.classList.add("is-open");
  navMenuContainer.classList.add("is-open");
  mobileMenuButton.setAttribute("aria-expanded", "true");
  document.body.classList.add("menu-open");
}

function closeMobileMenu() {
  if (!mobileMenuButton || !navMenuContainer) {
    return;
  }

  mobileMenuButton.classList.remove("is-open");
  navMenuContainer.classList.remove("is-open");
  mobileMenuButton.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

function toggleMobileMenu() {
  if (!mobileMenuButton) {
    return;
  }

  if (mobileMenuButton.getAttribute("aria-expanded") === "true") {
    closeMobileMenu();
  } else {
    openMobileMenu();
  }
}

if (mobileMenuButton && navMenuContainer) {
  mobileMenuButton.addEventListener("click", function () {
    toggleMobileMenu();
  });

  navMenuContainer.addEventListener("click", function (event) {
    const clickedLink = event.target.closest("a");

    if (clickedLink) {
      closeMobileMenu();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 1024) {
      closeMobileMenu();
    }
  });
}

/* 




FAQ Accordion




*/

function closeFaqItem(button) {
  const answerId = button.getAttribute("aria-controls");
  const answer = document.getElementById(answerId);

  button.setAttribute("aria-expanded", "false");

  if (answer) {
    answer.hidden = true;
  }
}

function openFaqItem(button) {
  const answerId = button.getAttribute("aria-controls");
  const answer = document.getElementById(answerId);

  button.setAttribute("aria-expanded", "true");

  if (answer) {
    answer.hidden = false;
  }
}

faqButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const isOpen = button.getAttribute("aria-expanded") === "true";

    faqButtons.forEach(function (otherButton) {
      closeFaqItem(otherButton);
    });

    if (!isOpen) {
      openFaqItem(button);
    }
  });
});

/* 




Newsletter Form Demo




*/

function showFormMessage(form, message, className) {
  const messageElement = form.querySelector(".form-message");

  if (!messageElement) {
    return;
  }

  messageElement.classList.remove("success-message", "error-message");
  messageElement.classList.add(className);
  messageElement.textContent = message;
}

newsletterForms.forEach(function (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const emailInput = form.querySelector('input[type="email"]');

    if (!emailInput || emailInput.value.trim() === "") {
      showFormMessage(form, "Enter an email address to test the form.", "error-message");

      if (emailInput) {
        emailInput.focus();
      }

      return;
    }

    if (!emailInput.checkValidity()) {
      showFormMessage(form, "Enter a valid email address.", "error-message");
      emailInput.focus();
      return;
    }

    showFormMessage(
      form,
      "Demo complete. Connect this form to your email platform before publishing.",
      "success-message"
    );

    form.reset();
  });
});

/* 




Scroll Reveal




*/

function revealAllElements() {
  revealElements.forEach(function (element) {
    element.classList.add("is-visible");
  });
}

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: .12
  });

  revealElements.forEach(function (element) {
    revealObserver.observe(element);
  });
} else {
  revealAllElements();
}

/* 




Navigation Highlight




*/

function updateActiveNavigation() {
  const sections = document.querySelectorAll("main section[id]");
  let currentSection = "";

  sections.forEach(function (section) {
    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(function (link) {
    const href = link.getAttribute("href");
    link.classList.remove("active-link");

    if (href === "#" + currentSection) {
      link.classList.add("active-link");
    }
  });
}

window.addEventListener("scroll", function () {
  updateActiveNavigation();
}, {
  passive: true
});

/* 




Placeholder Link Warning




*/

amazonLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    const href = link.getAttribute("href");

    if (href && href.indexOf("REPLACE_WITH_ASIN") !== -1) {
      event.preventDefault();
      window.alert("Replace the placeholder Amazon URL with the final product listing before publishing.");
    }
  });
});

/* 




Footer Year




*/

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

updateActiveNavigation();

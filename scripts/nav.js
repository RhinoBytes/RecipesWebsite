document.addEventListener('DOMContentLoaded', function() {
  // Mobile nav toggle
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const userActions = document.querySelector(".user-actions");
  const searchContainer = document.querySelector(".search-container");
  const mobileAuthLinks = document.querySelector(".mobile-auth-links");

  navToggle.addEventListener("click", function() {
    navLinks.classList.toggle("nav-open");
    userActions.classList.toggle("nav-open");
    searchContainer.classList.toggle("nav-open");
    mobileAuthLinks.classList.toggle("nav-open");
    navToggle.classList.toggle("active");
  });

  // Dropdown functionality
  const dropdownToggle = document.querySelector(".dropdown-toggle");
  const dropdownMenu = document.querySelector(".dropdown-menu");

  if (dropdownToggle && dropdownMenu) {
    // Handle dropdown on click (for mobile)
    dropdownToggle.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      dropdownMenu.classList.toggle("show");
    });

    // Close dropdown when clicking outside
    document.addEventListener("click", function(e) {
      if (!e.target.closest(".dropdown")) {
        dropdownMenu.classList.remove("show");
      }
    });
  }

  // Header scroll effect
  window.addEventListener("scroll", function() {
    const header = document.querySelector(".header");
    if (window.scrollY > 100) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
});
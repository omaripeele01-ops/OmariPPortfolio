/*
Author: Omari Peele
File Name: script.js
Date: 12/01/2026
*/

document.addEventListener("DOMContentLoaded", function () {
    const hamburgerBtn = document.getElementById("hamburger-btn");
    const navLinks = document.getElementById("nav-links");

    if (hamburgerBtn && navLinks) {
        hamburgerBtn.addEventListener("click", function () {
            navLinks.classList.toggle("show-menu");

            // Update accessibility state and toggle icon between hamburger (☰) and close (✕)
            const isExpanded = navLinks.classList.contains("show-menu");
            hamburgerBtn.setAttribute("aria-expanded", isExpanded);
            hamburgerBtn.innerHTML = isExpanded ? "&#10005;" : "&#9776;";
        });
    }
});
/*
    Author: Omari Peele
    File Name: script.js
    Date: 11/10/2026
*/

document.addEventListener("DOMContentLoaded", function () {
    const hamburgerBtn = document.getElementById("hamburger-btn");
    const navLinks = document.getElementById("nav-links");

    // Exit safely if navigation elements aren't on the page
    if (!hamburgerBtn || !navLinks) {
        return;
    }

    // Helper to open or close the mobile menu
    function setMenuState(isOpen) {
        navLinks.classList.toggle("show-menu", isOpen);
        hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
        hamburgerBtn.innerHTML = isOpen ? "&#10005;" : "&#9776;";
    }

    // Toggle menu when hamburger button is clicked
    hamburgerBtn.addEventListener("click", function () {
        const isCurrentlyOpen = navLinks.classList.contains("show-menu");
        setMenuState(!isCurrentlyOpen);
    });

    // Close menu when a navigation link is clicked
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            setMenuState(false);
        });
    });

    // Close menu when pressing Escape
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && navLinks.classList.contains("show-menu")) {
            setMenuState(false);
            hamburgerBtn.focus();
        }
    });

    // Reset menu if resized back to desktop width
    window.addEventListener("resize", function () {
        if (window.innerWidth > 900 && navLinks.classList.contains("show-menu")) {
            setMenuState(false);
        }
    });
});
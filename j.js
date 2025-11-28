// Wait for the DOM to be fully loaded before running scripts
document.addEventListener('DOMContentLoaded', () => {

    /**
     * --------------------------------------
     * ICON INJECTION
     * --------------------------------------
     * This section dynamically loads icons from a central object.
     */

    // 1. Define the web links for all icons
    // Using Heroicons (outline) for academics and SimpleIcons for social
    const iconLinks = {
        // Academic Icons
        book: 'https://cdn.jsdelivr.net/npm/heroicons/outline/book-open.svg',
        computer: 'https://cdn.jsdelivr.net/npm/heroicons/outline/computer-desktop.svg',
        science: 'https://cdn.jsdelivr.net/npm/heroicons/outline/beaker.svg',
        
        // Social Icons (using 'ffffff' for white to look good on the dark footer)
        facebook: 'https://cdn.simpleicons.org/facebook/ffffff',
        twitter: 'https://cdn.simpleicons.org/twitter/ffffff',
        instagram: 'https://cdn.simpleicons.org/instagram/ffffff'
    };

    // 2. Select all elements that need an icon
    const iconPlaceholders = document.querySelectorAll('[data-icon]');

    // 3. Loop through each placeholder and inject the icon
    iconPlaceholders.forEach(el => {
        const iconName = el.dataset.icon;
        const iconUrl = iconLinks[iconName];

        if (iconUrl) {
            // Create a new <img> element
            const img = document.createElement('img');
            img.src = iconUrl;
            img.alt = `${iconName} icon`;
            img.classList.add('dynamic-icon');
            
            // Append the <img> to the placeholder span
            el.appendChild(img);
        } else {
            console.warn(`Icon not found in iconLinks: ${iconName}`);
        }
    });


    /**
     * --------------------------------------
     * MOBILE NAVIGATION TOGGLE
     * --------------------------------------
     * This section controls the opening and closing of the mobile menu.
     */

    // 1. Select the hamburger button and the navigation menu
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    // 2. Add a click event listener to the hamburger
    hamburger.addEventListener('click', () => {
        // Toggle the 'nav-active' class on both the menu and the hamburger
        navMenu.classList.toggle('nav-active');
        hamburger.classList.toggle('nav-active');
    });

});
/**
 * NO PLAN ROUTE — App Module
 * Shared utilities: toast, greeting, PWA registration
 */

(function() {
    'use strict';

    // Toast notification
    window.showToast = function(message, duration) {
        duration = duration || 3000;
        let toast = document.querySelector('.toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'toast';
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), duration);
    };

    // Time-aware greeting
    window.getGreeting = function() {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good morning';
        if (hour < 18) return 'Good afternoon';
        return 'Good evening';
    };

    // Active nav highlight
    window.highlightNav = function() {
        const path = window.location.pathname;
        document.querySelectorAll('.bottom-nav__item').forEach(item => {
            const href = item.getAttribute('href');
            item.classList.toggle('active', href === path || (path === '/' && href === '/'));
        });
    };

    // Smooth page transitions for SPA-like feel
    window.navigateTo = function(url) {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.15s ease';
        setTimeout(() => {
            window.location.href = url;
        }, 150);
    };

    // Restore opacity on page load
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
    window.addEventListener('load', () => {
        document.body.style.opacity = '1';
        highlightNav();
    });

    // Register service worker
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js').catch(() => {});
        });
    }

})();

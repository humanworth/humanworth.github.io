document.addEventListener('DOMContentLoaded', function () {
    var navbar = document.getElementById('navbar');
    var toggle = document.getElementById('nav-toggle');
    var menu = document.getElementById('nav-menu');

    // Mobile menu
    if (toggle && menu) {
        toggle.addEventListener('click', function (e) {
            e.stopPropagation();
            toggle.classList.toggle('active');
            menu.classList.toggle('active');
        });
        document.addEventListener('click', function (e) {
            if (!menu.contains(e.target)) {
                toggle.classList.remove('active');
                menu.classList.remove('active');
            }
        });
    }

    // Navbar shadow on scroll
    function onScroll() { if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 20); }
    window.addEventListener('scroll', onScroll);
    onScroll();

    // Abstract toggles
    document.querySelectorAll('.pub-abs-btn').forEach(function (btn) {
        var label = btn.textContent;
        btn.addEventListener('click', function () {
            var box = btn.closest('.publication').querySelector('.pub-abstract');
            box.classList.toggle('hidden');
            btn.textContent = box.classList.contains('hidden') ? label : label + ' \u25B2';
        });
    });

    // Fade-in on scroll
    if ('IntersectionObserver' in window) {
        var obs = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (en.isIntersecting) { en.target.classList.add('visible'); obs.unobserve(en.target); }
            });
        }, { threshold: 0.08 });
        document.querySelectorAll('.publication, .entry, .news-box').forEach(function (el) {
            el.classList.add('animate-on-scroll');
            obs.observe(el);
        });
    }

    // Footer year
    var y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
});

// Follows the device setting; the switch overrides it for this browser.
(function () {
    var KEY = 'vereinshafen-theme';
    var root = document.documentElement;
    var system = window.matchMedia('(prefers-color-scheme: dark)');
    root.classList.add('js');
    try {
        var value = localStorage.getItem(KEY);
        if (value === 'light' || value === 'dark') {
            root.setAttribute('data-theme', value);
        }
    } catch (e) {
        // storage blocked: the device setting applies
    }
    document.addEventListener('click', function (event) {
        if (!event.target.closest('[data-theme-toggle]')) {
            return;
        }
        var current = root.getAttribute('data-theme') || (system.matches ? 'dark' : 'light');
        var next = current === 'dark' ? 'light' : 'dark';
        try {
            localStorage.setItem(KEY, next);
        } catch (e) {
            // the choice lasts until the page is left
        }
        root.setAttribute('data-theme', next);
    });
})();

// A native dialog adds keyboard dismissal and focus handling. The original
// photo link still works without JavaScript or dialog support.
const lightbox = document.querySelector('#lightbox');
const photo = document.querySelector('#lightbox-img');

if (lightbox && photo && typeof lightbox.showModal === 'function') {
    let trigger;

    document.querySelectorAll('.photo-link').forEach(link => {
        link.addEventListener('click', event => {
            if (event.button !== 0 || event.metaKey || event.ctrlKey ||
                event.shiftKey || event.altKey) return;

            event.preventDefault();
            trigger = link;
            photo.src = link.href;
            photo.alt = link.querySelector('img').alt;
            lightbox.showModal();
        });
    });

    lightbox.addEventListener('click', event => {
        if (event.target === lightbox) lightbox.close();
    });

    lightbox.addEventListener('close', () => {
        photo.removeAttribute('src');
        trigger?.focus();
    });
}

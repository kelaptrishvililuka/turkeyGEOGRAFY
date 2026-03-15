document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.querySelector('.overlay').style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        });

        item.addEventListener('click', () => {
            item.classList.toggle('zoomed');

            galleryItems.forEach(other => {
                if (other !== item) {
                    other.style.opacity = item.classList.contains('zoomed') ? '0.5' : '1';
                    other.style.transition = 'opacity 0.5s ease';
                }
            });
        });
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.gallery-item')) {
            galleryItems.forEach(item => {
                item.classList.remove('zoomed');
                item.style.opacity = '1';
            });
        }
    });
});
// 1. Шапка меняет тень при скролле
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
    } else {
        header.style.boxShadow = 'none';
    }
});

// 2. Форма не перезагружает страницу
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.querySelector('.contact-form .btn');
    btn.textContent = '✅ Заявка отправлена!';
    btn.style.backgroundColor = '#16a34a';
    btn.style.borderColor = '#16a34a';
    setTimeout(() => {
        btn.textContent = 'Отправить заявку';
        btn.style.backgroundColor = '';
        btn.style.borderColor = '';
        e.target.reset();
    }, 3000);
});

const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.2
});

sections.forEach(section => {
    observer.observe(section);
});
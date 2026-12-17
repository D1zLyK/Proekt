document.addEventListener('DOMContentLoaded', () => {

    const burger = document.querySelector('.burger');
    const navbar = document.querySelector('.navbar');

    if (burger && navbar) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            navbar.classList.toggle('active');
        });

        navbar.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                burger.classList.remove('active');
                navbar.classList.remove('active');
            });
        });
    }

    const reviewsGrid = document.querySelector('.reviews-grid');
    const prevBtn = document.querySelector('.prev-arrow');
    const nextBtn = document.querySelector('.next-arrow');

    if (reviewsGrid && prevBtn && nextBtn) {
        const reviews = Array.from(reviewsGrid.children);
        let current = 0;

        const extraReviews = [
            {
                img: 'img/Woman.png',
                name: 'Анна Смирнова',
                text: 'Отличный сервис! Машину подогнали прямо к аэропорту, всё чисто и готово к поездке.'
            },
            {
                img: 'img/Man.png',
                name: 'Дмитрий Иванов',
                text: 'Брал SUV на выходные — всё понравилось. Цены прозрачные, страховка включена.'
            }
        ];

        extraReviews.forEach(r => {
            const card = document.createElement('div');
            card.className = 'review-card';
            card.innerHTML = `
                <div class="review-avatar"><img src="${r.img}" alt="${r.name}"></div>
                <h3 class="review-name">${r.name}</h3>
                <p class="review-text">${r.text}</p>
            `;
            reviewsGrid.appendChild(card);
        });

        const allReviews = Array.from(reviewsGrid.children);

        function showReview(index) {
            const perView = window.innerWidth <= 1024 ? 1 : 2;
            const maxIndex = allReviews.length - perView;
            current = Math.max(0, Math.min(index, maxIndex));

            allReviews.forEach((card, i) => {
                card.style.display = (i >= current && i < current + perView) ? 'flex' : 'none';
            });
        }

        prevBtn.addEventListener('click', () => showReview(current - 1));
        nextBtn.addEventListener('click', () => showReview(current + 1));

        // Пересчёт при ресайзе
        window.addEventListener('resize', () => showReview(current));

        showReview(0);
    }

    const dots = document.querySelectorAll('.pagination .dot');
    const carCards = document.querySelectorAll('.car-card');

    if (dots.length && carCards.length) {
        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
                dots.forEach(d => d.classList.remove('active'));
                dot.classList.add('active');

                if (carCards[i]) {
                    carCards[i].scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            });
        });
    }

    const bookingForm = document.querySelector('.booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const selects = bookingForm.querySelectorAll('select');
            const inputs = bookingForm.querySelectorAll('input');
            let empty = false;

            selects.forEach(s => { if (!s.value) empty = true; });
            inputs.forEach(i => { if (!i.value) empty = true; });

            if (empty) {
                alert('Пожалуйста, заполните все поля формы бронирования.');
            } else {
                alert('Спасибо! Ваша заявка отправлена. Мы свяжемся с вами.');
                bookingForm.reset();
            }
        });
    }

    const contactForm = document.querySelector('.contact-form-box form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = contactForm.querySelector('input[type="text"]');
            const email = contactForm.querySelector('input[type="email"]');

            if (!name.value.trim() || !email.value.trim()) {
                alert('Заполните имя и Email.');
                return;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
                alert('Введите корректный Email.');
                return;
            }

            alert('Сообщение отправлено! Мы ответим в ближайшее время.');
            contactForm.reset();
        });
    }

    document.querySelectorAll('.book-card-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const carName = btn.closest('.car-card').querySelector('.car-name').textContent;
            document.querySelector('#booking').scrollIntoView({ behavior: 'smooth' });
            const typeSelect = document.querySelector('.booking-form select:last-of-type');
            if (typeSelect) {
                const carType = carName.toLowerCase();
                if (carType.includes('jeep')) typeSelect.value = 'suv';
                else if (carType.includes('mclaren')) typeSelect.value = 'sedan';
                else if (carType.includes('mini')) typeSelect.value = 'sport';
            }
        });
    });

});
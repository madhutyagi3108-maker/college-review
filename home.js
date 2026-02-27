// CollegeJaano - Home Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSearch();
    initColleges();
    initReviewsCarousel();
    initCounters();
});

// ============ Particles ============
function initParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 8 + 's';
        p.style.animationDuration = (6 + Math.random() * 6) + 's';
        p.style.width = p.style.height = (2 + Math.random() * 4) + 'px';
        p.style.background = ['var(--primary-400)', 'var(--accent-400)', 'var(--success-400)'][Math.floor(Math.random() * 3)];
        container.appendChild(p);
    }
}

// ============ Search ============
function initSearch() {
    const input = document.getElementById('heroSearch');
    const suggestions = document.getElementById('searchSuggestions');
    const searchBtn = document.getElementById('searchBtn');
    if (!input || !suggestions) return;

    input.addEventListener('input', () => {
        const val = input.value.toLowerCase().trim();
        if (val.length < 2) { suggestions.classList.remove('active'); return; }
        const filtered = searchSuggestions.filter(s => s.text.toLowerCase().includes(val));
        if (filtered.length === 0) { suggestions.classList.remove('active'); return; }
        suggestions.innerHTML = filtered.slice(0, 6).map(s =>
            `<div class="suggestion-item" data-text="${s.text}">
                <i class="fas ${s.icon}"></i>
                <span>${s.text}</span>
                <span class="suggestion-type">${s.type}</span>
            </div>`
        ).join('');
        suggestions.classList.add('active');
        suggestions.querySelectorAll('.suggestion-item').forEach(item => {
            item.addEventListener('click', () => {
                input.value = item.dataset.text;
                suggestions.classList.remove('active');
            });
        });
    });

    document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !suggestions.contains(e.target)) {
            suggestions.classList.remove('active');
        }
    });

    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            if (input.value.trim()) {
                window.location.href = `colleges.html?search=${encodeURIComponent(input.value.trim())}`;
            }
        });
    }

    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && input.value.trim()) {
            window.location.href = `colleges.html?search=${encodeURIComponent(input.value.trim())}`;
        }
    });
}

// ============ Colleges Grid ============
function initColleges() {
    const grid = document.getElementById('collegesGrid');
    const tabs = document.querySelectorAll('.tab-btn');
    if (!grid) return;

    function renderColleges(filter = 'all') {
        const filtered = filter === 'all' ? collegesData : collegesData.filter(c => c.category === filter);
        grid.innerHTML = filtered.slice(0, 6).map(c => getCollegeCardHTML(c)).join('');
    }

    renderColleges();

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            grid.style.opacity = '0';
            setTimeout(() => {
                renderColleges(tab.dataset.tab);
                grid.style.opacity = '1';
            }, 200);
        });
    });
}

// ============ Reviews Carousel ============
function initReviewsCarousel() {
    const track = document.getElementById('reviewsTrack');
    const prevBtn = document.getElementById('reviewPrev');
    const nextBtn = document.getElementById('reviewNext');
    const dotsContainer = document.getElementById('carouselDots');
    if (!track) return;

    track.innerHTML = reviewsData.map(r => `
        <div class="review-card">
            <div class="review-card-header">
                <div class="review-avatar">${r.initials}</div>
                <div class="review-info">
                    <h4>${r.userName}</h4>
                    <p>${r.course}, ${r.year}</p>
                </div>
            </div>
            <div class="review-card-body">
                ${getStarsHTML(r.rating)}
                <p>${r.content}</p>
            </div>
            <div class="review-college">
                <i class="fas fa-university"></i>
                <span>${r.collegeName}</span>
            </div>
        </div>
    `).join('');

    let currentIndex = 0;
    const cardWidth = track.querySelector('.review-card')?.offsetWidth || 400;
    const gap = 24;
    let cardsPerView = window.innerWidth > 1024 ? 3 : (window.innerWidth > 768 ? 2 : 1);
    const totalSlides = Math.ceil(reviewsData.length / cardsPerView);

    // Create dots
    if (dotsContainer) {
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('div');
            dot.className = `carousel-dot${i === 0 ? ' active' : ''}`;
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }

    function goToSlide(index) {
        currentIndex = index;
        const offset = index * (cardWidth + gap) * cardsPerView;
        track.style.transform = `translateX(-${offset}px)`;
        dotsContainer?.querySelectorAll('.carousel-dot').forEach((d, i) => {
            d.classList.toggle('active', i === index);
        });
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(Math.max(0, currentIndex - 1)));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(Math.min(totalSlides - 1, currentIndex + 1)));

    // Auto-play
    let autoplay = setInterval(() => {
        goToSlide(currentIndex >= totalSlides - 1 ? 0 : currentIndex + 1);
    }, 5000);

    track.parentElement?.addEventListener('mouseenter', () => clearInterval(autoplay));
    track.parentElement?.addEventListener('mouseleave', () => {
        autoplay = setInterval(() => {
            goToSlide(currentIndex >= totalSlides - 1 ? 0 : currentIndex + 1);
        }, 5000);
    });
}

// ============ Counter Animation ============
function initCounters() {
    const statsSection = document.querySelector('.hero-stats');
    if (!statsSection) return;
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            animateCounters();
            observer.disconnect();
        }
    }, { threshold: 0.5 });
    observer.observe(statsSection);
}

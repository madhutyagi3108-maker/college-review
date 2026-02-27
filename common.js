// CollegeJaano - Common JavaScript

// ============ Preloader ============
window.addEventListener('load', () => {
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) preloader.classList.add('hidden');
    }, 1800);
});

// ============ Navbar ============
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

window.addEventListener('scroll', () => {
    if (navbar) {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
    // Back to top
    const btt = document.getElementById('backToTop');
    if (btt) btt.classList.toggle('visible', window.scrollY > 500);
});

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('open');
        }
    });
}

// ============ Back to Top ============
const backToTop = document.getElementById('backToTop');
if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ============ Scroll Reveal ============
function initReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    reveals.forEach(el => observer.observe(el));
}
initReveal();

// ============ Toast Notification ============
function showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="fas ${icons[type]} toast-icon"></i>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.classList.add('removing');setTimeout(()=>this.parentElement.remove(),300);">
            <i class="fas fa-times"></i>
        </button>
    `;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('removing');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ============ Newsletter ============
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input').value;
        if (email) {
            showToast('Successfully subscribed! Welcome to CollegeJaano.', 'success');
            newsletterForm.querySelector('input').value = '';
        }
    });
}

// ============ Star Rating HTML Helper ============
function getStarsHTML(rating) {
    let html = '<div class="stars">';
    for (let i = 1; i <= 5; i++) {
        html += i <= Math.floor(rating)
            ? '<i class="fas fa-star"></i>'
            : (i - 0.5 <= rating ? '<i class="fas fa-star-half-alt"></i>' : '<i class="far fa-star empty"></i>');
    }
    html += '</div>';
    return html;
}

// ============ College Card HTML Helper ============
function getCollegeCardHTML(college) {
    return `
        <a href="detail.html?id=${college.id}" class="college-card">
            <div class="college-card-img">
                <div class="placeholder-img"><i class="fas fa-university"></i></div>
                <span class="college-card-rank">#${college.rank}</span>
                ${college.badge ? `<span class="college-card-badge">${college.badge}</span>` : ''}
            </div>
            <div class="college-card-body">
                <h3>${college.name}</h3>
                <div class="college-card-location"><i class="fas fa-map-marker-alt"></i> ${college.location}</div>
                <div class="college-card-meta">
                    <div class="college-card-rating">
                        ${getStarsHTML(college.rating)}
                        <span class="rating-value">${college.rating}</span>
                        <span class="rating-count">(${college.reviews})</span>
                    </div>
                </div>
                <div class="college-card-meta">
                    <div class="college-card-fees">Fees: <span>${college.fees}</span></div>
                </div>
                <div class="college-card-tags">
                    ${college.tags.map(t => `<span class="ctag">${t}</span>`).join('')}
                </div>
            </div>
        </a>
    `;
}

// ============ Counting Animation ============
function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const start = Date.now();
        function update() {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            let value = Math.floor(eased * target);
            if (target >= 1000) {
                counter.textContent = (value / 1000).toFixed(target >= 10000 ? 0 : 1) + 'K+';
            } else {
                counter.textContent = value + '+';
            }
            if (progress < 1) requestAnimationFrame(update);
        }
        update();
    });
}

// ============ Format Number ============
function formatNumber(num) {
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
}

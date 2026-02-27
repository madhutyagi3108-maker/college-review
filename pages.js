// CollegeJaano - Pages JavaScript

document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page;
    if (page === 'colleges') initCollegesPage();
    if (page === 'detail') initDetailPage();
    if (page === 'reviews') initReviewsPage();
    if (page === 'compare') initComparePage();
    if (page === 'login' || page === 'signup') initAuthPage();
});

// ============ Colleges Listing Page ============
function initCollegesPage() {
    const grid = document.getElementById('collegesListGrid');
    const searchInput = document.getElementById('filterSearch');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');
    const resultsCount = document.getElementById('resultsCount');

    function render() {
        let data = [...collegesData];
        const search = searchInput?.value.toLowerCase().trim() || '';
        const cat = categoryFilter?.value || 'all';

        if (search) data = data.filter(c => c.name.toLowerCase().includes(search) || c.location.toLowerCase().includes(search));
        if (cat !== 'all') data = data.filter(c => c.category === cat);

        const sort = sortFilter?.value || 'rank';
        if (sort === 'rank') data.sort((a, b) => a.rank - b.rank);
        else if (sort === 'rating') data.sort((a, b) => b.rating - a.rating);
        else if (sort === 'reviews') data.sort((a, b) => b.reviews - a.reviews);
        else if (sort === 'name') data.sort((a, b) => a.name.localeCompare(b.name));

        if (resultsCount) resultsCount.textContent = `${data.length} colleges found`;
        if (grid) grid.innerHTML = data.length ? data.map(c => getCollegeCardHTML(c)).join('') : '<p style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:3rem;">No colleges found matching your criteria.</p>';
    }

    render();
    searchInput?.addEventListener('input', render);
    categoryFilter?.addEventListener('change', render);
    sortFilter?.addEventListener('change', render);

    // Check URL params
    const params = new URLSearchParams(window.location.search);
    if (params.get('search') && searchInput) { searchInput.value = params.get('search'); render(); }
}

// ============ College Detail Page ============
function initDetailPage() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id')) || 1;
    const college = collegesData.find(c => c.id === id) || collegesData[0];

    // Fill detail content
    document.getElementById('detailName').textContent = college.name;
    document.getElementById('detailBreadcrumb').textContent = college.shortName;
    document.getElementById('detailLocation').innerHTML = `<i class="fas fa-map-marker-alt"></i> ${college.location}`;
    document.getElementById('detailType').innerHTML = `<i class="fas fa-building"></i> ${college.type}`;
    document.getElementById('detailEstablished').innerHTML = `<i class="fas fa-calendar"></i> Est. ${college.established}`;
    document.getElementById('detailRating').innerHTML = `<i class="fas fa-star"></i> ${college.rating} (${college.reviews} reviews)`;

    // Info grid
    const infoItems = {
        'Established': college.established, 'Type': college.type,
        'Accreditation': college.accreditation, 'NIRF Rank': '#' + college.rank,
        'Avg. Package': college.avgPackage, 'Highest Package': college.highestPackage,
        'Placement Rate': college.placement, 'Fees': college.fees
    };
    const infoGrid = document.getElementById('detailInfoGrid');
    if (infoGrid) {
        infoGrid.innerHTML = Object.entries(infoItems).map(([k, v]) =>
            `<div class="info-item"><label>${k}</label><span>${v}</span></div>`
        ).join('');
    }

    // Ratings bars
    const ratingsContainer = document.getElementById('detailRatings');
    if (ratingsContainer && college.ratings) {
        ratingsContainer.innerHTML = Object.entries(college.ratings).map(([k, v]) =>
            `<div class="rating-bar-item">
                <span class="rating-bar-label">${k.charAt(0).toUpperCase() + k.slice(1)}</span>
                <div class="rating-bar"><div class="rating-bar-fill" style="width:${v * 20}%"></div></div>
                <span class="rating-bar-value">${v}</span>
            </div>`
        ).join('');
    }

    // Courses
    const coursesList = document.getElementById('detailCourses');
    if (coursesList && college.courses) {
        coursesList.innerHTML = college.courses.map(c => `<span class="ctag" style="padding:0.4rem 0.8rem;font-size:0.85rem;">${c}</span>`).join('');
    }

    // Quick stats sidebar
    const quickStats = document.getElementById('quickStats');
    if (quickStats) {
        const stats = [
            ['Rating', `${college.rating}/5`], ['Reviews', college.reviews],
            ['Placement', college.placement], ['Avg Package', college.avgPackage],
            ['Type', college.type], ['Rank', `#${college.rank}`]
        ];
        quickStats.innerHTML = stats.map(([l, v]) =>
            `<div class="quick-stat-item"><span class="qs-label">${l}</span><span class="qs-value">${v}</span></div>`
        ).join('');
    }

    // College reviews
    const reviewsList = document.getElementById('detailReviews');
    if (reviewsList) {
        const cReviews = reviewsData.filter(r => r.collegeId === college.id);
        reviewsList.innerHTML = cReviews.length ? cReviews.map(r => `
            <div class="review-card-full">
                <div class="review-top">
                    <div class="review-user">
                        <div class="review-user-avatar">${r.initials}</div>
                        <div class="review-user-info"><h4>${r.userName}</h4><p>${r.course}, ${r.year}</p></div>
                    </div>
                    <span class="review-date">${r.date}</span>
                </div>
                <div class="review-body">
                    ${getStarsHTML(r.rating)}
                    <h3>${r.title}</h3>
                    <p>${r.content}</p>
                </div>
                <div class="review-footer">
                    <div class="review-actions">
                        <button class="review-action-btn"><i class="fas fa-thumbs-up"></i> ${r.likes}</button>
                        <button class="review-action-btn"><i class="fas fa-share"></i> Share</button>
                    </div>
                </div>
            </div>
        `).join('') : '<p style="color:var(--text-muted);text-align:center;padding:2rem;">No reviews yet for this college.</p>';
    }
}

// ============ Reviews Page ============
function initReviewsPage() {
    const list = document.getElementById('reviewsList');
    if (!list) return;

    list.innerHTML = reviewsData.map(r => `
        <div class="review-card-full">
            <div class="review-top">
                <div class="review-user">
                    <div class="review-user-avatar">${r.initials}</div>
                    <div class="review-user-info"><h4>${r.userName}</h4><p>${r.course}, ${r.year}</p></div>
                </div>
                <span class="review-date">${r.date}</span>
            </div>
            <div class="review-body">
                ${getStarsHTML(r.rating)}
                <h3>${r.title}</h3>
                <p>${r.content}</p>
            </div>
            <div class="review-footer">
                <a href="detail.html?id=${r.collegeId}" class="review-college-link">
                    <i class="fas fa-university"></i> ${r.collegeName}
                </a>
                <div class="review-actions">
                    <button class="review-action-btn" onclick="this.querySelector('i').classList.toggle('fas');this.querySelector('i').classList.toggle('far');">
                        <i class="fas fa-thumbs-up"></i> ${r.likes}
                    </button>
                    <button class="review-action-btn"><i class="fas fa-share"></i> Share</button>
                </div>
            </div>
        </div>
    `).join('');

    // Write review form
    const form = document.getElementById('writeReviewForm');
    if (form) {
        // Star rating input
        const starInputs = form.querySelectorAll('.star-rating-input i');
        starInputs.forEach((star, index) => {
            star.addEventListener('click', () => {
                starInputs.forEach((s, i) => s.classList.toggle('active', i <= index));
            });
            star.addEventListener('mouseenter', () => {
                starInputs.forEach((s, i) => { if (i <= index) s.style.color = 'var(--warning-400)'; });
            });
            star.addEventListener('mouseleave', () => {
                starInputs.forEach(s => { s.style.color = ''; });
            });
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Thank you! Your review has been submitted successfully.', 'success');
            form.reset();
            starInputs.forEach(s => s.classList.remove('active'));
        });
    }
}

// ============ Compare Page ============
function initComparePage() {
    const select1 = document.getElementById('compareSelect1');
    const select2 = document.getElementById('compareSelect2');
    const tableBody = document.getElementById('compareTableBody');
    const compareBtn = document.getElementById('compareBtn');
    let college1 = null, college2 = null;

    function setupSelector(selectEl, num) {
        if (!selectEl) return;
        selectEl.innerHTML = `
            <i class="fas fa-plus-circle"></i>
            <h3>Select College ${num}</h3>
            <select class="form-select" style="margin-top:0.5rem;" onchange="this.parentElement.dataset.selected=this.value;">
                <option value="">Choose a college...</option>
                ${collegesData.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
            </select>
        `;
        const sel = selectEl.querySelector('select');
        sel.addEventListener('change', () => {
            const id = parseInt(sel.value);
            if (num === 1) college1 = collegesData.find(c => c.id === id) || null;
            else college2 = collegesData.find(c => c.id === id) || null;
            if (id) selectEl.classList.add('selected');
            else selectEl.classList.remove('selected');
        });
    }

    setupSelector(select1, 1);
    setupSelector(select2, 2);

    if (compareBtn) {
        compareBtn.addEventListener('click', () => {
            if (!college1 || !college2) {
                showToast('Please select both colleges to compare.', 'error');
                return;
            }
            renderComparison();
        });
    }

    function renderComparison() {
        if (!tableBody || !college1 || !college2) return;
        const features = [
            ['Name', college1.name, college2.name],
            ['Location', college1.location, college2.location],
            ['Established', college1.established, college2.established],
            ['Type', college1.type, college2.type],
            ['Rating', `${college1.rating}/5`, `${college2.rating}/5`],
            ['Reviews', college1.reviews, college2.reviews],
            ['NIRF Rank', `#${college1.rank}`, `#${college2.rank}`],
            ['Fees', college1.fees, college2.fees],
            ['Placement Rate', college1.placement, college2.placement],
            ['Avg Package', college1.avgPackage, college2.avgPackage],
            ['Highest Package', college1.highestPackage, college2.highestPackage],
            ['Accreditation', college1.accreditation, college2.accreditation],
        ];
        tableBody.innerHTML = features.map(([f, v1, v2]) =>
            `<tr><td class="feature-name">${f}</td><td>${v1}</td><td>${v2}</td></tr>`
        ).join('');
        document.getElementById('compareTable').style.display = 'block';
        document.getElementById('compareTable').scrollIntoView({ behavior: 'smooth' });
    }
}

// ============ Auth Pages ============
function initAuthPage() {
    // Password toggle
    document.querySelectorAll('.toggle-pw').forEach(toggle => {
        toggle.addEventListener('click', () => {
            const input = toggle.parentElement.querySelector('input');
            const isPassword = input.type === 'password';
            input.type = isPassword ? 'text' : 'password';
            toggle.classList.toggle('fa-eye');
            toggle.classList.toggle('fa-eye-slash');
        });
    });

    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Login successful! Welcome back.', 'success');
            setTimeout(() => { window.location.href = 'index.html'; }, 1500);
        });
    }

    // Signup form
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const pw = document.getElementById('signupPassword')?.value;
            const cpw = document.getElementById('confirmPassword')?.value;
            if (pw !== cpw) { showToast('Passwords do not match!', 'error'); return; }
            showToast('Account created successfully! Welcome to CollegeJaano.', 'success');
            setTimeout(() => { window.location.href = 'index.html'; }, 1500);
        });
    }
}

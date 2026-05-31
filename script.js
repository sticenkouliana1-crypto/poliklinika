const doctors = [
    { name: "Антонина Сергеевна", spec: "Оториноларинголог (ЛОР)", exp: "Стаж 15 лет", photo: "https://randomuser.me/api/portraits/women/68.jpg" },
    { name: "Константин Павлович", spec: "Терапевт", exp: "Стаж 22 года", photo: "https://randomuser.me/api/portraits/men/32.jpg" },
    { name: "Михаил Игоревич", spec: "Хирург", exp: "Стаж 10 лет", photo: "https://randomuser.me/api/portraits/men/45.jpg" },
    { name: "Ольга Викторовна", spec: "Педиатр", exp: "Стаж 18 лет", photo: "https://randomuser.me/api/portraits/women/22.jpg" },
    { name: "Дмитрий Алексеевич", spec: "Кардиолог", exp: "Стаж 12 лет", photo: "https://randomuser.me/api/portraits/men/52.jpg" },
    { name: "Екатерина Петровна", spec: "Невролог", exp: "Стаж 20 лет", photo: "https://randomuser.me/api/portraits/women/91.jpg" },
    { name: "Иван Сергеевич", spec: "Офтальмолог", exp: "Стаж 8 лет", photo: "https://randomuser.me/api/portraits/men/17.jpg" },
    { name: "Мария Владимировна", spec: "Эндокринолог", exp: "Стаж 14 лет", photo: "https://randomuser.me/api/portraits/women/56.jpg" }
];

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

function renderDoctors() {
    const grid = document.getElementById('doctorsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    doctors.forEach(doc => {
        const card = document.createElement('div');
        card.className = 'doctor-card';
        card.innerHTML = `
            <img class="doctor-photo" src="${escapeHtml(doc.photo)}" alt="${escapeHtml(doc.name)}" onerror="this.src='https://via.placeholder.com/120?text=Фото'">
            <div class="doctor-name">${escapeHtml(doc.name)}</div>
            <div class="doctor-spec">${escapeHtml(doc.spec)}</div>
            <div class="doctor-exp">${escapeHtml(doc.exp)}</div>
            <button class="btn-appoint">Записаться</button>
        `;
        grid.appendChild(card);
    });
    document.querySelectorAll('.btn-appoint').forEach(btn => {
        btn.addEventListener('click', () => window.open('https://doctor30.ru', '_blank'));
    });
}

const scheduleData = [
    { name: "Антонина Сергеевна", spec: "лор", mon: "9:00–11:00", tue: "8:00–12:00", wed: "9:00–11:00", thu: "—", fri: "14:00–18:00" },
    { name: "Константин Павлович", spec: "терапевт", mon: "8:00–11:00", tue: "14:00–18:00", wed: "8:00–11:00", thu: "8:00–11:00", fri: "—" },
    { name: "Михаил Игоревич", spec: "хирург", mon: "—", tue: "11:00–15:00", wed: "11:00–15:00", thu: "11:00–15:00", fri: "—" },
    { name: "Ольга Викторовна", spec: "педиатр", mon: "9:00–13:00", tue: "—", wed: "9:00–13:00", thu: "—", fri: "9:00–13:00" },
    { name: "Дмитрий Алексеевич", spec: "кардиолог", mon: "10:00–14:00", tue: "—", wed: "10:00–14:00", thu: "10:00–14:00", fri: "—" },
    { name: "Екатерина Петровна", spec: "невролог", mon: "—", tue: "12:00–16:00", wed: "—", thu: "12:00–16:00", fri: "9:00–13:00" },
    { name: "Иван Сергеевич", spec: "офтальмолог", mon: "13:00–17:00", tue: "13:00–17:00", wed: "—", thu: "—", fri: "10:00–14:00" },
    { name: "Мария Владимировна", spec: "эндокринолог", mon: "8:00–12:00", tue: "8:00–12:00", wed: "—", thu: "14:00–18:00", fri: "14:00–18:00" }
];

function getSpecName(specKey) {
    const map = {
        'лор': 'ЛОР',
        'терапевт': 'Терапевт',
        'хирург': 'Хирург',
        'педиатр': 'Педиатр',
        'кардиолог': 'Кардиолог',
        'невролог': 'Невролог',
        'офтальмолог': 'Офтальмолог',
        'эндокринолог': 'Эндокринолог'
    };
    return map[specKey] || specKey;
}

function renderSchedule(filter = 'all') {
    const tbody = document.getElementById('scheduleBody');
    if (!tbody) return;
    const filtered = scheduleData.filter(row => filter === 'all' || row.spec === filter);
    tbody.innerHTML = '';
    filtered.forEach(row => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${escapeHtml(row.name)}</td>
            <td>${escapeHtml(getSpecName(row.spec))}</td>
            <td>${escapeHtml(row.mon)}</td>
            <td>${escapeHtml(row.tue)}</td>
            <td>${escapeHtml(row.wed)}</td>
            <td>${escapeHtml(row.thu)}</td>
            <td>${escapeHtml(row.fri)}</td>
        `;
        tbody.appendChild(tr);
    });
}

function initFilters() {
    const btns = document.querySelectorAll('.filter');
    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderSchedule(btn.getAttribute('data-filter'));
        });
    });
}

let reviews = JSON.parse(localStorage.getItem('polyclinic_reviews')) || [
    { name: "Елена Иванова", text: "Отличная поликлиника, врачи внимательные.", date: "15.06.2025", avatarLetter: "Е" },
    { name: "Сергей Петров", text: "Удобная запись через doctor30.", date: "10.06.2025", avatarLetter: "С" }
];

function saveReviews() {
    localStorage.setItem('polyclinic_reviews', JSON.stringify(reviews));
}

function renderReviews() {
    const container = document.getElementById('reviewsList');
    if (!container) return;
    container.innerHTML = '';
    reviews.forEach(r => {
        const div = document.createElement('div');
        div.className = 'review-item';
        div.innerHTML = `
            <div class="review-avatar">${escapeHtml(r.avatarLetter || r.name.charAt(0))}</div>
            <div class="review-content">
                <div class="review-name">${escapeHtml(r.name)}</div>
                <div class="review-text">${escapeHtml(r.text)}</div>
                <div class="review-date">${escapeHtml(r.date)}</div>
            </div>
        `;
        container.appendChild(div);
    });
}

function initReviewForm() {
    const form = document.getElementById('reviewForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('revName').value.trim();
        const msg = document.getElementById('revMessage').value.trim();
        const status = document.getElementById('formStatus');
        if (!name || !msg) {
            status.textContent = 'Заполните оба поля';
            status.style.color = 'red';
            return;
        }
        const newReview = {
            name: name,
            text: msg,
            date: new Date().toLocaleDateString('ru-RU'),
            avatarLetter: name.charAt(0).toUpperCase()
        };
        reviews.unshift(newReview);
        saveReviews();
        renderReviews();
        status.textContent = 'Спасибо, отзыв добавлен';
        status.style.color = 'green';
        form.reset();
        setTimeout(() => status.textContent = '', 3000);
    });
}

function initAppointmentBtns() {
    const btns = ['#navAppointmentBtn', '#heroBtn', '#scheduleBtn'];
    btns.forEach(sel => {
        const btn = document.querySelector(sel);
        if (btn) btn.addEventListener('click', () => window.open('https://doctor30.ru', '_blank'));
    });
}

function initBurger() {
    const burger = document.getElementById('burger');
    const nav = document.querySelector('.nav-links');
    if (burger && nav) {
        burger.addEventListener('click', () => nav.classList.toggle('active'));
        nav.querySelectorAll('a, .nav-appointment').forEach(el => el.addEventListener('click', () => nav.classList.remove('active')));
    }
}

function initInfoCards() {
    document.querySelectorAll('.info-card').forEach(card => {
        card.addEventListener('click', () => {
            const link = card.getAttribute('data-link');
            if (link) document.querySelector(link).scrollIntoView({ behavior: 'smooth' });
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderDoctors();
    renderSchedule();
    initFilters();
    renderReviews();
    initReviewForm();
    initAppointmentBtns();
    initBurger();
    initInfoCards();
});
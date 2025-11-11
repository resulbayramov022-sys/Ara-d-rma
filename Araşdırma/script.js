const data = [
    { daxil: 309, cixan: 193 },
    { daxil: 1014, cixan: 760 },
    { daxil: 787, cixan: 639 }
];

const translations = {
    az: {
        headerTitle: 'Araşdırma Paneli',
        headerSubtitle: 'Güncələnib 11.11.2025',
        entryTitle: 'Daxil olanlar',
        exitTitle: 'Çıxanlar',
        entryText: (n) => `${n} nəfər daxil olublar`,
        exitText: (n) => `${n} nəfər çıxıb`,
        modalTitle: 'Haqqında',
        modalCreator: 'Rəsul Bayramov',
        modalText: 'Tərəfindən düzəldilib'
    },
    tr: {
        headerTitle: 'Araştırma Paneli',
        headerSubtitle: 'Güncellendi 11.11.2025',
        entryTitle: 'Girenler',
        exitTitle: 'Çıkanlar',
        entryText: (n) => `${n} kişi girdi`,
        exitText: (n) => `${n} kişi çıktı`,
        modalTitle: 'Hakkında',
        modalCreator: 'Rəsul Bayramov',
        modalText: 'Tarafından yapıldı'
    },
    en: {
        headerTitle: 'Research Panel',
        headerSubtitle: 'Updated on 11.11.2025',
        entryTitle: 'Entries',
        exitTitle: 'Exits',
        entryText: (n) => `${n} people entered`,
        exitText: (n) => `${n} people exited`,
        modalTitle: 'About',
        modalCreator: 'Rəsul Bayramov',
        modalText: 'Created by'
    }
};

let currentLang = 'az';
let currentIndex = 0;

function setLanguage(lang) {
    currentLang = lang;
    const buttons = document.querySelectorAll('.lang-btn');
    buttons.forEach(btn => {
        if (btn.dataset.lang === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    const t = translations[lang];
    document.getElementById('headerTitle').textContent = t.headerTitle;
    document.getElementById('headerSubtitle').textContent = t.headerSubtitle;
    document.getElementById('entryTitle').textContent = t.entryTitle;
    document.getElementById('exitTitle').textContent = t.exitTitle;
    document.getElementById('modalTitle').textContent = t.modalTitle;
    document.getElementById('modalCreator').textContent = t.modalCreator;
    document.getElementById('modalText').textContent = t.modalText;

    updateTexts(currentIndex);
}

function updateTexts(index) {
    const t = translations[currentLang];
    document.getElementById('daxilText').textContent = t.entryText(data[index].daxil);
    document.getElementById('cixanText').textContent = t.exitText(data[index].cixan);
}

function showStats(index) {
    currentIndex = index;
    const buttons = document.querySelectorAll('.time-btn');
    buttons.forEach((btn, i) => {
        if (i === index) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    const statsContainer = document.getElementById('statsContainer');
    statsContainer.style.animation = 'none';
    setTimeout(() => {
        statsContainer.style.animation = 'fadeIn 0.6s ease';
    }, 10);

    const daxilNum = document.getElementById('daxilNumber');
    const cixanNum = document.getElementById('cixanNumber');

    animateNumber(daxilNum, data[index].daxil);
    animateNumber(cixanNum, data[index].cixan);

    updateTexts(index);
}

function animateNumber(element, targetNumber) {
    const duration = 1500;
    const startNumber = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const easeOutCubic = 1 - Math.pow(1 - progress, 3);
        const currentNumber = Math.floor(startNumber + (targetNumber - startNumber) * easeOutCubic);
        
        element.textContent = currentNumber;

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = targetNumber;
        }
    }

    requestAnimationFrame(update);
}

function toggleTheme() {
    const body = document.body;
    const themeIcon = document.getElementById('themeIcon');
    const currentTheme = body.getAttribute('data-theme');
    
    if (currentTheme === 'light') {
        body.setAttribute('data-theme', 'dark');
        themeIcon.textContent = '☀️';
    } else {
        body.setAttribute('data-theme', 'light');
        themeIcon.textContent = '🌙';
    }
}

function openModal() {
    document.getElementById('aboutModal').classList.add('active');
}

function closeModal() {
    document.getElementById('aboutModal').classList.remove('active');
}

// Close modal on outside click
document.getElementById('aboutModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Initialize
showStats(0);
// ===== Games Data =====
const gamesData = [
    {
        id: 1,
        title: "The Finals",
        genre: "FPS / أكشن",
        price: "مجانية",
        priceType: "free",
        developer: "Embark Studios",
        publisher: "Nexon",
        releaseDate: "8 ديسمبر 2023",
        platform: "PC (Steam / Epic)",
        image: "images/the_finals.jpg",
        description: "لعبة تصويب من منظور الشخص الأول تتميز ببيئات قابلة للتدمير بالكامل. قاتل ضمن فريقك في عروض ألعاب مليئة بالأكشن والمنافسة الشديدة. اللعبة مجانية وتقدم تجربة فريدة من نوعها مع فيزياء واقعية وتدمير شامل للمباني والبيئة المحيطة.",
        downloadUrl: "https://store.steampowered.com/app/2073850/THE_FINALS/",
        specs: {
            min: {
                os: "Windows 10 64-bit",
                cpu: "Intel i5-6600K / AMD Ryzen 5 1600",
                ram: "12 GB",
                gpu: "NVIDIA GTX 1050 Ti / AMD RX 580",
                storage: "25 GB"
            },
            rec: {
                os: "Windows 10 64-bit",
                cpu: "Intel i7-9700K / AMD Ryzen 7 3700X",
                ram: "16 GB",
                gpu: "NVIDIA RTX 2070 / AMD RX 6700 XT",
                storage: "25 GB SSD"
            }
        }
    },
    {
        id: 2,
        title: "The Seven Deadly Sins: Origin",
        genre: "RPG / مغامرة",
        price: "مدفوعة",
        priceType: "paid",
        developer: "Netmarble",
        publisher: "Netmarble",
        releaseDate: "2025 (قريباً)",
        platform: "PC / Console",
        image: "images/seven_deadly_sins.jpg",
        description: "لعبة آر بي جي عالم مفتوح مبنية على أنمي الخطايا السبع المميتة الشهير. استكشف عالم بريتانيا الواسع وعش مغامرة ملحمية مع شخصياتك المفضلة. تتميز اللعبة برسومات خلابة وقصة مشوقة مع نظام قتال متطور.",
        downloadUrl: "https://www.sdsorig.in/",
        specs: {
            min: {
                os: "Windows 10 64-bit",
                cpu: "Intel i5-8400 / AMD Ryzen 5 2600",
                ram: "8 GB",
                gpu: "NVIDIA GTX 1060 / AMD RX 580",
                storage: "40 GB"
            },
            rec: {
                os: "Windows 10/11 64-bit",
                cpu: "Intel i7-10700 / AMD Ryzen 7 3700X",
                ram: "16 GB",
                gpu: "NVIDIA RTX 3060 / AMD RX 6700 XT",
                storage: "40 GB SSD"
            }
        }
    },
    {
        id: 3,
        title: "Magic: The Gathering Arena",
        genre: "كارد / استراتيجية",
        price: "مجانية",
        priceType: "free",
        developer: "Wizards of the Coast",
        publisher: "Wizards of the Coast",
        releaseDate: "26 سبتمبر 2019",
        platform: "PC (Epic / Standalone)",
        image: "images/mtg_arena.jpg",
        description: "النسخة الرقمية الرسمية من لعبة البطاقات الأسطورية ماجيك ذا غاذرينغ. اجمع البطاقات وابنِ مجموعاتك وتحدَّ لاعبين من حول العالم في معارك استراتيجية مثيرة. تحتوي على أحداث خاصة وأوضاع لعب متنوعة تناسب الجميع.",
        downloadUrl: "https://magic.wizards.com/en/mtgarena",
        specs: {
            min: {
                os: "Windows 10 64-bit",
                cpu: "Intel i5-4460 / AMD FX-8350",
                ram: "4 GB",
                gpu: "NVIDIA GTX 770 / AMD R9 270X",
                storage: "10 GB"
            },
            rec: {
                os: "Windows 10/11 64-bit",
                cpu: "Intel i7-4770 / AMD Ryzen 5 1500X",
                ram: "8 GB",
                gpu: "NVIDIA GTX 1060 / AMD RX 580",
                storage: "10 GB SSD"
            }
        }
    },
    {
        id: 4,
        title: "Eternal Return",
        genre: "MOBA / باتل رويال",
        price: "مجانية",
        priceType: "free",
        developer: "Nimble Neuron",
        publisher: "Nimble Neuron",
        releaseDate: "20 يوليو 2023",
        platform: "PC (Steam)",
        image: "images/eternal_return.jpg",
        description: "لعبة باتل رويال فريدة تدمج بين أسلوب الموبا والباتل رويال بأسلوب أنمي مميز. اختر بطلك واجمع المعدات وصنع أسلحتك للنجاة. تتعاون حالياً مع Persona 5 Royal في حدث كروس أوفر مميز يضيف شخصيات وأزياء حصرية.",
        downloadUrl: "https://store.steampowered.com/app/1049590/Eternal_Return/",
        specs: {
            min: {
                os: "Windows 10 64-bit",
                cpu: "Intel i3-6100 / AMD FX-4350",
                ram: "4 GB",
                gpu: "NVIDIA GTX 650 / AMD HD 7770",
                storage: "8 GB"
            },
            rec: {
                os: "Windows 10/11 64-bit",
                cpu: "Intel i5-8400 / AMD Ryzen 3 3300X",
                ram: "8 GB",
                gpu: "NVIDIA GTX 1060 / AMD RX 580",
                storage: "8 GB SSD"
            }
        }
    },
    {
        id: 5,
        title: "Overwatch 2",
        genre: "FPS / هيرو شوتر",
        price: "مجانية",
        priceType: "free",
        developer: "Blizzard Entertainment",
        publisher: "Blizzard Entertainment",
        releaseDate: "4 أكتوبر 2022",
        platform: "PC (Battle.net / Steam)",
        image: "images/overwatch.jpg",
        description: "لعبة تصويب جماعية من منظور الشخص الأول حيث تختار من بين أبطال متنوعين لكل منهم قدرات فريدة. الموسم الأول: Conquest يقدم محتوى جديد ومثير مع خرائط وأبطال وأوضاع لعب جديدة. تتميز بأسلوب فني فريد وإيقاع لعب سريع وممتع.",
        downloadUrl: "https://overwatch.blizzard.com/",
        specs: {
            min: {
                os: "Windows 10 64-bit",
                cpu: "Intel i3-6100 / AMD Phenom II X3 720",
                ram: "6 GB",
                gpu: "NVIDIA GTX 600 / AMD HD 7000",
                storage: "50 GB"
            },
            rec: {
                os: "Windows 10/11 64-bit",
                cpu: "Intel i7-8700K / AMD Ryzen 7 2700X",
                ram: "16 GB",
                gpu: "NVIDIA RTX 2060 / AMD RX 5700 XT",
                storage: "50 GB SSD"
            }
        }
    }
];

// ===== DOM Elements =====
const gamesGrid = document.getElementById('gamesGrid');
const modalOverlay = document.getElementById('modalOverlay');
const gameModal = document.getElementById('gameModal');
const modalClose = document.getElementById('modalClose');

// ===== Create Particles =====
function createParticles() {
    const container = document.getElementById('bgParticles');
    const colors = ['var(--accent-red)', 'var(--accent-blue)', 'rgba(255,255,255,0.3)'];
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        const size = Math.random() * 4 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
        particle.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

// ===== Render Game Cards =====
function renderGames(filter = 'all') {
    gamesGrid.innerHTML = '';
    
    let filtered = gamesData;
    if (filter === 'free') filtered = gamesData.filter(g => g.priceType === 'free');
    if (filter === 'paid') filtered = gamesData.filter(g => g.priceType === 'paid');
    
    filtered.forEach((game, index) => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.style.animationDelay = `${index * 0.1 + 0.1}s`;
        card.innerHTML = `
            <span class="game-card-badge ${game.priceType === 'free' ? 'badge-free' : 'badge-paid'}">
                ${game.price}
            </span>
            <img src="${game.image}" alt="${game.title}" class="game-card-image" loading="lazy">
            <div class="game-card-info">
                <h3 class="game-card-title">${game.title}</h3>
                <span class="game-card-genre">${game.genre}</span>
            </div>
            <button class="game-card-btn" data-id="${game.id}">اظهار المزيد</button>
        `;
        
        // Click on card or button opens modal
        card.addEventListener('click', (e) => {
            openModal(game);
        });
        
        gamesGrid.appendChild(card);
    });
}

// ===== Open Modal =====
function openModal(game) {
    document.getElementById('modalImage').src = game.image;
    document.getElementById('modalImage').alt = game.title;
    document.getElementById('modalTitle').textContent = game.title;
    document.getElementById('modalGenre').textContent = game.genre;
    
    const priceEl = document.getElementById('modalPrice');
    priceEl.textContent = game.price;
    if (game.priceType === 'free') {
        priceEl.style.background = 'rgba(72, 149, 239, 0.2)';
        priceEl.style.color = '#90caf9';
        priceEl.style.border = '1px solid rgba(72, 149, 239, 0.2)';
    } else {
        priceEl.style.background = 'rgba(230, 57, 70, 0.2)';
        priceEl.style.color = '#ffcdd2';
        priceEl.style.border = '1px solid rgba(230, 57, 70, 0.2)';
    }
    
    document.getElementById('modalDeveloper').textContent = game.developer;
    document.getElementById('modalPublisher').textContent = game.publisher;
    document.getElementById('modalRelease').textContent = game.releaseDate;
    document.getElementById('modalPlatform').textContent = game.platform;
    document.getElementById('modalDescription').textContent = game.description;
    document.getElementById('modalDownload').href = game.downloadUrl;
    
    // Specs
    const specsMinEl = document.getElementById('specsMin');
    const specsRecEl = document.getElementById('specsRec');
    
    const specLabels = {
        os: 'نظام التشغيل',
        cpu: 'المعالج',
        ram: 'الرام',
        gpu: 'كرت الشاشة',
        storage: 'التخزين'
    };
    
    specsMinEl.innerHTML = Object.entries(game.specs.min).map(([key, val]) => `
        <div class="spec-item">
            <span class="spec-label">${specLabels[key]}</span>
            <span class="spec-value">${val}</span>
        </div>
    `).join('');
    
    specsRecEl.innerHTML = Object.entries(game.specs.rec).map(([key, val]) => `
        <div class="spec-item">
            <span class="spec-label">${specLabels[key]}</span>
            <span class="spec-value">${val}</span>
        </div>
    `).join('');
    
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// ===== Close Modal =====
function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', (e) => {
    e.stopPropagation();
    closeModal();
});

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// ===== Nav Filter =====
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        const id = link.id;
        if (id === 'nav-all') renderGames('all');
        else if (id === 'nav-free') renderGames('free');
        else if (id === 'nav-paid') renderGames('paid');
    });
});

// ===== Navbar Scroll Effect =====
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== Init =====
createParticles();
renderGames();

const journeyData = {
    busan: {
        id: "busan",
        title: "부산 (Busan)",
        image: "https://images.unsplash.com/photo-1599553236236-4c78572ce5e8?auto=format&fit=crop&q=80&w=800",
        desc: "Sea, sun, and neon lights. The perfect weekend getaway.",
        cost: "₩300,000",
        duration: "3 Days",
        flights: "₩50,000 (KTX)",
        stay: "₩150,000",
        tips: "Visit Haeundae at sunset. Gamcheon Culture Village is a must.",
        match: "98% Match"
    },
    jeju: {
        id: "jeju",
        title: "제주도 (Jeju)",
        image: "https://images.unsplash.com/photo-1590620612443-4e897931f692?auto=format&fit=crop&q=80&w=800",
        desc: "The island of serenity and natural wonders.",
        cost: "₩500,000",
        duration: "4 Days",
        flights: "₩80,000",
        stay: "₩250,000",
        tips: "Rent a car for the coastal road. Hallasan hike for the brave.",
        match: "95% Match"
    },
    japan: {
        id: "japan",
        title: "일본 (Japan)",
        image: "assets/japan.png",
        desc: "Neon streets and ancient temples. A fusion of time.",
        cost: "₩1,200,000",
        duration: "7 Days",
        flights: "₩300,000",
        stay: "₩500,000",
        tips: "Try Ichiran Ramen in Shinjuku. Use the Metro pass.",
        match: "99% Match"
    },
    kota: {
        id: "kota",
        title: "코타키나발루 (Kota Kinabalu)",
        image: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&q=80&w=800",
        desc: "Sunset capital of the world. Affordable paradise.",
        cost: "₩900,000",
        duration: "5 Days",
        flights: "₩400,000",
        stay: "₩300,000",
        tips: "Island hopping is essential. Seafood at the night market.",
        match: "92% Match"
    },
    china: {
        id: "china",
        title: "중국 (China)",
        image: "https://images.unsplash.com/photo-1508197149814-0cc02e8b7f74?auto=format&fit=crop&q=80&w=800",
        desc: "The Great Wall and futuristic skylines.",
        cost: "₩1,000,000",
        duration: "6 Days",
        flights: "₩300,000",
        stay: "₩400,000",
        tips: "Alipay is essential. Great Wall is a must.",
        match: "88% Match"
    },
    hongkong: {
        id: "hongkong",
        title: "홍콩 (Hong Kong)",
        image: "https://images.unsplash.com/photo-1507941097613-9f2157b69235?auto=format&fit=crop&q=80&w=800",
        desc: "Victoria Peak and Dim Sum magic.",
        cost: "₩1,100,000",
        duration: "5 Days",
        flights: "₩350,000",
        stay: "₩500,000",
        tips: "Ride the Star Ferry at night.",
        match: "96% Match"
    },
    bangkok: {
        id: "bangkok",
        title: "방콕 (Bangkok)",
        image: "https://images.unsplash.com/photo-1504214208698-ea1919a219e0?auto=format&fit=crop&q=80&w=800",
        desc: "Street food and vibrant nightlife.",
        cost: "₩700,000",
        duration: "5 Days",
        flights: "₩350,000",
        stay: "₩200,000",
        tips: "Visit Wat Arun. Shop at Chatuchak Market.",
        match: "97% Match"
    },
    italy: {
        id: "italy",
        title: "이탈리아 (Italy)",
        image: "https://images.unsplash.com/photo-1528362635974-904d9b23b497?auto=format&fit=crop&q=80&w=800",
        desc: "Pizza, Pasta, and Renaissance history.",
        cost: "₩3,500,000",
        duration: "10 Days",
        flights: "₩1,200,000",
        stay: "₩1,500,000",
        tips: "Eat gelato everyday. Rome is best explored on foot.",
        match: "94% Match"
    },
    singapore: {
        id: "singapore",
        title: "싱가포르 (Singapore)",
        image: "https://images.unsplash.com/photo-1525625239514-46c7d7a90dc4?auto=format&fit=crop&q=80&w=800",
        desc: "Modernity meets nature.",
        cost: "₩1,300,000",
        duration: "4 Days",
        flights: "₩450,000",
        stay: "₩600,000",
        tips: "Visit Gardens by the Bay. Laksa at hawker centers.",
        match: "93% Match"
    }
};

function init() {
    renderGridRows();
    handleNavbar();
    setupHero();
}

function renderGridRows() {
    const list = Object.values(journeyData);
    
    const row1Container = document.getElementById('row-popular');
    const row2Container = document.getElementById('row-asia');
    
    ['row-emotional', 'row-budget', 'row-weekend'].forEach(id => {
        const el = document.getElementById(id);
        if (el && el.parentElement) el.parentElement.style.display = 'none';
    });

    const items = list.filter(d => d.id !== 'japan');
    
    items.slice(0, 4).forEach(data => {
        row1Container.appendChild(createCard(data.id, data));
    });

    items.slice(4, 8).forEach(data => {
        row2Container.appendChild(createCard(data.id, data));
    });
}

function setupHero() {
    const data = journeyData.japan; // Content from Japan
    const hero = document.getElementById('heroBanner');
    const heroTitle = document.querySelector('.hero-title');
    const heroDesc = document.querySelector('.hero-desc');
    const heroPlay = document.querySelector('.btn-play');
    const heroInfo = document.querySelector('.btn-info');

    hero.style.backgroundImage = `linear-gradient(to right, rgba(0,0,0,0.8) 30%, transparent), url('assets/hero.png')`;
    heroTitle.innerText = "당신이 원하는 여행지 어디든";
    heroDesc.innerText = "Discover Your Route. Start Your Journey. Explore the hidden gems of the world.";
    heroPlay.onclick = () => openModal(data.id);
    heroInfo.onclick = () => openModal(data.id);
}

function handleNavbar() {
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}

function createCard(id, data) {
    const card = document.createElement('div');
    card.className = 'card';
    card.onclick = () => openModal(id);
    card.innerHTML = `
        <img src="${data.image}" alt="${data.title}">
        <div class="card-overlay">
            <div class="card-info">
                <h4>${data.title}</h4>
                <div class="card-tags">
                    <span>${data.match}</span>
                </div>
            </div>
        </div>
    `;
    return card;
}

function openModal(id) {
    const data = journeyData[id];
    const modal = document.getElementById('journeyModal');
    const overlay = document.getElementById('modalOverlay');
    const body = document.getElementById('modalBody');

    body.innerHTML = `
        <div style="background: linear-gradient(to bottom, transparent 60%, var(--netflix-black)), url('${data.image}') center/cover; height: 50vh; border-radius: 10px 10px 0 0;">
            <div style="padding: 15vh 4% 0;">
                <h1 style="font-size: 3rem;">${data.title}</h1>
            </div>
        </div>
        <div style="padding: 20px 4%;">
            <div style="display: flex; gap: 40px; margin-bottom: 30px;">
                <div style="flex: 2;">
                    <p style="color: #46d369; font-weight: 700; margin-bottom: 10px;">${data.match}</p>
                    <p style="font-size: 1.1rem; line-height: 1.6; margin-bottom: 20px;">${data.desc}</p>
                    <div style="background: #2f2f2f; padding: 20px; border-radius: 8px;">
                        <h3 style="margin-bottom: 10px;">Travel Tips</h3>
                        <p style="font-size: 0.9rem;">${data.tips}</p>
                    </div>
                </div>
                <div style="flex: 1; font-size: 0.9rem; color: #808080;">
                    <p style="margin-bottom: 10px;"><span style="color: #fff;">Cost:</span> ${data.cost}</p>
                    <p style="margin-bottom: 10px;"><span style="color: #fff;">Duration:</span> ${data.duration}</p>
                    <p style="margin-bottom: 10px;"><span style="color: #fff;">Flights:</span> ${data.flights}</p>
                    <p style="margin-bottom: 10px;"><span style="color: #fff;">Stay:</span> ${data.stay}</p>
                </div>
            </div>
        </div>
        <button onclick="closeModal()" style="position: absolute; top: 20px; right: 20px; background: rgba(0,0,0,0.5); color: #fff; border: none; padding: 10px 15px; border-radius: 50%; cursor: pointer; font-size: 1.5rem;">&times;</button>
    `;

    modal.style.display = 'block';
    overlay.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('journeyModal').style.display = 'none';
    document.getElementById('modalOverlay').style.display = 'none';
    document.body.style.overflow = 'auto';
}

init();

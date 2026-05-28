// Intro Animation Logic
document.body.style.overflow = 'hidden';
setTimeout(() => {
    const introOverlay = document.getElementById('intro-overlay');
    if (introOverlay) {
        introOverlay.style.opacity = '0';
        setTimeout(() => {
            introOverlay.remove();
        }, 800); // Intro removed. Profile selection is now visible
    }
}, 4000); // 4 seconds animation

// Profile Selection Logic
window.selectProfile = function(name) {
    const profileLayer = document.getElementById('profile-selection');
    if(profileLayer) {
        profileLayer.classList.add('hidden');
        setTimeout(() => {
            profileLayer.remove();
            document.body.style.overflow = 'auto'; // allow scrolling main app
            
            const userGreeting = document.getElementById('user-greeting');
            if(userGreeting) userGreeting.textContent = name;
        }, 500);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const posters = document.querySelectorAll('.poster-container');
    const categoryTitle = document.getElementById('category-title');
    const mainGrid = document.getElementById('main-grid');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Filtering logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const target = btn.getAttribute('data-target');
            
            // Update Title
            if (target === 'all') categoryTitle.textContent = "가장 인기 있는 여행지";
            else if (target === 'asia') categoryTitle.textContent = "아시아의 정취";
            else if (target === 'se-asia') categoryTitle.textContent = "동남아시아의 휴양지";
            else if (target === 'europe') categoryTitle.textContent = "유럽의 낭만";

            // Filter Posters
            posters.forEach(poster => {
                const categories = poster.getAttribute('data-category').split(' ');
                if (target === 'all' || categories.includes(target)) {
                    poster.classList.remove('hidden');
                } else {
                    poster.classList.add('hidden');
                }
            });
        });
    });

    // Home Logo click
    document.getElementById('home-logo').addEventListener('click', () => {
        document.querySelector('.filter-btn[data-target="all"]').click();
    });

    // 여행국가별 데이터 (꿀팁 + 환율 + 추천 맛집 + 스카이스캐너 iata코드)
    const countryTips = {
        "방콕": {
            img: "방콕.jpeg",
            currency: { code: "THB", name: "태국 바트", flag: "🇹🇭" },
            iata: "BKK",  // 수완나품 공항
            tip: "방콕의 왕궁은 반바지/슬리퍼 입장이 무조건 불가합니다! 얇은 긴 바지를 꼭 챙기세요. 그리고 마사지는 유명한 카오산 로드보다 숙소 근처의 이름 없는 로컬 샵이 가성비가 훨씬 좋고 시원한 경우가 많습니다.",
            restaurants: [
                { name: "Jay Fai (제이 파이)", type: "미쉐린 1스타 노상 식당", menu: ["뿌팟퐁커리 (게살 커리)","드라이 탐장 (새우 팟타이)","카이지아오 뿌 (게살 오믈렛)"], mapQuery: "Jay+Fai+Bangkok" },
                { name: "Thipsamai (팁사마이)", type: "팟타이 전문 현지 맛집", menu: ["시그니처 팟타이 (얇은 쌀국수+새우+달걀막)","보통 팟타이 (두꺼운 면)"], mapQuery: "Thipsamai+Pad+Thai+Bangkok" },
                { name: "Or Tor Kor Market (오토코 시장)", type: "신선 과일·현지 반찬 마켓", menu: ["망고스틴","두리안","야채 쌈밥","똠얌꿍 스프"], mapQuery: "Or+Tor+Kor+Market+Bangkok" }
            ]
        },
        "도쿄": {
            img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            currency: { code: "JPY", name: "일본 엔", flag: "🇯🇵" },
            iata: "TYO",  // 도쿄 (나리타·하네다 통합)
            tip: "도쿄 지하철은 한국과 달리 노선에 따라 회사가 다릅니다. 환승할 때 요금이 이중으로 부과될 수 있으니, 무제한 패스권(메트로 패스)을 구입하거나 스이카(Suica) 카드를 꼭 발급받으세요.",
            restaurants: [
                { name: "이치란 라멘 (一蘭)", type: "전국구 유명 돈코츠 라멘", menu: ["시그니처 돈코츠 라멘","카에다마 (면 추가)","반숙 달걀 토핑"], mapQuery: "Ichiran+Ramen+Tokyo" },
                { name: "쓰키지 외시장 초밥집", type: "새벽 시장 초밥 명소", menu: ["모듬 오마카세","참치 뱃살(토로) 초밥","성게알(우니) 초밥"], mapQuery: "Tsukiji+Outer+Market+Tokyo" },
                { name: "긴자 규카쓰 (KATSUICHI)", type: "현지인 줄서는 규카쓰 전문", menu: ["와규 규카쓰 정식","치즈 & 와규 세트","와사비 찍어 먹는 히레카쓰"], mapQuery: "Ginza+Gyukatsu+KATSUICHI+Tokyo" }
            ]
        },
        "싱가포르": {
            img: "싱가포르.JPG",
            currency: { code: "SGD", name: "싱가포르 달러", flag: "🇸🇬" },
            iata: "SIN",  // 창이 공항
            tip: "길거리에서 껌을 씹거나 무단횡단 시 어마어마한 벌금을 냅니다. 하지만 이 엄격한 법 덕분에 전 세계에서 가장 깨끗하고, 밤늦게 돌아다녀도 가장 안전한 밤바다 야경을 즐길 수 있습니다.",
            restaurants: [
                { name: "Lao Pa Sat (라오 파 사트)", type: "역사적인 호커센터 야시장", menu: ["사테이 (꼬치구이)","칠리크랩","오타 오타 (바나나잎 생선구이)"], mapQuery: "Lao+Pa+Sat+Singapore" },
                { name: "Tian Tian 하이난 치킨라이스", type: "미쉐린 추천 치킨라이스", menu: ["하이난 치킨라이스","칠리&진저 소스 치킨","치킨 수프"], mapQuery: "Tian+Tian+Hainanese+Chicken+Rice+Singapore" },
                { name: "Maxwell Food Centre", type: "현지인 맛집 호커센터", menu: ["커리 피쉬 헤드","럭사 국수","카야 토스트+카피"], mapQuery: "Maxwell+Food+Centre+Singapore" }
            ]
        },
        "이탈리아": {
            img: "이탈리아.jpg",
            currency: { code: "EUR", name: "유로", flag: "🇪🇺" },
            iata: "FCO",  // 로마 피우미치노
            tip: "관광지 식당에서 자릿세(Coperto)를 따로 받는 경우가 흔합니다. 팁을 줄 필요가 없으니 당황하지 마세요. 또한 소매치기가 엄청나게 많으니 가방 무조건 앞으로 매고 지퍼에 자물쇠를 거세요!",
            restaurants: [
                { name: "Trattoria da Enzo al 29 (로마)", type: "구글 4.7★ 현지인 트라토리아", menu: ["카치오 에 페페 (후추치즈 파스타)","까르보나라 (정통 로마식)","아티초크 요리"], mapQuery: "Trattoria+da+Enzo+al+29+Rome" },
                { name: "L'Antica Pizzeria da Michele (나폴리)", type: "세계 최고의 피자집", menu: ["마르게리타 피자","마리나라 피자"], mapQuery: "L+Antica+Pizzeria+da+Michele+Naples" },
                { name: "Gelateria Giolitti (로마)", type: "100년 전통 젤라또 명가", menu: ["피스타치오 젤라또","스트라치아텔라","살천딜라"], mapQuery: "Gelateria+Giolitti+Rome" }
            ]
        },
        "일본": {
            img: "일본.jpeg",
            currency: { code: "JPY", name: "일본 엔", flag: "🇯🇵" },
            iata: "OSA",  // 오사카/교토 권역
            tip: "지방 소도시 여행의 맛은 료칸과 온천입니다. 식당이나 편의점에서 현금만 받는 곳이 아직 많아서 트래블월렛뿐만 아니라 반드시 지폐와 동전지갑을 여유 있게 챙겨가야 합니다.",
            restaurants: [
                { name: "킨카쿠지 인근 유도후 (교토)", type: "두부 요리 전통 식당", menu: ["유도후 정식","두부 요리 코스","말차 두부 디저트"], mapQuery: "Yudofu+Kyoto+Kinkakuji" },
                { name: "구로몬 시장 (오사카)", type: "오사카 주방 거리 시장", menu: ["신선 참치회","굴 구이","타코야키 오리지널"], mapQuery: "Kuromon+Market+Osaka" },
                { name: "히츠마부시 비나야 (나고야)", type: "나고야 명물 장어 덮밥 전문", menu: ["히츠마부시 (장어 3단 즐기기)","장어 간 구이","마무리 오차즈케"], mapQuery: "Hitsumabushi+Bincho+Nagoya" }
            ]
        },
        "제주도": {
            img: "제주도.jpeg",
            currency: { code: "KRW", name: "대한민국 원", flag: "🇰🇷" },
            iata: "CJU",  // 제주국제공항
            tip: "바닷바람이 생각보다 매우 세서 예쁜 모자를 쓰면 날아가기 일쑤입니다! 꼭 끈이 달린 모자를 쓰거나 헤어스프레이로 강력하게 고정하세요. 렌터카 빌릴 때 완전자차 보험은 강력 추천합니다.",
            restaurants: [
                { name: "올래국수 (제주시)", type: "구글 4.5★ 현지인 국수 맛집", menu: ["고기국수","비빔국수","수육 세트"], mapQuery: "올래국수+제주시" },
                { name: "흑돼지거리 (서문시장 인근)", type: "제주 흑돼지 구이 골목", menu: ["삼겹살 흑돼지","목살 흑돼지","고사리 육개장"], mapQuery: "제주+흑돼지+거리" },
                { name: "오는정김밥 (성산)", type: "줄서는 제주 바다 뷰 김밥집", menu: ["참치 마요 김밥","스팸 김밥","멸치 볶음 주먹밥"], mapQuery: "오는정김밥+성산+제주" }
            ]
        },
        "중국": {
            img: "중국.JPG",
            currency: { code: "CNY", name: "중국 위안", flag: "🇨🇳" },
            iata: "PEK",  // 베이징 수도국제공항
            tip: "외국인은 알리페이 현지 등록이 복잡할 수 있습니다. 출국 전 반드시 '알리페이 투어패스'나 카드를 미리 연동해서 활성화하고 가셔야 밥 먹고 돈 낼 때 당황하지 않습니다. 대부분 현금을 안 받아요.",
            restaurants: [
                { name: "다동 베이징 덕 (大董, 베이징)", type: "미쉐린 1스타 베이징 덕 명가", menu: ["베이징 덕 (오리 구이)","오리 기름 볶음밥","오리 뼈 수프"], mapQuery: "Da+Dong+Roast+Duck+Beijing" },
                { name: "딘타이펑 (鼎泰豐, 상하이)", type: "세계적인 샤오롱바오 전문", menu: ["샤오롱바오 (소룡포)","트러플 샤오롱바오","새우 완탕"], mapQuery: "Din+Tai+Fung+Shanghai" },
                { name: "화이양 소면 (淮陽面, 난징)", type: "현지인 아침 필수 소면집", menu: ["양춘면 (심플 육수 소면)","비빔면","두장 (두유) 세트"], mapQuery: "Huaiyang+Noodle+Nanjing" }
            ]
        },
        "코타키나발루": {
            img: "코타키나발루.jpeg",
            currency: { code: "MYR", name: "말레이시아 링깃", flag: "🇲🇾" },
            iata: "BKI",  // 코타키나발루 국제공항
            tip: "세계 3대 석양으로 유명합니다. 하지만 비(건기/우기)가 언제 내릴지 모르니 '탄중아루 해변'의 일몰을 첫날부터 매일매일 시도하세요. 섬 투어 시 반입 금지 선크림(산호 파괴 성분)인지 꼭 체크하세요.",
            restaurants: [
                { name: "Welcome Seafood Restaurant", type: "구글 4.4★ 신선 해산물 전문", menu: ["버터 새우","칠리 크랩","볶음 조개"], mapQuery: "Welcome+Seafood+Restaurant+Kota+Kinabalu" },
                { name: "糖水街 (탕수이제, 야시장)", type: "코타키나발루 최대 야시장", menu: ["꼬치구이 생선","코코넛 아이스크림","연어 초밥"], mapQuery: "Night+Market+Kota+Kinabalu" },
                { name: "Kedai Kopi Fatt Kee", type: "현지인 아침 수프 명소", menu: ["박쿠테 (돼지 약재 갈비탕)","꽂게 박쿠테","우육면"], mapQuery: "Kedai+Kopi+Fatt+Kee+Kota+Kinabalu" }
            ]
        },
        "홍콩": {
            img: "홍콩.JPG",
            currency: { code: "HKD", name: "홍콩 달러", flag: "🇭🇰" },
            iata: "HKG",  // 홍콩 첵랍콕 공항
            tip: "심포니 오브 라이트를 가장 멋지게 보려면 구룡반도 스타의 거리로 가세요. 에어컨이 지나치게 강해서 한여름에 여행 가더라도 얇은 긴팔 가디건이나 바람막이는 '생존 필수품'입니다.",
            restaurants: [
                { name: "Tim Ho Wan (添好運)", type: "세계 최저가 미쉐린 딤섬", menu: ["베이크드 BBQ 포크 번 (차슈 파이)","에그 타르트","새우 라이스 롤 (하까우)"], mapQuery: "Tim+Ho+Wan+Hong+Kong" },
                { name: "澳洲牛奶公司 (호주 우유 회사)", type: "현지인 줄서는 경양식 찻집", menu: ["스크램블 에그 토스트","마카로니 수프","밀크티 (냉·온)"], mapQuery: "Australia+Dairy+Company+Hong+Kong" },
                { name: "Spring Moon (半島호텔)", type: "광둥 요리 파인다이닝", menu: ["북경 오리 2단 코스","XO 소스 볶음면","일품 샥스핀 스프"], mapQuery: "Spring+Moon+Peninsula+Hotel+Hong+Kong" }
            ]
        }
    };

    // 환율 캐시 (API 반복 호출 방지)
    let rateCache = null;
    let rateCacheTime = 0;

    async function fetchRates() {
        // 5분 캐시
        if (rateCache && Date.now() - rateCacheTime < 5 * 60 * 1000) return rateCache;
        try {
            const res = await fetch('https://open.er-api.com/v6/latest/KRW');
            const json = await res.json();
            if (json.result === 'success') {
                rateCache = json.rates;
                rateCacheTime = Date.now();
                return json.rates;
            }
        } catch(err) {
            console.warn('환율 API 오류:', err);
        }
        return null;
    }

    function renderExchangeRate(currency, rates) {
        const loading = document.getElementById('exchange-loading');
        const ratesDiv = document.getElementById('exchange-rates');

        // 제주도는 KRW이므로 환율 표기 불필요
        if (currency.code === 'KRW') {
            loading.style.display = 'none';
            ratesDiv.style.display = 'flex';
            ratesDiv.innerHTML = `<div style="color:#ccc; font-size:0.95rem;">🇰🇷 국내 여행지 — 별도 환전 불필요</div>`;
            return;
        }

        if (!rates) {
            loading.textContent = '환율 정보를 불러올 수 없습니다.';
            return;
        }

        const rate = rates[currency.code];
        if (!rate) { loading.textContent = '해당 통화 정보 없음'; return; }

        // 1 KRW → 현지 통화
        const perKrw = rate.toFixed(4);
        // 현지 통화 1단위 → KRW
        const perUnit = Math.round(1 / rate);

        loading.style.display = 'none';
        ratesDiv.style.display = 'flex';
        ratesDiv.innerHTML = `
            <div style="background:#2a2a2a; border-radius:8px; padding:12px 18px; text-align:center; min-width:140px;">
                <div style="font-size:1.5rem; margin-bottom:4px;">${currency.flag}</div>
                <div style="color:#fff; font-size:1.1rem; font-weight:700;">1,000 KRW</div>
                <div style="color:#E50914; font-size:0.75rem; margin:2px 0;">▼</div>
                <div style="color:#4ade80; font-size:1.2rem; font-weight:700;">${currency.code} ${(rate * 1000).toFixed(2)}</div>
            </div>
            <div style="background:#2a2a2a; border-radius:8px; padding:12px 18px; text-align:center; min-width:140px;">
                <div style="font-size:1.5rem; margin-bottom:4px;">${currency.flag}</div>
                <div style="color:#fff; font-size:1.1rem; font-weight:700;">${currency.code} 1</div>
                <div style="color:#E50914; font-size:0.75rem; margin:2px 0;">▼</div>
                <div style="color:#4ade80; font-size:1.2rem; font-weight:700;">₩ ${perUnit.toLocaleString()}</div>
            </div>
            <div style="background:#2a2a2a; border-radius:8px; padding:12px 18px; text-align:center; min-width:140px;">
                <div style="font-size:1.5rem; margin-bottom:4px;">${currency.flag}</div>
                <div style="color:#fff; font-size:1.1rem; font-weight:700;">${currency.code} 100</div>
                <div style="color:#E50914; font-size:0.75rem; margin:2px 0;">▼</div>
                <div style="color:#4ade80; font-size:1.2rem; font-weight:700;">₩ ${(perUnit * 100).toLocaleString()}</div>
            </div>
        `;
    }

    function renderRestaurants(restaurants) {
        const list = document.getElementById('restaurant-list');
        list.innerHTML = '';
        restaurants.forEach(r => {
            const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.mapQuery || r.name)}`;
            const card = document.createElement('a');
            card.href = mapUrl;
            card.target = '_blank';
            card.rel = 'noopener noreferrer';
            card.style.cssText = [
                'display:block; text-decoration:none;',
                'background:#1f1f1f; border-radius:10px; padding:14px 18px;',
                'border-left:3px solid #E50914;',
                'cursor:pointer; transition:background 0.18s, transform 0.18s;'
            ].join('');
            card.addEventListener('mouseenter', () => { card.style.background = '#252525'; card.style.transform = 'translateX(4px)'; });
            card.addEventListener('mouseleave', () => { card.style.background = '#1f1f1f'; card.style.transform = 'none'; });

            const menuBullets = r.menu.map(m =>
                `<span style="display:inline-block; background:#2a2a2a; color:#bbb; border-radius:20px; padding:3px 10px; font-size:0.82rem; margin:3px 3px 0 0;">${m}</span>`
            ).join('');

            card.innerHTML = `
                <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:7px;">
                    <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                        <span style="color:#fff; font-weight:700; font-size:1rem;">🍴 ${r.name}</span>
                        <span style="color:#666; font-size:0.8rem;">${r.type}</span>
                    </div>
                    <span style="color:#4a9eff; font-size:0.78rem; white-space:nowrap; display:flex; align-items:center; gap:3px;">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="#4a9eff"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                        구글맵에서 보기
                    </span>
                </div>
                <div style="color:#888; font-size:0.8rem; margin-bottom:6px;">🔥 인기 메뉴</div>
                <div>${menuBullets}</div>
            `;
            list.appendChild(card);
        });
    }

    function renderSkyscanner(cityName, iata) {
        const wrap = document.getElementById('skyscanner-wrap');
        if (!wrap) return;
        if (!iata) { wrap.style.display = 'none'; return; }

        // 스카이스캐너: 인천(ICN) → 목적지 항공권 최저가 검색
        const skyUrl = `https://www.skyscanner.co.kr/transport/flights/icn/${iata.toLowerCase()}/`;
        wrap.style.display = 'flex';
        wrap.innerHTML = `
            <a href="${skyUrl}" target="_blank" rel="noopener noreferrer"
               style="display:inline-flex; align-items:center; gap:10px;
                      background:linear-gradient(135deg,#0770e3,#05c3de);
                      color:#fff; text-decoration:none; border-radius:10px;
                      padding:14px 22px; font-weight:700; font-size:1rem;
                      transition:opacity 0.2s, transform 0.2s; width:100%; box-sizing:border-box;"
               onmouseover="this.style.opacity='0.88';this.style.transform='translateY(-2px)'"
               onmouseout="this.style.opacity='1';this.style.transform='none'">
                <svg width="28" height="28" viewBox="0 0 32 32" fill="white">
                    <path d="M27.7 14.3l-3.1-1.1-1.5-4.5c-.2-.6-.8-1-1.4-.9l-2.2.3-1.5-4.6c-.3-.9-1.3-1.4-2.2-1.1L5.5 6.6c-.9.3-1.4 1.3-1.1 2.2l1.5 4.6-2.1.9c-.6.3-.9.9-.8 1.5l.8 3.2c.2.6.7 1 1.4 1h.1l2.4-.4 1.1 3.3c.3.9 1.3 1.4 2.2 1.1l1.3-.5 1 3.1c.3.9 1.3 1.4 2.2 1.1l5.4-1.8c.9-.3 1.4-1.3 1.1-2.2l-1-3.1 1.3-.4c.9-.3 1.4-1.3 1.1-2.2l-.8-2.2 2.2-.2c.7-.1 1.2-.6 1.2-1.3 0-.5-.3-.9-.9-1.2z"/>
                </svg>
                <div>
                    <div style="font-size:0.8rem; opacity:0.85; font-weight:400;">✈️ 인천 → ${cityName} 항공권</div>
                    <div style="font-size:1.05rem;">스카이스캐너에서 최저가 검색하기 →</div>
                </div>
            </a>
        `;
    }

    const detailOverlay = document.getElementById('detail-overlay');
    const closeDetailBtn = document.getElementById('close-detail');

    // 포스터 클릭 시 디테일 모달 팝업
    document.querySelectorAll('.poster-container').forEach(poster => {
        poster.addEventListener('click', async () => {
            const cityName = poster.querySelector('.poster-name').textContent;
            const data = countryTips[cityName];

            // 환율 로딩 상태 초기화
            const loading = document.getElementById('exchange-loading');
            const ratesDiv = document.getElementById('exchange-rates');
            loading.textContent = '환율 불러오는 중...';
            loading.style.display = 'inline';
            ratesDiv.style.display = 'none';
            ratesDiv.innerHTML = '';

            if (data) {
                document.getElementById('detail-img').src = data.img;
                document.getElementById('detail-title').textContent = cityName;
                document.getElementById('detail-tip').textContent = data.tip;
                renderRestaurants(data.restaurants);
                // 스카이스캐너 버튼 렌더
                renderSkyscanner(cityName, data.iata);
            } else {
                document.getElementById('detail-img').src = poster.querySelector('img').src;
                document.getElementById('detail-title').textContent = cityName;
                document.getElementById('detail-tip').textContent = "현재 이 여행지에 대한 팁을 업데이트 중입니다. 기대해 주세요!";
                document.getElementById('restaurant-list').innerHTML = '';
                document.getElementById('skyscanner-wrap').style.display = 'none';
            }

            // Show Modal
            detailOverlay.classList.add('active');

            // 환율 비동기 로드
            if (data && data.currency) {
                const rates = await fetchRates();
                renderExchangeRate(data.currency, rates);
            } else {
                loading.textContent = '환율 정보 없음';
            }
        });
    });

    closeDetailBtn.addEventListener('click', () => {
        detailOverlay.classList.remove('active');
    });
    detailOverlay.addEventListener('click', (e) => {
        if(e.target === detailOverlay) detailOverlay.classList.remove('active');
    });
});

/* ==========================================================================
   Profile & Modals Logic
   ========================================================================== */
const profileBtn = document.getElementById('profile-btn');
const modalOverlay = document.getElementById('modal-overlay');
const loginModal = document.getElementById('login-modal');
const contactModal = document.getElementById('contact-modal');
const closeBtns = document.querySelectorAll('.modal-close');

const loginForm = document.getElementById('login-form');
const contactForm = document.getElementById('contact-form');
const userNameDisplay = document.getElementById('user-greeting');

let isLoggedIn = false;
let currentUserName = '';
let currentUserEmail = '';

// Open Modal
profileBtn.addEventListener('click', () => {
    modalOverlay.classList.add('active');
    if(isLoggedIn) {
        loginModal.style.display = 'none';
        contactModal.style.display = 'flex';
    } else {
        loginModal.style.display = 'flex';
        contactModal.style.display = 'none';
        
        // Reset inputs
        const nameInput = document.getElementById('login-name');
        if(nameInput) nameInput.focus();
    }
});

// Close Modal
const closeModal = () => {
    modalOverlay.classList.remove('active');
};

closeBtns.forEach(btn => btn.addEventListener('click', closeModal));
modalOverlay.addEventListener('click', (e) => {
    if(e.target === modalOverlay) closeModal();
});

// Login Handler
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    currentUserName = document.getElementById('login-name').value.trim();
    currentUserEmail = document.getElementById('login-email').value.trim();
    
    if(currentUserName && currentUserEmail) {
        isLoggedIn = true;
        // Switch view
        loginModal.style.display = 'none';
        userNameDisplay.innerText = currentUserName;
        contactModal.style.display = 'flex';
        
        const msgInput = document.getElementById('contact-msg');
        if(msgInput) msgInput.focus();
    }
});

// Contact/Email Handler
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('contact-msg').value.trim();
    
    if(msg) {
        const adminEmail = 'gakong@dongyang.ac.kr';
        const subject = encodeURIComponent(`[TravelFlix] ${currentUserName}님의 문의/요청`);
        const body = encodeURIComponent(
            `보낸 사람: ${currentUserName} (${currentUserEmail})\n\n` +
            `내용:\n${msg}`
        );
        
        // Trigger mail client
        window.location.href = `mailto:${adminEmail}?subject=${subject}&body=${body}`;
        
        // Clean up and close
        document.getElementById('contact-msg').value = '';
        closeModal();
    }
});

/* ==========================================================================
   Share Tip Modal Logic
   ========================================================================== */
const shareTipBtn = document.getElementById('share-tip-btn');

if (shareTipBtn) {
    shareTipBtn.addEventListener('click', () => {
        const detailTitle = document.getElementById('detail-title');
        let loc = '';
        if (detailTitle) {
            loc = encodeURIComponent(detailTitle.textContent);
        }
        window.open(`share.html?location=${loc}`, '_blank');
    });
}

/* ==========================================================================
   게시판 링크 — 페이드아웃 전환
   ========================================================================== */
document.querySelectorAll('a[href="board.html"]').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        document.body.classList.add('page-fade-out');
        setTimeout(() => { location.href = 'board.html'; }, 260);
    });
});

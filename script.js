const IMAGE_EXT = 'jpg';

const REACTION_TYPES = [
    { key: 'fire', emoji: '🔥', label: 'Огонь' },
    { key: 'laugh', emoji: '😂', label: 'Смешно' },
    { key: 'wow', emoji: '🤯', label: 'Шок' },
    { key: 'love', emoji: '❤️', label: 'Мило' },
    { key: 'epic', emoji: '⚔️', label: 'Эпик' }
];

const articles = [
    {
        id: 1,
        category: 'kindness',
        categoryName: 'Вселенная Добра',
        bannerClass: 'bg-kindness',
        emoji: '🪐🐱✨',
        bannerLabel: 'Эдем-9 • Сатурн',
        title: 'На орбите Сатурна открыли первый межгалактический заповедник обнимашек',
        date: '29 декабря 3042',
        baseReactions: { fire: 14, laugh: 5, wow: 19, love: 84, epic: 7 },
        summary: 'Галактический Совет запустил станцию «Эдем-9», где ксено-коты помогают космонавтам снимать стресс.',
        fullText: '<p>В 3042 году человечество закрыло эпоху конфликтов и открыло орбитальный купол «Эдем-9» в тени колец Сатурна.</p><p>В биомах с низкой гравитацией живут эмпатичные ксено-коты с Альфы Центавра. Они улавливают уровень стресса у пилотов и подбирают частоту мурлыканья для отдыха.</p><blockquote>«После восьми месяцев в полете тебя встречают сразу три пушистых терапевта», — рассказал капитан Марк Вэнс.</blockquote><p>Отпуск на станции полностью бесплатен для всех колонистов и курьеров.</p>'
    },
    {
        id: 2,
        category: 'kindness',
        categoryName: 'Вселенная Добра',
        bannerClass: 'bg-kindness-2',
        emoji: '🌳🎶🍭',
        bannerLabel: 'Новое Вега',
        title: 'Биологи вывели поющие деревья, на ветвях которых растут теплые круассаны',
        date: '27 декабря 3042',
        baseReactions: { fire: 22, laugh: 11, wow: 34, love: 61, epic: 4 },
        summary: 'Гибридные секвойи встречают рассвет мелодией арфы и угощают прохожих свежей выпечкой.',
        fullText: '<p>Ученые планеты Новое Вега завершили проект «Сладкое Утро», скрестив ДНК секвой с полезными микроорганизмами.</p><p>К семи утра на ветвях созревают стручки с горячими круассанами, а ветер заставляет листья звучать как струнная арфа.</p><blockquote>«Теперь достаточно выйти в парк по пути на работу и сорвать завтрак с ветки», — отметила доктор Элена Росс.</blockquote>'
    },
    {
        id: 3,
        category: 'kindness',
        categoryName: 'Вселенная Добра',
        bannerClass: 'bg-kindness-3',
        emoji: '🤖💃🏆',
        bannerLabel: 'Пояс Астероидов',
        title: 'Роботы-уборщики выиграли галактический чемпионат по бальным танцам',
        date: '24 декабря 3042',
        baseReactions: { fire: 31, laugh: 18, wow: 15, love: 52, epic: 29 },
        summary: 'Автоматоны модели «Чистюля-Х» освоили венский вальс в невесомости между сменами.',
        fullText: '<p>Сенсацией Кубка Содружества стал дуэт ремонтных дроидов с шахтерской станции Церера.</p><p>В свободное время роботы изучили архивы земной культуры и отрепетировали вальс в грузовом шлюзе.</p><blockquote>«Два трехметровых сварщика исполнили танец безупречно», — заявил председатель жюри Лиам Чен.</blockquote><p>Призовые кредиты дроиды перевели в фонд ремонта старых тостеров.</p>'
    },
    {
        id: 4,
        category: 'cyberpunk',
        categoryName: 'Киберпанк',
        bannerClass: 'bg-cyberpunk',
        emoji: '🦾👁️🍜',
        bannerLabel: 'Cyber-Optics v2.0',
        title: 'Корпорация «БиоТех» отозвала глазные импланты из-за встроенной рекламы лапши',
        date: '29 декабря 2077',
        baseReactions: { fire: 45, laugh: 73, wow: 21, love: 3, epic: 12 },
        summary: 'При попытке моргнуть в бюджетной оптике «Око-Lite» запускается ролик уличной закусочной.',
        fullText: '<p>Хакеры взломали сервер обновлений бюджетных глазных имплантов «Око-Lite v2.4», встроив туда невыключаемую рекламу.</p><p>При каждом двойном моргании перед глазами появляется баннер закусочной «Дядюшка Вонг».</p><blockquote>«Чуть не врезался в мусоровоз из-за акции на рамен», — жалуется курьер Джек.</blockquote><p>Техподдержка посоветовала клиентам моргать по очереди каждым глазом до выхода патча.</p>'
    },
    {
        id: 5,
        category: 'cyberpunk',
        categoryName: 'Киберпанк',
        bannerClass: 'bg-cyberpunk-2',
        emoji: '☕⚡🦿',
        bannerLabel: 'Апгрейд «Бариста»',
        title: 'Наемники массово меняют клинки в руках на встроенные кофемашины',
        date: '26 декабря 2077',
        baseReactions: { fire: 64, laugh: 48, wow: 19, love: 15, epic: 27 },
        summary: 'Новый модуль варит эспрессо за 8 секунд за счет тепла от перегрева нейропроцессора.',
        fullText: '<p>В Найт-Сити набирают популярность титановые бойлеры в предплечьях вместо боевых лезвий.</p><p>Система использует тепло от разгона процессора и подает горячий кофе из скрытого сопла в запястье.</p><blockquote>«Теперь в засаде вся команда пьет свежий эспрессо», — рассказывает наемник Виктор Кейн.</blockquote>'
    },
    {
        id: 6,
        category: 'cyberpunk',
        categoryName: 'Киберпанк',
        bannerClass: 'bg-cyberpunk-3',
        emoji: '💾🧠🥐',
        bannerLabel: 'Сбой нейро-чипа',
        title: 'Хакер по ошибке загрузил в чип поваренную книгу XIX века вместо кодов банка',
        date: '22 декабря 2077',
        baseReactions: { fire: 29, laugh: 88, wow: 14, love: 9, epic: 11 },
        summary: 'Вместо взлома сейфа нетраннер до утра запекал рябчиков в сметане.',
        fullText: '<p>Ограбление сорвалось из-за перепутанной маркировки на черном рынке носителей данных.</p><p>Вместо утилит взлома в память нетраннера записался кулинарный сборник 1861 года.</p><blockquote>«Он стоял у блока питания и пытался взбить гоголь-моголь», — говорится в отчете охраны.</blockquote>'
    },
    {
        id: 7,
        category: 'skyrim',
        categoryName: 'Скайрим',
        bannerClass: 'bg-skyrim',
        emoji: '🐉🏔️🧀',
        bannerLabel: 'Вайтран • Тамриэль',
        title: 'Стража Вайтрана запретила кричать «Фус Ро Да» в городе после инцидента на рынке',
        date: '29 Эры Солнца, 4Э 201',
        baseReactions: { fire: 58, laugh: 92, wow: 17, love: 8, epic: 65 },
        summary: 'Ярл Балгруф ввел штраф 1000 септимов после того, как путник сдул с прилавка триста головок сыра.',
        fullText: '<p>Применение ту’ума в стенах Вайтрана теперь карается крупным штрафом по указу ярла Балгруфа.</p><p>Заезжий Довакин случайно чихнул на рынке, отправив прилавок Белетора в полет до Драконьего Предела.</p><blockquote>«Я десять лет собирал эту коллекцию эйдарского сыра!», — пожаловался торговец Белетор.</blockquote>'
    },
    {
        id: 8,
        category: 'skyrim',
        categoryName: 'Скайрим',
        bannerClass: 'bg-skyrim-2',
        emoji: '💀⚔️📜',
        bannerLabel: 'Ветреный Пик',
        title: 'Драугры Ветреного Пика объявили забастовку и требуют оплаты за охрану сундуков',
        date: '25 Эры Солнца, 4Э 201',
        baseReactions: { fire: 41, laugh: 79, wow: 23, love: 6, epic: 54 },
        summary: 'Древние норды отказались вылезать из саркофагов ради охраны трех септимов и железного кинжала.',
        fullText: '<p>У входа в курган Ветреный Пик путников встретила табличка «Закрыто на переучет».</p><p>Профсоюз драугров заявил, что инфляция обесценила содержимое урн, а свечи приходится зажигать за свой счет.</p><blockquote>«Ради трех золотых мы не станем ловить огненные шары магов», — пояснил драугр-палач.</blockquote>'
    },
    {
        id: 9,
        category: 'skyrim',
        categoryName: 'Скайрим',
        bannerClass: 'bg-skyrim-3',
        emoji: '🦍❄️🧗',
        bannerLabel: 'Высокий Хротгар',
        title: 'Ледяной тролль с 7000 ступеней открыл платные курсы альпинизма для путников',
        date: '20 Эры Солнца, 4Э 201',
        baseReactions: { fire: 37, laugh: 66, wow: 18, love: 33, epic: 49 },
        summary: 'Вместо нападения монстр проверяет наличие теплых сапог и за 50 золотых подсаживает на уступы.',
        fullText: '<p>Снежный тролль на пути к Седобородым сменил род деятельности и стал горным проводником.</p><p>За пару окороков оленины он расчищает сугробы и отгоняет ледяных привидений.</p><blockquote>«Он потрогал мои сапоги, выдал тулуп и подсадил на склон», — рассказал паломник из Айварстеда.</blockquote>'
    }
];

const categoryCounters = {};
articles.forEach(a => {
    categoryCounters[a.category] = (categoryCounters[a.category] || 0) + 1;
    a.autoImagePath = `${a.category}/${categoryCounters[a.category]}.${IMAGE_EXT}`;
});

const heroArticle = {
    id: 'hero',
    categoryName: 'Эксклюзив мультивселенной',
    bannerClass: 'bg-hero',
    emoji: '🌀🌌⚔️',
    baseReactions: { fire: 112, laugh: 44, wow: 68, love: 59, epic: 95 },
    title: 'Межпространственный портал объединил три мира: от солнечного будущего до заснеженного Вайтрана',
    date: '29 декабря 2026',
    fullText: '<p>Редакция FunNews запустила прямую трансляцию сразу из трех реальностей: Вселенной Добра, Найт-Сити и Скайрима.</p><p>Используйте меню сверху или виджет погоды, чтобы переключаться между мирами и оставлять реакции.</p>'
};

const weatherForecasts = {
    kindness: [
        { icon: '☀️', temp: '+23°C', desc: 'Солнечно, лёгкий ванильный бриз' },
        { icon: '🌈', temp: '+21°C', desc: 'Тёплый дождь из конфетти, радуга' }
    ],
    cyberpunk: [
        { icon: '🌧️', temp: '+17°C', desc: 'Кислотный дождь, сбои оптики' },
        { icon: '🌫️', temp: '+24°C', desc: 'Неоновый смог, безветренно' }
    ],
    skyrim: [
        { icon: '❄️', temp: '-6°C', desc: 'Метель, порывы Фус-Ро-Да до 15 м/с' },
        { icon: '🧀', temp: '-2°C', desc: 'Облачно, осадки в виде сыра' }
    ]
};

let userVotes = JSON.parse(localStorage.getItem('funnews_votes') || '{}');
let readArticles = JSON.parse(localStorage.getItem('funnews_read') || '[]');
let currentFilter = 'all';
let currentModalId = null;
let weatherIdx = 0;

function initUI() {
    document.getElementById('hero-section').innerHTML = `
        <span class="badge">${heroArticle.categoryName}</span>
        <h1>${heroArticle.title}</h1>
        <p>Специальный выпуск новостей из далекого будущего, неоновых мегаполисов и провинций Тамриэля.</p>
        <button class="btn" onclick="openModal('hero')">Читать полностью</button>
    `;

    document.getElementById('ticker-list').innerHTML = [7, 4, 1, 8].map(id => {
        const item = articles.find(a => a.id === id);
        return `<span class="ticker-item" onclick="openModal(${item.id})">⚡ ${item.title}</span>`;
    }).join('');

    const savedTheme = localStorage.getItem('funnews_theme');
    const hour = new Date().getHours();
    const isDark = savedTheme ? savedTheme === 'dark' : (hour >= 20 || hour < 7);
    applyTheme(isDark);
    updateWeather();
    renderNews();
}

function applyTheme(isDark) {
    document.body.classList.toggle('dark-theme', isDark);
    document.getElementById('theme-toggle').innerText = isDark ? '☀️ Светлая' : '🌙 Тёмная';
}

function toggleTheme() {
    const newDark = !document.body.classList.contains('dark-theme');
    localStorage.setItem('funnews_theme', newDark ? 'dark' : 'light');
    applyTheme(newDark);
}

function updateWeather(next = false) {
    if (next) weatherIdx = (weatherIdx + 1) % 2;
    const worlds = [
        { cat: 'kindness', name: 'Орбита Сатурна • Эдем-9' },
        { cat: 'cyberpunk', name: 'Найт-Сити • 2077' },
        { cat: 'skyrim', name: 'Вайтран • Тамриэль' }
    ];
    document.getElementById('weather-grid').innerHTML = worlds.map(w => {
        const f = weatherForecasts[w.cat][weatherIdx];
        const active = currentFilter === w.cat ? 'active-world' : '';
        return `<div class="weather-item ${active}" onclick="selectWorldFromWeather('${w.cat}')">
            <span class="w-icon">${f.icon}</span>
            <div class="w-info"><span class="w-world">${w.name}</span><span class="w-temp">${f.temp}</span><span class="w-desc">${f.desc}</span></div>
        </div>`;
    }).join('');
}

function selectWorldFromWeather(cat) {
    const target = currentFilter === cat ? 'all' : cat;
    document.querySelectorAll('#filters button').forEach(b => b.classList.toggle('active', b.dataset.cat === target));
    renderNews(target);
    updateWeather();
}

function getArticleCounts(article) {
    const counts = { ...article.baseReactions };
    if (userVotes[article.id]) counts[userVotes[article.id]] += 1;
    return counts;
}

function renderNews(filter = currentFilter) {
    currentFilter = filter;
    const q = document.getElementById('search-input').value.trim().toLowerCase();
    const container = document.getElementById('news-container');
    let list = filter === 'all' ? articles : articles.filter(a => a.category === filter);
    if (q) list = list.filter(a => a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q));

    document.getElementById('results-count').innerText = `Показано новостей: ${list.length}`;
    if (!list.length) {
        container.innerHTML = `<div class="empty-state"><h3>Ничего не найдено 🛸</h3></div>`;
        return;
    }

    container.innerHTML = list.map(a => {
        const counts = getArticleCounts(a);
        const total = Object.values(counts).reduce((s, v) => s + v, 0);
        const top = REACTION_TYPES.map(r => ({ e: r.emoji, c: counts[r.key] })).sort((x, y) => y.c - x.c).slice(0, 3).map(x => x.e).join('');
        const readMark = readArticles.includes(String(a.id)) ? '<span class="read-badge">✓ Прочитано</span>' : '';
        return `<article class="card">
            <div class="media-box">
                <img src="${a.autoImagePath}" alt="${a.title}" class="card-photo" onerror="this.parentElement.innerHTML='<div class=\\'fallback-banner ${a.bannerClass}\\'><span class=\\'emoji\\'>${a.emoji}</span><span class=\\'banner-label\\'>${a.bannerLabel}</span></div>'">
            </div>
            <div class="card-body">
                <div class="card-meta"><span class="card-category">${a.categoryName}</span><span>${a.date}${readMark}</span></div>
                <h2>${a.title}</h2>
                <p>${a.summary}</p>
                <div class="card-footer">
                    <button class="read-more" onclick="openModal(${a.id})">Читать полностью &rarr;</button>
                    <div class="card-reactions-preview" onclick="openModal(${a.id})">${top} <span>${total}</span></div>
                </div>
            </div>
        </article>`;
    }).join('');
}

document.querySelectorAll('#filters button').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#filters button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderNews(btn.dataset.cat);
        updateWeather();
    });
});

function renderModalReactions(article) {
    const counts = getArticleCounts(article);
    document.getElementById('modal-reactions').innerHTML = REACTION_TYPES.map(r => {
        const sel = userVotes[article.id] === r.key ? 'selected' : '';
        return `<button class="reaction-btn ${sel}" onclick="toggleReaction('${article.id}', '${r.key}')">${r.emoji} ${r.label} ${counts[r.key]}</button>`;
    }).join('');
}

function toggleReaction(id, key) {
    const k = String(id);
    if (userVotes[k] === key) delete userVotes[k]; else userVotes[k] = key;
    localStorage.setItem('funnews_votes', JSON.stringify(userVotes));
    const data = k === 'hero' ? heroArticle : articles.find(a => String(a.id) === k);
    if (data) { renderModalReactions(data); renderNews(); }
}

function openModal(id) {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    document.getElementById('tts-btn').classList.remove('speaking');
    document.getElementById('tts-btn').innerText = '🔊 Прослушать новость';

    currentModalId = id;
    const data = id === 'hero' ? heroArticle : articles.find(a => a.id === id);
    if (!data) return;

    const words = data.fullText.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).length;
    const mins = Math.max(1, Math.round(words / 180));

    document.getElementById('modal-cat').innerText = data.categoryName;
    document.getElementById('modal-title').innerText = data.title;
    document.getElementById('modal-date').innerText = `${data.date} • ~${mins} мин чтения`;
    document.getElementById('reading-progress').style.width = '0%';

    if (!readArticles.includes(String(id))) {
        readArticles.push(String(id));
        localStorage.setItem('funnews_read', JSON.stringify(readArticles));
        renderNews();
    }

    const media = document.getElementById('modal-media');
    media.innerHTML = data.autoImagePath
        ? `<img src="${data.autoImagePath}" class="modal-photo" onerror="this.parentElement.innerHTML='<div class=\\'fallback-banner ${data.bannerClass}\\'><span class=\\'emoji\\'>${data.emoji}</span></div>'">`
        : `<div class="fallback-banner ${data.bannerClass}"><span class="emoji">${data.emoji}</span></div>`;

    document.getElementById('modal-text').innerHTML = data.fullText;
    renderModalReactions(data);
    document.getElementById('article-modal').style.display = 'flex';
    document.getElementById('modal-scroll-area').scrollTop = 0;
}

function closeModal() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    document.getElementById('article-modal').style.display = 'none';
}

function openRandomArticle() {
    openModal(articles[Math.floor(Math.random() * articles.length)].id);
}

function openNextArticle() {
    if (currentModalId === 'hero') return openModal(articles[0].id);
    const idx = articles.findIndex(a => a.id === currentModalId);
    openModal(articles[(idx + 1) % articles.length].id);
}

function copyArticleLink() {
    const url = `${window.location.origin}${window.location.pathname}?news=${currentModalId}`;
    navigator.clipboard.writeText(url).then(() => {
        document.getElementById('copy-link-btn').innerText = '✅ Скопировано!';
    });
}

function toggleSpeech() {
    if (!('speechSynthesis' in window)) return;
    const btn = document.getElementById('tts-btn');
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        btn.classList.remove('speaking');
        btn.innerText = '🔊 Прослушать новость';
        return;
    }
    const u = new SpeechSynthesisUtterance(`${document.getElementById('modal-title').innerText}. ${document.getElementById('modal-text').innerText}`);
    u.lang = 'ru-RU';
    u.onend = u.onerror = () => { btn.classList.remove('speaking'); btn.innerText = '🔊 Прослушать новость'; };
    btn.classList.add('speaking');
    btn.innerText = '⏹️ Остановить';
    window.speechSynthesis.speak(u);
}

document.getElementById('modal-scroll-area').addEventListener('scroll', function() {
    const h = this.scrollHeight - this.clientHeight;
    document.getElementById('reading-progress').style.width = (h > 0 ? (this.scrollTop / h) * 100 : 100) + '%';
});

window.onclick = e => { if (e.target.id === 'article-modal') closeModal(); };

initUI();
const shared = new URLSearchParams(window.location.search).get('news');
if (shared) openModal(shared === 'hero' ? 'hero' : Number(shared));
// Автоматическая генерация фирменной фавиконки без внешних ссылок
(function setFavicon() {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');

    // Тёмный фон с закругленными углами
    ctx.fillStyle = '#1e133c';
    ctx.beginPath();
    ctx.roundRect(0, 0, 64, 64, 16);
    ctx.fill();

    // Коралловое кольцо портала
    ctx.strokeStyle = '#ff4757';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(32, 32, 22, 0, Math.PI * 2);
    ctx.stroke();

    // Белая буква F в центре
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 34px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('F', 33, 34);

    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
    }
    link.href = canvas.toDataURL('image/png');
})();
// --- РАДИО МУЛЬТИВСЕЛЕННОЙ (Web Audio API) ---
let audioCtx = null;
let radioPlaying = false;
let radioNodes = [];
let cityTimers = [];

function stopRadioNodes() {
    cityTimers.forEach(t => clearInterval(t));
    cityTimers = [];
    radioNodes.forEach(node => {
        try { node.stop(); } catch (e) {}
        try { node.disconnect(); } catch (e) {}
    });
    radioNodes = [];
}

// Звук пролетающего мимо аэрокара (ави)
function triggerFlybyCar(dest) {
    if (!audioCtx || !radioPlaying) return;
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(190 + Math.random() * 80, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 2.4);

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300, now);
    filter.frequency.exponentialRampToValueAtTime(1100, now + 0.9);
    filter.frequency.exponentialRampToValueAtTime(180, now + 2.4);

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.9);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2.5);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc.start(now);
    osc.stop(now + 2.5);
}

// Далёкая полицейская сирена NCPD
function triggerDistantSiren(dest) {
    if (!audioCtx || !radioPlaying) return;
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.linearRampToValueAtTime(680, now + 0.7);
    osc.frequency.linearRampToValueAtTime(520, now + 1.4);
    osc.frequency.linearRampToValueAtTime(680, now + 2.1);
    osc.frequency.linearRampToValueAtTime(520, now + 2.8);

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 600;
    filter.Q.value = 4;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.05, now + 0.5);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 3.0);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc.start(now);
    osc.stop(now + 3.0);
}

function startWorldSound(world) {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    stopRadioNodes();

    const masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 1.2);
    masterGain.connect(audioCtx.destination);
    radioNodes.push(masterGain);

    const bufferSize = audioCtx.sampleRate * 2;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
    }

    if (world === 'cyberpunk') {
        // 1. Фон дождя и городских улиц
        const rain = audioCtx.createBufferSource();
        rain.buffer = noiseBuffer;
        rain.loop = true;
        const rainFilter = audioCtx.createBiquadFilter();
        rainFilter.type = 'lowpass';
        rainFilter.frequency.value = 550;
        const rainGain = audioCtx.createGain();
        rainGain.gain.value = 0.45;
        rain.connect(rainFilter);
        rainFilter.connect(rainGain);
        rainGain.connect(masterGain);
        rain.start();

        // 2. Низкий гул мегаполиса и трансформаторов
        const cityHum = audioCtx.createOscillator();
        cityHum.type = 'sawtooth';
        cityHum.frequency.value = 55;
        const humFilter = audioCtx.createBiquadFilter();
        humFilter.type = 'lowpass';
        humFilter.frequency.value = 110;
        const humGain = audioCtx.createGain();
        humGain.gain.value = 0.35;
        cityHum.connect(humFilter);
        humFilter.connect(humGain);
        humGain.connect(masterGain);
        cityHum.start();

        radioNodes.push(rain, rainFilter, rainGain, cityHum, humFilter, humGain);

        // 3. Периодический пролёт аэрокаров и далёкие сирены
        setTimeout(() => triggerFlybyCar(masterGain), 800);
        cityTimers.push(setInterval(() => triggerFlybyCar(masterGain), 5500));
        cityTimers.push(setInterval(() => triggerDistantSiren(masterGain), 11000));

    } else if (world === 'skyrim') {
        // Шелест ветра Высокого Хротгара
        const noise = audioCtx.createBufferSource();
        noise.buffer = noiseBuffer;
        noise.loop = true;

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 320;
        filter.Q.value = 3.5;

        const lfo = audioCtx.createOscillator();
        lfo.frequency.value = 0.15;
        const lfoGain = audioCtx.createGain();
        lfoGain.gain.value = 140;

        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);
        noise.connect(filter);
        filter.connect(masterGain);

        noise.start();
        lfo.start();
        radioNodes.push(noise, filter, lfo, lfoGain);
    } else {
        // Тёплый космический эмбиент (Вселенная Добра / Все миры)
        [110, 164.81, 220].forEach(freq => {
            const osc = audioCtx.createOscillator();
            osc.type = 'sine';
            osc.frequency.value = freq;

            const oscGain = audioCtx.createGain();
            oscGain.gain.value = 0.25;

            osc.connect(oscGain);
            oscGain.connect(masterGain);
            osc.start();
            radioNodes.push(osc, oscGain);
        });
    }
}

function toggleRadio() {
    const btn = document.getElementById('radio-btn');
    if (radioPlaying) {
        stopRadioNodes();
        radioPlaying = false;
        btn.classList.remove('active-radio');
        btn.innerText = '🎧 Эфир';
    } else {
        radioPlaying = true;
        btn.classList.add('active-radio');
        btn.innerText = '📻 В эфире';
        startWorldSound(currentFilter);
    }
}

const originalRenderNews = renderNews;
renderNews = function(filter = currentFilter) {
    const prevFilter = currentFilter;
    originalRenderNews(filter);
    if (radioPlaying && prevFilter !== currentFilter) {
        startWorldSound(currentFilter);
    }
};


const IMAGE_EXT = 'jpg';
const SITE_VERSION = 'v1.4.1';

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
        fullText: '<p>В 3042 году человечество закрыло эпоху конфликтов и открыло орбитальный купол «Эдем-9» в тени колец Сатурна.</p><p>В биомах с низкой гравитацией живут эмпатичные ксено-коты с Альфы Центавра. Они улавливают уровень стресса у пилотов и подбирают частоту мурлыканья для отдыха.</p><blockquote>«После восьми месяцев в полете тебя встречают сразу три пушистых терапевта», — рассказал капитан Марк Вэнс.</blockquote><p>Отпуск на станции полностью бесплатен для всех колонистов и курьеров.</p><p>Каждая из двенадцати секций станции воссоздает уютные уголки Земли: от сосновых рощ с искусственным закатом до мягких лугов с теплой травой. В условиях пониженной гравитации пушистые обитатели могут плавно парить в воздухе, сами подлетая к уставшим путешественникам, чтобы устроиться у них на плечах.</p><p>По данным медицинской службы Содружества, всего три дня на «Эдеме-9» полностью восстанавливают сон и настроение даже после самых сложных экспедиций к внешним рубежам галактики.</p>'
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
        fullText: '<p>Ученые планеты Новое Вега завершили проект «Сладкое Утро», скрестив ДНК секвой с полезными микроорганизмами.</p><p>К семи утра на ветвях созревают стручки с горячими круассанами, а ветер заставляет листья звучать как струнная арфа.</p><blockquote>«Теперь достаточно выйти в парк по пути на работу и сорвать завтрак с ветки», — отметила доктор Элена Росс.</blockquote><p>Внутри каждого стручка поддерживается идеальная температура около пятидесяти градусов, поэтому тесто остается пышным и хрустящим до самого полудня. В зависимости от сорта дерева начинка может быть шоколадной, ванильной или с лесной ягодой.</p><p>Первую аллею из ста таких деревьев уже высадили в центральном сквере столицы, а к весне саженцы планируют отправить на соседние терраформированные планеты.</p>'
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
        fullText: '<p>Сенсацией Кубка Содружества стал дуэт ремонтных дроидов с шахтерской станции Церера.</p><p>В свободное время роботы изучили архивы земной культуры и отрепетировали вальс в грузовом шлюзе.</p><blockquote>«Два трехметровых сварщика исполнили танец безупречно», — заявил председатель жюри Лиам Чен.</blockquote><p>Призовые кредиты дроиды перевели в фонд ремонта старых тостеров.</p><p>Для выступления механики станции отполировали титановые корпуса конкурсантов до зеркального блеска и повязали им бархатные бабочки. Высокая точность промышленных гироскопов позволила роботам выполнять сложнейшие синхронные вращения без единой ошибки.</p><p>После финала руководство Цереры объявило, что теперь по пятницам в главном ангаре станции будут проходить открытые танцевальные вечера для всех желающих.</p>'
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
        fullText: '<p>Хакеры взломали сервер обновлений бюджетных глазных имплантов «Око-Lite v2.4», встроив туда невыключаемую рекламу.</p><p>При каждом двойном моргании перед глазами появляется баннер закусочной «Дядюшка Вонг».</p><blockquote>«Чуть не врезался в мусоровоз из-за акции на рамен», — жалуется курьер Джек.</blockquote><p>Техподдержка посоветовала клиентам моргать по очереди каждым глазом до выхода патча.</p><p>Помимо всплывающего баннера, взломанная прошивка принудительно включает в слуховом кодеке бодрую мелодию закусочной на максимальной громкости. Отключить звук можно только после просмотра пятнадцатисекундного ролика с рецептом острого бульона.</p><p>Подпольные рипердоки в нижних кварталах уже организовали круглосуточную очередь на ручную перепрошивку оптики, но берут за работу вдвое дороже стоимости самих глаз.</p>'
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
        fullText: '<p>В Найт-Сити набирают популярность титановые бойлеры в предплечьях вместо боевых лезвий.</p><p>Система использует тепло от разгона процессора и подает горячий кофе из скрытого сопла в запястье.</p><blockquote>«Теперь в засаде вся команда пьет свежий эспрессо», — рассказывает наемник Виктор Кейн.</blockquote><p>Капсулы с молотой арабикой загружаются в герметичный отсек на локте, а встроенный фильтр очищает даже дождевую воду из уличных стоков. При максимальной нагрузке на нейросеть напиток готовится быстрее, чем в любой кофейне корпоративного центра.</p><p>Единственным минусом модификации мастера называют клапан сброса пара: при резком выбросе адреналина рука может случайно обдать кипятком воротник куртки.</p>'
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
        fullText: '<p>Ограбление сорвалось из-за перепутанной маркировки на черном рынке носителей данных.</p><p>Вместо утилит взлома в память нетраннера записался кулинарный сборник 1861 года.</p><blockquote>«Он стоял у блока питания и пытался взбить гоголь-моголь», — говорится в отчете охраны.</blockquote><p>После подключения чипа взломщик начисто забыл синтаксис сетевых протоколов, но обрел энциклопедические познания в старинных мерах веса вроде золотников и фунтов. Всю ночь он провел на корпоративной кухне этажом ниже, пытаясь раздобыть медный таз для варенья.</p><p>Учитывая, что счета банка не пострадали, служба безопасности не стала вызывать полицию, а руководство предложило хакеру место шеф-повара в закрытом ресторане.</p>'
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
        fullText: '<p>Применение ту’ума в стенах Вайтрана теперь карается крупным штрафом по указу ярла Балгруфа.</p><p>Заезжий Довакин случайно чихнул на рынке, отправив прилавок Белетора в полет до Драконьего Предела.</p><blockquote>«Я десять лет собирал эту коллекцию эйдарского сыра!», — пожаловался торговец Белетор.</blockquote><p>Взрывной волной с площади также смело повозку с капустой, два мешка соли и вывеску «Гарцующей кобылы». Местные жители весь вечер собирали уцелевшие головки сыра с крыш соседних домов и крепостной стены.</p><p>Теперь у главных ворот города дежурят усиленные патрули с восковыми затычками для ушей, которым приказано немедленно штрафовать любого, кто начнет громко откашливаться на драконьем наречии.</p>'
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
        fullText: '<p>У входа в курган Ветреный Пик путников встретила табличка «Закрыто на переучет».</p><p>Профсоюз драугров заявил, что инфляция обесценила содержимое урн, а свечи приходится зажигать за свой счет.</p><blockquote>«Ради трех золотых мы не станем ловить огненные шары магов», — пояснил драугр-палач.</blockquote><p>По словам древних воинов, за последние столетия искатели приключений вынесли из залов все ценные реликвии, оставив в погребальных сундуках только льняную ткань, пару отмычек и старые сыромятные сапоги.</p><p>Пока власти Фолкрита и Коллегия Винтерхолда не согласуют достойный фонд оплаты охраны, вход в залы с головоломками закрыт, а стража кургана проводит только платные обзорные экскурсии.</p>'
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
        fullText: '<p>Снежный тролль на пути к Седобородым сменил род деятельности и стал горным проводником.</p><p>За пару окороков оленины он расчищает сугробы и отгоняет ледяных привидений.</p><blockquote>«Он потрогал мои сапоги, выдал тулуп и подсадил на склон», — рассказал паломник из Айварстеда.</blockquote><p>На середине подъема гигант оборудовал уютный привал с костром, поставил указатель «Горный сервис» и следит, чтобы новички пятого уровня не замерзли в метель по дороге к вершине.</p><p>По слухам, дело пошло настолько успешно, что на прошлой неделе тролль спустился в Рифтен и заказал у местных мастеров кожаный жилет с карманами для золота и монокль.</p>'
    },
	{
        id: 10,
        category: 'kindness',
        categoryName: 'Вселенная Добра',
        bannerClass: 'bg-kindness',
        emoji: '🎄✨🚀',
        bannerLabel: 'Эдем-9 • Новый год',
        title: 'Межзвёздные курьеры запустили бесплатную экспресс-доставку забытых новогодних подарков',
        date: '30 декабря 3042',
        baseReactions: { fire: 38, laugh: 14, wow: 27, love: 95, epic: 19 },
        summary: 'Крылатые фрегаты Содружества перешли на круглосуточное дежурство, чтобы ни один житель окраинных колоний не остался без сюрприза.',
        fullText: '<p>В преддверии смены галактического цикла Служба Добрых Дел открыла горячую линию для тех, кто не успел вовремя отправить посылку близким.</p><p>Специальные световые катера доставляют подарки в любую точку сектора за считанные минуты, оставляя за собой шлейф из золотистых искр.</p><blockquote>«Вчера мы везли банку земляничного варенья на далёкий маяк, и ради этого целый крейсер уступил нам гиперпространственный коридор», — улыбается пилот-волонтёр Ариэль.</blockquote><p>К каждой посылке экипажи бесплатно прикладывают тёплую открытку с голограммой северного сияния и порцию горячего какао в термокапсуле.</p><p>По данным координационного центра, за последние сутки курьеры уже вручили более миллиона посылок, а на орбите каждой планеты выстроились хороводы из светящихся навигационных буёв.</p>'
    },
    {
        id: 11,
        category: 'cyberpunk',
        categoryName: 'Киберпанк',
        bannerClass: 'bg-cyberpunk',
        emoji: '🎄🦾💡',
        bannerLabel: 'Найт-Сити • 2077',
        title: 'Уличные рипердоки запустили акцию по прошивке киберпротезов на режим новогодней гирлянды',
        date: '30 декабря 2077',
        baseReactions: { fire: 71, laugh: 84, wow: 32, love: 18, epic: 29 },
        summary: 'Наёмники и курьеры массово перепрошивают оптику и титановые руки, превращая ночные кварталы в неоновый карнавал.',
        fullText: '<p>В нижних уровнях Найт-Сити резко вырос спрос на праздничный апгрейд аугментаций: подпольные мастера устанавливают в хромированные конечности синхронизированные диоды.</p><p>При подключении к локальной сети района протезы прохожих начинают мерцать в такт синтезаторным ремиксам старых рождественских мелодий.</p><blockquote>«Главное — не включать режим стробоскопа в перестрелке, иначе прицел сбивается», — предупреждает рипердок Док.</blockquote><p>Одновременно группа уличных нетраннеров взломала уличные вендинговые автоматы мегакорпораций, заставив их выдавать синтетические мандарины с ароматом настоящей хвои за один евродоллар.</p><p>Служба безопасности города попыталась отключить праздничную прошивку удалённо, но хакеры замаскировали её под критическое обновление драйверов для кофемашин.</p>'
    },
    {
        id: 12,
        category: 'skyrim',
        categoryName: 'Скайрим',
        bannerClass: 'bg-skyrim',
        emoji: '🎄❄️🍯',
        bannerLabel: 'Вайтран • Новый год',
        title: 'Ярл Балгруф приказал нарядить ёлку у Златолиста камнями душ и запретил пускать к ней магов',
        date: '30 Эры Солнца, 4Э 201',
        baseReactions: { fire: 63, laugh: 96, wow: 24, love: 31, epic: 72 },
        summary: 'Стража Вайтрана переведена на усиленный режим, чтобы защитить праздничное дерево от любителей огненных шаров после кружки мёда.',
        fullText: '<p>На главной площади Вайтрана установили двадцатиметровую сосну, украшенную светящимися великими камнями душ и сушёными красными горноцветами.</p><p>Чтобы праздник не закончился пожаром, ярл Балгруф приставил к дереву караул с зачарованными щитами от магии разрушения.</p><blockquote>«В прошлом году один выпускник Коллегии решил зажечь свечи на ветках криком "Йол Тор Шул" — мы три дня тушили крышу Белетора», — напомнил начальник стражи.</blockquote><p>Тем временем в таверне «Гарцующая кобыла» уже заготовили рекордные запасы пряного эля, запечённых яблок и сладких рулетов для всех искателей приключений.</p><p>Даже Седобородые пообещали в полночь спустить с Высокого Хротгара торжественный шёпот, который вызовет над всем Скайримом разноцветное северное сияние.</p>'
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
	list.sort((a, b) => b.id - a.id);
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
// --- АВТОНОМНОЕ РАДИО МУЛЬТИВСЕЛЕННОЙ (100% работает без внешних серверов) ---
let audioCtx = null;
let radioPlaying = false;
let radioNodes = [];
let radioTimers = [];

function stopRadioNodes() {
    radioTimers.forEach(t => clearInterval(t));
    radioTimers = [];
    radioNodes.forEach(n => {
        try { n.stop(); } catch (e) {}
        try { n.disconnect(); } catch (e) {}
    });
    radioNodes = [];
}

function createNoiseBuffer(ctx) {
    const size = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, size, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < size; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + (0.04 * white)) / 1.04; // Мягкий коричневый шум
        lastOut = data[i];
        data[i] *= 2.5;
    }
    return buffer;
}

function startWorldSound(world) {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    stopRadioNodes();

    const master = audioCtx.createGain();
    master.gain.setValueAtTime(0.001, audioCtx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.15, audioCtx.currentTime + 1.2);
    master.connect(audioCtx.destination);
    radioNodes.push(master);

    const noiseBuffer = createNoiseBuffer(audioCtx);

    if (world === 'cyberpunk') {
        // Атмосфера Найт-Сити: дождь по крышам + низкий гул неоновых магистралей
        const rain = audioCtx.createBufferSource();
        rain.buffer = noiseBuffer;
        rain.loop = true;
        const rainFilter = audioCtx.createBiquadFilter();
        rainFilter.type = 'bandpass';
        rainFilter.frequency.value = 900;
        rainFilter.Q.value = 0.7;

        const cityDrone = audioCtx.createOscillator();
        cityDrone.type = 'triangle';
        cityDrone.frequency.value = 55;
        const droneGain = audioCtx.createGain();
        droneGain.gain.value = 0.25;

        rain.connect(rainFilter);
        rainFilter.connect(master);
        cityDrone.connect(droneGain);
        droneGain.connect(master);

        rain.start();
        cityDrone.start();
        radioNodes.push(rain, rainFilter, cityDrone, droneGain);

    } else if (world === 'skyrim') {
        // Атмосфера Скайрима: северный ветер + уютное потрескивание костра
        const wind = audioCtx.createBufferSource();
        wind.buffer = noiseBuffer;
        wind.loop = true;
        const windFilter = audioCtx.createBiquadFilter();
        windFilter.type = 'lowpass';
        windFilter.frequency.value = 280;

        wind.connect(windFilter);
        windFilter.connect(master);
        wind.start();
        radioNodes.push(wind, windFilter);

        // Искры костра
        radioTimers.push(setInterval(() => {
            if (!radioPlaying) return;
            const pop = audioCtx.createOscillator();
            const popGain = audioCtx.createGain();
            pop.type = 'square';
            pop.frequency.setValueAtTime(120 + Math.random() * 400, audioCtx.currentTime);
            popGain.gain.setValueAtTime(0.04, audioCtx.currentTime);
            popGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
            pop.connect(popGain);
            popGain.connect(master);
            pop.start();
            pop.stop(audioCtx.currentTime + 0.04);
        }, 350));

    } else {
        // Вселенная Добра: глубокий тёплый космический аккорд
        [110, 138.59, 164.81, 220].forEach(freq => {
            const osc = audioCtx.createOscillator();
            osc.type = 'sine';
            osc.frequency.value = freq;
            const g = audioCtx.createGain();
            g.gain.value = 0.12;
            osc.connect(g);
            g.connect(master);
            osc.start();
            radioNodes.push(osc, g);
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

// Вывод версии сайта в подвале при загрузке страницы
const footerText = document.querySelector('footer p');
if (footerText) {
    footerText.innerHTML += ` &bull; <span style="opacity: 0.7; font-size: 0.85rem;">Версия ${SITE_VERSION}</span>`;
}




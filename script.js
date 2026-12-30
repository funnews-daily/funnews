const IMAGE_EXT = 'jpg';
const SITE_VERSION = 'v1.4.2';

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
        date: '29 декабря 3042',
        baseReactions: { fire: 14, laugh: 5, wow: 19, love: 84, epic: 7 },
        translations: {
            ru: {
                title: 'На орбите Сатурна открыли первый межгалактический заповедник обнимашек',
                summary: 'Галактический Совет запустил станцию «Эдем-9», где ксено-коты помогают космонавтам снимать стресс.',
                fullText: '<p>В 3042 году человечество закрыло эпоху конфликтов и открыло орбитальный купол «Эдем-9» в тени колец Сатурна.</p><p>В биомах с низкой гравитацией живут эмпатичные ксено-коты с Альфы Центавра. Они улавливают уровень стресса у пилотов и подбирают частоту мурлыканья для отдыха.</p><blockquote>«После восьми месяцев в полете тебя встречают сразу три пушистых терапевта», — рассказал капитан Марк Вэнс.</blockquote><p>Отпуск на станции полностью бесплатен для всех колонистов и курьеров.</p>'
            },
            en: {
                title: 'First Intergalactic Cuddle Sanctuary Opens in Saturn’s Orbit',
                summary: 'The Galactic Council has launched Station Eden-9, where xeno-cats help astronauts relieve stress.',
                fullText: '<p>In 3042, humanity closed the era of conflicts and opened the orbital dome Eden-9 in the shadow of Saturn’s rings.</p><p>Empathetic xeno-cats from Alpha Centauri live in low-gravity biomes, matching their purring frequencies to pilots’ stress levels.</p><blockquote>"After eight months in flight, three fluffy therapists greet you at once," said Captain Mark Vance.</blockquote><p>Vacations on the station are completely free for all colonists and couriers.</p>'
            },
            lore: {
                langLabel: 'Песнь Эдема-9',
                title: '✨ Lumi-Kora Saturnia: Aether-Felis Sanctum Eden-9 ✨',
                summary: 'Sol-Pax Concilium openia Eden-9 orbita, ubi xeno-felis purr-harmonia piloti-stress dissolvia.',
                fullText: '<p><em>[Хроника Света Эдема-9]:</em></p><p>Anno 3042 Sol-Terra pax-era celebrata est. Supra Saturnia-annuli, kupola <strong>Eden-9</strong> lumina-porta aperuit.</p><p>Alpha-Centauri xeno-felis in mikro-gravitas volitant et purr-resonantia ad animam piloti mittunt.</p><blockquote>«Post octo menses in astris, tres felis-therapeutae te amplexant», — dixit Kapitan Mark Vance.</blockquote>'
            }
        }
    },
    {
        id: 2,
        category: 'kindness',
        categoryName: 'Вселенная Добра',
        bannerClass: 'bg-kindness-2',
        emoji: '🌳🎶🍭',
        bannerLabel: 'Новое Вега',
        date: '27 декабря 3042',
        baseReactions: { fire: 22, laugh: 11, wow: 34, love: 61, epic: 4 },
        translations: {
            ru: {
                title: 'Биологи вывели поющие деревья, на ветвях которых растут теплые круассаны',
                summary: 'Гибридные секвойи встречают рассвет мелодией арфы и угощают прохожих свежей выпечкой.',
                fullText: '<p>Ученые планеты Новое Вега завершили проект «Сладкое Утро», скрестив ДНК секвой с полезными микроорганизмами.</p><p>К семи утра на ветвях созревают стручки с горячими круассанами, а ветер заставляет листья звучать как струнная арфа.</p><blockquote>«Теперь достаточно выйти в парк по пути на работу и сорвать завтрак с ветки», — отметила доктор Элена Росс.</blockquote>'
            },
            en: {
                title: 'Biologists Breed Singing Trees That Grow Warm Croissants on Their Branches',
                summary: 'Hybrid sequoias greet the dawn with harp melodies and treat passersby to fresh pastries.',
                fullText: '<p>Scientists on New Vega have completed Project Sweet Morning by splicing sequoia DNA with beneficial micro-flora.</p><p>By 7 AM, pods of warm croissants ripen on the branches while the breeze makes the leaves resonate like a harp.</p><blockquote>"Now you just walk through the park and pick breakfast right off a branch," noted Dr. Elena Ross.</blockquote>'
            },
            lore: {
                langLabel: 'Гармония Веги',
                title: '🎶 Arbor-Melodia Nova Vega: Dulcis-Panis in Ramis 🥐',
                summary: 'Bio-artifices Sequoia-harpa creaverunt, quae aurora-canto et calidis panis viatores donant.',
                fullText: '<p><em>[Запись Био-Сада Новой Веги]:</em></p><p>Proiectum <strong>«Dulcis Aurora»</strong> completum est. Hora septima in ramis siliquae cum calidis panis maturescunt, dum ventus folia quasi harpa-chorda tangit.</p><blockquote>«Nunc in horto ambula et ientaculum de ramo carpe», — cantavit Doctora Elena Ross.</blockquote>'
            }
        }
    },
    {
        id: 3,
        category: 'kindness',
        categoryName: 'Вселенная Добра',
        bannerClass: 'bg-kindness-3',
        emoji: '🤖💃🏆',
        bannerLabel: 'Пояс Астероидов',
        date: '24 декабря 3042',
        baseReactions: { fire: 31, laugh: 18, wow: 15, love: 52, epic: 29 },
        translations: {
            ru: {
                title: 'Роботы-уборщики выиграли галактический чемпионат по бальным танцам',
                summary: 'Автоматоны модели «Чистюля-Х» освоили венский вальс в невесомости между сменами.',
                fullText: '<p>Сенсацией Кубка Содружества стал дуэт ремонтных дроидов с шахтерской станции Церера.</p><p>В свободное время роботы изучили архивы земной культуры и отрепетировали вальс в грузовом шлюзе.</p><blockquote>«Два трехметровых сварщика исполнили танец безупречно», — заявил председатель жюри Лиам Чен.</blockquote>'
            },
            en: {
                title: 'Cleaning Robots Win Galactic Ballroom Dancing Championship',
                summary: 'CleanBot-X automatons mastered the Viennese Waltz in zero gravity between shifts.',
                fullText: '<p>A duo of repair droids from Ceres mining station became the sensation of the Commonwealth Cup.</p><p>In their spare time, the robots studied Earth culture archives and rehearsed the waltz in a cargo airlock.</p><blockquote>"Two three-meter welders performed the dance flawlessly," said jury chairman Liam Chen.</blockquote>'
            },
            lore: {
                langLabel: 'Код Цереры',
                title: '🤖 Mech-Valtz Victoria: Automata «Puri-X» in Astra-Choro 🏆',
                summary: 'Droides stationis Ceres inter labores gravitas-valtz didicerunt et tropaeum galaxiae vicerunt.',
                fullText: '<p><em>[Протокол Кубка Содружества]:</em></p><p>Duo droides reparatores de <strong>Ceres-Station</strong> sensatio facti sunt. Gyroscopia industrialia rotationes sine errore perfecerunt.</p><blockquote>«Duo fabri tri-metrales saltationem perfecte egerunt», — dixit Praeses Liam Chen.</blockquote>'
            }
        }
    },
    {
        id: 4,
        category: 'cyberpunk',
        categoryName: 'Киберпанк',
        bannerClass: 'bg-cyberpunk',
        emoji: '🦾👁️🍜',
        bannerLabel: 'Cyber-Optics v2.0',
        date: '29 декабря 2077',
        baseReactions: { fire: 45, laugh: 73, wow: 21, love: 3, epic: 12 },
        translations: {
            ru: {
                title: 'Корпорация «БиоТех» отозвала глазные импланты из-за встроенной рекламы лапши',
                summary: 'При попытке моргнуть в бюджетной оптике «Око-Lite» запускается ролик уличной закусочной.',
                fullText: '<p>Хакеры взломали сервер обновлений бюджетных глазных имплантов «Око-Lite v2.4», встроив туда невыключаемую рекламу.</p><p>При каждом двойном моргании перед глазами появляется баннер закусочной «Дядюшка Вонг».</p><blockquote>«Чуть не врезался в мусоровоз из-за акции на рамен», — жалуется курьер Джек.</blockquote>'
            },
            en: {
                title: 'BioTech Recalls Ocular Implants Over Unskippable Noodle Ads',
                summary: 'Blinking twice in budget Oko-Lite optics triggers a street food commercial.',
                fullText: '<p>Netrunners breached the firmware server for budget Oko-Lite v2.4 ocular implants, injecting unskippable adware.</p><p>Every double-blink flashes a pop-up banner for Uncle Wong’s Noodle Stand across the user’s HUD.</p><blockquote>"Almost crashed into a garbage truck over a ramen promo," complained courier Jack.</blockquote>'
            },
            lore: {
                langLabel: 'Сленг Найт-Сити',
                title: '🦾 BioTech Recall: Oko-Lite Optics Hijacked by Ramen Adware 🍜',
                summary: 'Netrunners cracked budget Kiroshi-clones: double-blink triggers Uncle Wong noodle spam in HUD, choom.',
                fullText: '<p><em>[Перехват Сети Найт-Сити // Узел Уотсон]:</em></p><p>Some slick netrunners flatlined <strong>BioTech’s</strong> update daemon and injected unskippable ad-ware straight into Oko-Lite v2.4 firmware.</p><blockquote>«Almost zeroed myself into a corpo trash-hauler ‘cause of a 2-for-1 ramen pop-up in my Kiroshis, choom!» — flatlined courier Jack.</blockquote>'
            }
        }
    },
    {
        id: 5,
        category: 'cyberpunk',
        categoryName: 'Киберпанк',
        bannerClass: 'bg-cyberpunk-2',
        emoji: '☕⚡🦿',
        bannerLabel: 'Апгрейд «Бариста»',
        date: '26 декабря 2077',
        baseReactions: { fire: 64, laugh: 48, wow: 19, love: 15, epic: 27 },
        translations: {
            ru: {
                title: 'Наемники массово меняют клинки в руках на встроенные кофемашины',
                summary: 'Новый модуль варит эспрессо за 8 секунд за счет тепла от перегрева нейропроцессора.',
                fullText: '<p>В Найт-Сити набирают популярность титановые бойлеры в предплечьях вместо боевых лезвий.</p><p>Система использует тепло от разгона процессора и подает горячий кофе из скрытого сопла в запястье.</p><blockquote>«Теперь в засаде вся команда пьет свежий эспрессо», — рассказывает наемник Виктор Кейн.</blockquote>'
            },
            en: {
                title: 'Mercenaries Swap Mantis Blades for Built-In Espresso Machines',
                summary: 'New forearm module brews coffee in 8 seconds using heat from an overclocked neuroprocessor.',
                fullText: '<p>Titanium forearm boilers are replacing combat blades across Night City.</p><p>The cyberware harvests heat from processor overclocking and dispenses fresh espresso from a wrist nozzle.</p><blockquote>"Now the whole squad drinks hot espresso during stakeouts," says merc Victor Kane.</blockquote>'
            },
            lore: {
                langLabel: 'Сленг Найт-Сити',
                title: '☕ Chrome Upgrade: Solos Swapping Mantis Blades for Wrist-Espresso 🦾',
                summary: 'New ripper-mod uses overclocked neuro-deck heat to brew synth-caff in 8 secs flat, no eddies wasted.',
                fullText: '<p><em>[Сводка Рипердоков // Кабуки]:</em></p><p>Night City solos are ditching Mantis Blades for titanium forearm boilers. Overclock your cyberdeck, bleed the heat, and pull a shot right from your wrist-nozzle.</p><blockquote>«Whole crew’s sipping preem espresso mid-gig while Arasaka gonks freeze outside», — solo Victor Kane.</blockquote>'
            }
        }
    },
    {
        id: 6,
        category: 'cyberpunk',
        categoryName: 'Киберпанк',
        bannerClass: 'bg-cyberpunk-3',
        emoji: '💾🧠🥐',
        bannerLabel: 'Сбой нейро-чипа',
        date: '22 декабря 2077',
        baseReactions: { fire: 29, laugh: 88, wow: 14, love: 9, epic: 11 },
        translations: {
            ru: {
                title: 'Хакер по ошибке загрузил в чип поваренную книгу XIX века вместо кодов банка',
                summary: 'Вместо взлома сейфа нетраннер до утра запекал рябчиков в сметане.',
                fullText: '<p>Ограбление сорвалось из-за перепутанной маркировки на черном рынке носителей данных.</p><p>Вместо утилит взлома в память нетраннера записался кулинарный сборник 1861 года.</p><blockquote>«Он стоял у блока питания и пытался взбить гоголь-моголь», — говорится в отчете охраны.</blockquote>'
            },
            en: {
                title: 'Netrunner Accidentally Slots 19th-Century Cookbook Instead of Bank ICE-Breakers',
                summary: 'Instead of cracking the vault, the hacker spent until dawn roasting grouse in sour cream.',
                fullText: '<p>A major heist failed due to mislabeled shards on the black market.</p><p>Instead of breach protocols, an 1861 culinary encyclopedia uploaded straight into the netrunner’s wetware.</p><blockquote>"He was standing by the server rack trying to whisk eggnog," the security report states.</blockquote>'
            },
            lore: {
                langLabel: 'Сленг Найт-Сити',
                title: '💾 Shard Glitch: Netrunner Slotted 1861 Cookbook Instead of Bank Daemons 🧠',
                summary: 'Black-market chip mix-up had a decker whipping gogol-mogol in Arasaka sub-basement instead of zeroing ICE.',
                fullText: '<p><em>[Лог Службы Безопасности]:</em></p><p>Gonks at the Kabuki shard-market swapped the labels. Decker slotted an 1861 vintage recipe chip and completely forgot TCP/IP syntax.</p><blockquote>«Found him by the mainframe asking corpos for a copper jam-basin, choom», — SecOps log.</blockquote>'
            }
        }
    },
    {
        id: 7,
        category: 'skyrim',
        categoryName: 'Скайрим',
        bannerClass: 'bg-skyrim',
        emoji: '🐉🏔️🧀',
        bannerLabel: 'Вайтран • Тамриэль',
        date: '29 Эры Солнца, 4Э 201',
        baseReactions: { fire: 58, laugh: 92, wow: 17, love: 8, epic: 65 },
        translations: {
            ru: {
                title: 'Стража Вайтрана запретила кричать «Фус Ро Да» в городе после инцидента на рынке',
                summary: 'Ярл Балгруф ввел штраф 1000 септимов после того, как путник сдул с прилавка триста головок сыра.',
                fullText: '<p>Применение ту’ума в стенах Вайтрана теперь карается крупным штрафом по указу ярла Балгруфа.</p><p>Заезжий Довакин случайно чихнул на рынке, отправив прилавок Белетора в полет до Драконьего Предела.</p><blockquote>«Я десять лет собирал эту коллекцию эйдарского сыра!», — пожаловался торговец Белетор.</blockquote>'
            },
            en: {
                title: 'Whiterun Guards Ban "Fus Ro Dah" Shouts Inside City Walls After Market Incident',
                summary: 'Jarl Balgruuf issued a 1,000-septim fine after a traveler blasted 300 cheese wheels off a stall.',
                fullText: '<p>Using the Thu’um within Whiterun is now punishable by a steep fine under Jarl Balgruuf’s decree.</p><p>A visiting Dragonborn accidentally sneezed at the market, launching Belethor’s stall toward Dragonsreach.</p><blockquote>"I spent ten years collecting those Eidar cheese wheels!" complained merchant Belethor.</blockquote>'
            },
            lore: {
                langLabel: 'Довазул (Язык драконов)',
                title: '🐉 FUS RO DAH! Jarl Balgruuf Dovah-Thu’um Whiterun Krosis 🧀',
                summary: 'Dovahkiin Thu’um-sneeze Belethor Eidar-cheese Dragonsreach-vol! 1000 Septim-maar!',
                fullText: '<p><em>[Dovah-Zul Edictum // Whiterun-Heim]:</em></p><p><strong>«FUS RO DAH — KROSIS!»</strong> Dovahkiin Thu’um in Whiterun-heim obran-maar per voluntatem Jarl Balgruuf!</p><p>Unus Dovahkiin in foro sternutavit, et omnes trecenti rotae Eidar-casei usque ad Dragonsreach volaverunt.</p><blockquote>«Drem Yol Lok! Decem annos hanc collectionem Eidar-casei collegi, et nunc in tecto Joor-Belethor iacet!» — clamavit mercator Belethor.</blockquote><p>Nunc omnis clamor Thu’um intra moenia mille Septim-aurum constat.</p>'
            }
        }
    },
    {
        id: 8,
        category: 'skyrim',
        categoryName: 'Скайрим',
        bannerClass: 'bg-skyrim-2',
        emoji: '💀⚔️📜',
        bannerLabel: 'Ветреный Пик',
        date: '25 Эры Солнца, 4Э 201',
        baseReactions: { fire: 41, laugh: 79, wow: 23, love: 6, epic: 54 },
        translations: {
            ru: {
                title: 'Драугры Ветреного Пика объявили забастовку и требуют оплаты за охрану сундуков',
                summary: 'Древние норды отказались вылезать из саркофагов ради охраны трех септимов и железного кинжала.',
                fullText: '<p>У входа в курган Ветреный Пик путников встретила табличка «Закрыто на переучет».</p><p>Профсоюз драугров заявил, что инфляция обесценила содержимое урн, а свечи приходится зажигать за свой счет.</p><blockquote>«Ради трех золотых мы не станем ловить огненные шары магов», — пояснил драугр-палач.</blockquote>'
            },
            en: {
                title: 'Bleak Falls Barrow Draugr Go on Strike, Demand Pay for Guarding Chests',
                summary: 'Ancient Nords refuse to leave their sarcophagi to guard three septims and an iron dagger.',
                fullText: '<p>Travelers arriving at Bleak Falls Barrow were greeted by a "Closed for Inventory" sign.</p><p>The Draugr Union stated that inflation has devalued burial urns while they still pay for their own candles.</p><blockquote>"For three gold coins, we aren’t catching mages’ fireballs," explained a Draugr Scourge.</blockquote>'
            },
            lore: {
                langLabel: 'Древний Нордский',
                title: '💀 Sovngarde-Krosis! Draugr Bleak-Falls-Barrow Septim-Maar 📜',
                summary: 'Dovah-undead sarcophagus-drem! Tres Septim-aurum et ferrum-gladius — krosis-tributum!',
                fullText: '<p><em>[Runa-Tabula // Bleak-Falls-Barrow]:</em></p><p><strong>«UNSLAAD KROSIS!»</strong> Antiqui bellatores Ysgramor portas cryptae clauserunt donec thesauri auro impleantur.</p><p>Collegium Draugrorum nuntiavit tres Septim-nummos et rubiginosum pugionem ferreum non dignos esse custodibus Sovngarde.</p><blockquote>«Excipere Yol-Toor-Shul magorum pro tribus nummis et panno lineo — non est honor Nordorum!» — rugiit Draugr-Scourge.</blockquote>'
            }
        }
    },
    {
        id: 9,
        category: 'skyrim',
        categoryName: 'Скайрим',
        bannerClass: 'bg-skyrim-3',
        emoji: '🦍❄️🧗',
        bannerLabel: 'Высокий Хротгар',
        date: '20 Эры Солнца, 4Э 201',
        baseReactions: { fire: 37, laugh: 66, wow: 18, love: 33, epic: 49 },
        translations: {
            ru: {
                title: 'Ледяной тролль с 7000 ступеней открыл платные курсы альпинизма для путников',
                summary: 'Вместо нападения монстр проверяет наличие теплых сапог и за 50 золотых подсаживает на уступы.',
                fullText: '<p>Снежный тролль на пути к Седобородым сменил род деятельности и стал горным проводником.</p><p>За пару окороков оленины он расчищает сугробы и отгоняет ледяных привидений.</p><blockquote>«Он потрогал мои сапоги, выдал тулуп и подсадил на склон», — рассказал паломник из Айварстеда.</blockquote>'
            },
            en: {
                title: 'Frost Troll on the 7,000 Steps Opens Paid Mountaineering Courses for Pilgrims',
                summary: 'Instead of attacking, the beast checks for warm boots and boosts climbers up ledges for 50 gold.',
                fullText: '<p>The snow troll on the path to the Greybeards has switched careers to become a mountain guide.</p><p>For two haunches of venison, he clears snowdrifts and chases away ice wraiths.</p><blockquote>"He checked my boots, handed me a sheepskin coat, and boosted me up the ridge," said an Ivarstead pilgrim.</blockquote>'
            },
            lore: {
                langLabel: 'Рёв Высокого Хротгара',
                title: '🦍 Strunmah-Troll 7000 Steps: Gold-Septim High-Hrothgar Guide ❄️',
                summary: 'Iiz-Slen-Nus! Troll-Strunmah quinquaginta Septim et venison pro ascensu ad High-Hrothgar capit!',
                fullText: '<p><em>[Scriptum Peregrini // Ivarstead-Heim]:</em></p><p>In medio itinere ad <strong>High Hrothgar</strong> bestia nivea ignem accendit et tabulam «50 Septims» posuit.</p><p>Pro duobus frustis carnis cervinae semitas nive purgat et spectra glacialia fugat.</p><blockquote>«Grr-Wuld! Sine calceis calidis ad ignem sede, Joor-viator!» — rugiit dux montanus.</blockquote>'
            }
        }
    },
    {
        id: 10,
        category: 'kindness',
        categoryName: 'Вселенная Добра',
        bannerClass: 'bg-kindness',
        emoji: '🎄✨🚀',
        bannerLabel: 'Эдем-9 • Новый год',
        date: '30 декабря 3042',
        baseReactions: { fire: 38, laugh: 14, wow: 27, love: 95, epic: 19 },
        translations: {
            ru: {
                title: 'Межзвёздные курьеры запустили бесплатную экспресс-доставку забытых новогодних подарков',
                summary: 'Крылатые фрегаты Содружества перешли на круглосуточное дежурство, чтобы ни один житель окраинных колоний не остался без сюрприза.',
                fullText: '<p>В преддверии смены галактического цикла Служба Добрых Дел открыла горячую линию для тех, кто не успел вовремя отправить посылку близким.</p><p>Специальные световые катера доставляют подарки в любую точку сектора за считанные минуты, оставляя за собой шлейф из золотистых искр.</p><blockquote>«Вчера мы везли банку земляничного варенья на далёкий маяк, и ради этого целый крейсер уступил нам гиперпространственный коридор», — улыбается пилот-волонтёр Ариэль.</blockquote>'
            },
            en: {
                title: 'Interstellar Couriers Launch Free Express Delivery for Forgotten New Year Gifts',
                summary: 'Winged Commonwealth frigates are on 24/7 duty so no outer-colony resident misses a holiday surprise.',
                fullText: '<p>Ahead of the galactic cycle turnover, the Good Deeds Service opened a hotline for anyone who missed sending holiday parcels on time.</p><p>Light-speed cutters deliver gifts across the sector in minutes, leaving trails of golden sparks.</p><blockquote>"Yesterday we delivered strawberry jam to a distant lighthouse, and a cruiser yielded its hyperspace lane for us," smiled pilot Ariel.</blockquote>'
            },
            lore: {
                langLabel: 'Новогодний Эсперанто',
                title: '🎄 Stella-Cursores: Donum-Nova-Anno Gratis per Galaxiam 🚀',
                summary: 'Naves lucis Sol-Confoederationis dona oblita ad colonias extremas cum scintillis aureis portant.',
                fullText: '<p><em>[Праздничный вестник Содружества]:</em></p><p>Ante novum cyclum galacticum, <strong>Cursores Bonitatis</strong> dona ad omnes planetas gratis mittunt.</p><blockquote>«Pro vase fragariae ad pharum remotum, navis praetoria viam hyper-spatium nobis cessit!» — ridet pilota Ariel.</blockquote>'
            }
        }
    },
    {
        id: 11,
        category: 'cyberpunk',
        categoryName: 'Киберпанк',
        bannerClass: 'bg-cyberpunk',
        emoji: '🎄🦾💡',
        bannerLabel: 'Найт-Сити • 2077',
        date: '30 декабря 2077',
        baseReactions: { fire: 71, laugh: 84, wow: 32, love: 18, epic: 29 },
        translations: {
            ru: {
                title: 'Уличные рипердоки запустили акцию по прошивке киберпротезов на режим новогодней гирлянды',
                summary: 'Наёмники и курьеры массово перепрошивают оптику и титановые руки, превращая ночные кварталы в неоновый карнавал.',
                fullText: '<p>В нижних уровнях Найт-Сити резко вырос спрос на праздничный апгрейд аугментаций: подпольные мастера устанавливают в хромированные конечности синхронизированные диоды.</p><p>При подключении к локальной сети района протезы прохожих начинают мерцать в такт синтезаторным ремиксам старых рождественских мелодий.</p><blockquote>«Главное — не включать режим стробоскопа в перестрелке, иначе прицел сбивается», — предупреждает рипердок Док.</blockquote>'
            },
            en: {
                title: 'Street Ripperdocs Launch Holiday Firmware to Turn Cyberware into Neon Fairy Lights',
                summary: 'Mercs and couriers are flashing their optics and chrome arms, turning dark alleys into a festive light show.',
                fullText: '<p>Demand for festive cyberware mods has surged across Night City’s lower districts as back-alley ripperdocs wire synchronized LEDs into chrome limbs.</p><p>When synced to the local district net, prosthetics blink to synthwave remixes of classic holiday tunes.</p><blockquote>"Just don’t toggle strobe mode mid-firefight or your smart-link goes haywire," warns Ripperdoc Doc.</blockquote>'
            },
            lore: {
                langLabel: 'Неон-Жаргон 2077',
                title: '🎄 Ripperdoc Holiday Mod: Chrome Limbs Flashed with Neon Fairy-LEDs 💡',
                summary: 'Chooms in Watson syncing Gorilla Arms & Kiroshis to synth-carols; hacked vending machines spitting pine-tangerines for 1 eddie!',
                fullText: '<p><em>[Бродкаст Подполья // Мегабашня H10]:</em></p><p>Back-alley rippers are pushing preem New Year firmware: sync your chrome to the district subnet and blink in neon RGB.</p><blockquote>«Don’t flip strobe-mode when lead’s flying, choom, or your smart-gun loses lock!» — Ripperdoc Doc.</blockquote>'
            }
        }
    },
    {
        id: 12,
        category: 'skyrim',
        categoryName: 'Скайрим',
        bannerClass: 'bg-skyrim',
        emoji: '🎄❄️🍯',
        bannerLabel: 'Вайтран • Новый год',
        date: '30 Эры Солнца, 4Э 201',
        baseReactions: { fire: 63, laugh: 96, wow: 24, love: 31, epic: 72 },
        translations: {
            ru: {
                title: 'Ярл Балгруф приказал нарядить ёлку у Златолиста камнями душ и запретил пускать к ней магов',
                summary: 'Стража Вайтрана переведена на усиленный режим, чтобы защитить праздничное дерево от любителей огненных шаров после кружки мёда.',
                fullText: '<p>На главной площади Вайтрана установили двадцатиметровую сосну, украшенную светящимися великими камнями душ и сушёными красными горноцветами.</p><p>Чтобы праздник не закончился пожаром, ярл Балгруф приставил к дереву караул с зачарованными щитами от магии разрушения.</p><blockquote>«В прошлом году один выпускник Коллегии решил зажечь свечи на ветках криком "Йол Тор Шул" — мы три дня тушили крышу Белетора», — напомнил начальник стражи.</blockquote>'
            },
            en: {
                title: 'Jarl Balgruuf Orders Gildergreen Pine Decorated with Soul Gems, Bans Destruction Mages',
                summary: 'Whiterun guards are on high alert to protect the festive tree from fireballs after a few mugs of mead.',
                fullText: '<p>A twenty-meter pine adorned with glowing Grand Soul Gems and dried red mountain flowers now stands in Whiterun’s central square.</p><p>To prevent holiday fires, Jarl Balgruuf stationed guards with spell-warding shields around the tree.</p><blockquote>"Last year a Winterhold novice tried lighting the candles with Yol Toor Shul—we spent three days putting out Belethor’s roof," recalled the guard captain.</blockquote>'
            },
            lore: {
                langLabel: 'Довазул (Язык драконов)',
                title: '🎄 Jarl Balgruuf Soul-Gem Pine Whiterun: Yol-Toor-Shul Mages Banned! 🍯',
                summary: 'Grand Soul-Gems Gildergreen-pine! Стража с щитами против Winterhold-магов после кружки Honningbrew-мёда!',
                fullText: '<p><em>[Глашатай Драконьего Предела // Вечер Звезды]:</em></p><p><strong>«DREM YOL LOK, WHITERUN!»</strong> Двадцатиметровая сосна у Златолиста сияет Великими Камнями Душ, но магам Коллегии подход закрыт!</p><blockquote>«В прошлом году ученик крикнул YOL TOOR SHUL на свечи — крыша Белетора горела три дня!» — стража Вайтрана.</blockquote>'
            }
        }
    },
    {
        id: 13,
        category: 'hjorward',
        categoryName: 'Хьёрвард',
        bannerClass: 'bg-hjorward',
        emoji: '🧙‍♂️⚡🌌',
        bannerLabel: 'Восточный Хьёрвард',
        date: '28 Дней Тьмы, Эпоха Перемен',
        baseReactions: { fire: 64, laugh: 42, wow: 51, love: 19, epic: 88 },
        translations: {
            ru: {
                title: 'Истинные Маги Хедин и Ракот открыли платные курсы по свержению Молодых Богов за три выходных',
                summary: 'В программе экспресс-семинара: основы некромантии для чайников, защита от гнева Орлангура и правильный подбор доспехов.',
                fullText: '<p>На границе Восточного Хьёрварда, прямо у подножия древних базальтовых скал, открылась выездная академия магии под личным руководством Истинных Магов Хедина и Ракота.</p><p>Поводом для запуска курсов стал резкий наплыв самоучек из Срединного Мира, которые пытаются черпать Силу Упорядоченного по сомнительным свиткам из придорожных таверн и регулярно превращают свои башни в дымящиеся кратеры.</p><p>Программа интенсивного трёхдневного курса разделена на три блока: в пятницу слушателям объясняют разницу между Тьмой и Неназываемым, в субботу учат ставить щиты от карающих молний Молодых Богов, а в воскресенье проводят практический зачёт по безопасному призыву легионов из Межреальности.</p><blockquote>«Главное правило юного мага — никогда не спорить с Духом Познания Орлангуром на голодный желудок и не пытаться сэкономить на зачарованных сапогах перед походом в Разлом», — подчеркнул в вводной лекции Хедин.</blockquote><p>Выпускникам, сдавшим экзамен без потери конечностей и рассудка, выдают именной диплом на огнеупорном пергаменте, базовый посох из чёрного дерева и скидочный купон на посещение кузниц Подгорных Кланов.</p>'
            },
            en: {
                title: 'True Mages Hedin and Rakoth Launch Weekend Crash Course on Overthrowing Young Gods',
                summary: 'Syllabus includes Necromancy for Beginners, shielding from Orlangur’s wrath, and proper armor fitting.',
                fullText: '<p>On the border of Eastern Hjorward, right at the foot of ancient basalt cliffs, a pop-up magic academy has opened under the personal guidance of True Mages Hedin and Rakoth.</p><p>The initiative was sparked by a surge of self-taught sorcerers from the Middle World who channel the Ordered Universe’s magic using shady tavern scrolls and routinely turn their towers into smoking craters.</p><p>The intensive three-day syllabus is split into three modules: Friday covers the difference between Darkness and the Nameless, Saturday teaches shielding against the Young Gods’ lightning, and Sunday features a live drill on safely summoning legions from the Inter-Reality.</p><blockquote>"Rule number one for any young mage: never argue with Orlangur, the Spirit of Knowledge, on an empty stomach, and never cheap out on enchanted boots before entering a Rift," Hedin stressed in his opening lecture.</blockquote><p>Graduates who pass the final exam with all limbs and sanity intact receive a fireproof parchment diploma, a starter ebony staff, and a discount voucher for the Subterranean Clans’ forges.</p>'
            },
            lore: {
                langLabel: 'Высокое Наречие Магов',
                title: '🧙‍♂️ Hedin & Rakoth: Arcanum-Ordo contra Iuvenes Deos ⚡',
                summary: 'Magia Vera in Hjorward! Schola Vis Ordinatae et protectio ab oculo Orlanguri!',
                fullText: '<p><em>[Свиток Высокого Наречия Магов // Восточный Хьёрвард]:</em></p><p><strong>«ORDO ET TENEBRIS!»</strong> Magi Veri Hedin et Rakoth portas scientiae pro adeptis Medii Mundi aperuerunt, ne turres eorum in crateres vertantur.</p><p>Per tres dies discipuli artem sphaerarum defensivarum et invocationem legionum Inter-Realitatis sine ira Iuvenum Deorum discent.</p><blockquote>«Lex prima iuvenis magi: numquam cum Spiritu Scientiae Orlanguro ieiunus disputa et numquam in calceis vilibus in Rima ingredere!» — scripsit Hedin in portis academiae.</blockquote><p>Qui examen sine damno mentis superaverint, diploma ignifugum et baculum eboni accipient.</p>'
            }
        }
    },
    {
        id: 14,
        category: 'hjorward',
        categoryName: 'Хьёрвард',
        bannerClass: 'bg-hjorward-2',
        emoji: '🐉📚💎',
        bannerLabel: 'Пещеры Орлангура',
        date: '25 Дней Тьмы, Эпоха Перемен',
        baseReactions: { fire: 49, laugh: 77, wow: 38, love: 25, epic: 62 },
        translations: {
            ru: {
                title: 'Дух Познания Орлангур ввёл электронную очередь для путников, желающих задать философский вопрос',
                summary: 'Золотой дракон устал от круглосуточных паломников и теперь отвечает только по предварительной записи через рунный камень.',
                fullText: '<p>У входа в неприступные горные чертоги Великого Золотого Дракона Орлангура установили массивный зачарованный обелиск, выдающий светящиеся рунные номерки.</p><p>По словам хранителей древнего святилища, в последнее время поток паломников вырос настолько, что дракон не успевал даже вздремнуть на своих сокровищах, а девять из десяти вопросов касались бытовых мелочей.</p><p>Вместо загадок устройства Упорядоченного и природы времени искатели приключений спрашивали у бессмертного Духа Познания, где они оставили ключи от погреба, стоит ли брать ипотеку на хутор под Ардариком и как вывести пятна от эля с плаща.</p><blockquote>«Я Дух Познания Упорядоченного, хранитель всех тайн прошлого и грядущего, а не придорожное бюро находок! Вопросы принимаю строго с девяти до полудня и не более одного свитка в руки», — прогремел Орлангур так, что с соседних вершин сошла лавина.</blockquote><p>Для тех, кто не хочет стоять в общей очереди на морозе, у подножия горы открыли платную лавку с травяным чаем и справочником «100 самых частых ответов Орлангура», составленным его помощниками.</p>'
            },
            en: {
                title: 'Orlangur, Spirit of Knowledge, Introduces Ticket Queue for Pilgrims with Philosophical Questions',
                summary: 'The Golden Dragon grew tired of 24/7 visitors and now answers riddles strictly by rune-stone appointment.',
                fullText: '<p>Outside the mountain caverns of the Great Golden Dragon Orlangur, keepers have erected a massive enchanted obelisk dispensing glowing rune-stone queue numbers.</p><p>According to sanctuary wardens, pilgrim traffic had grown so relentless that the dragon couldn’t even nap on his hoard, and nine out of ten questions were trivial domestic complaints.</p><p>Instead of asking about the nature of the Ordered Universe or the flow of time, travelers asked the immortal Spirit of Knowledge where they left their cellar keys, whether to buy a farmstead near Ardarik, and how to get ale stains out of a cloak.</p><blockquote>"I am the Spirit of Knowledge of the Ordered Universe, keeper of all past and future mysteries—not a roadside lost-and-found! Inquiries taken strictly from nine to noon, one scroll per pilgrim," Orlangur thundered, triggering an avalanche on nearby peaks.</blockquote><p>For travelers unwilling to wait in the freezing queue, a stall at the mountain base now sells hot herbal tea and a pocket guide titled "Orlangur’s Top 100 Frequently Asked Answers."</p>'
            },
            lore: {
                langLabel: 'Высокое Наречие Магов',
                title: '🐉 Orlangur-Draco: Ordo-Tabula pro Quaestionibus Mundi 📚',
                summary: 'Spiritus Scientiae fessus est quaestionibus mortalium — aditus ad Aureum Draconem per signa runica!',
                fullText: '<p><em>[Знамение Золотого Дракона Упорядоченного]:</em></p><p><strong>«SCIENTIA EST POTESTAS!»</strong> Ante cavernas Magni Aurei Draconis Orlanguri obeliscus runicus erectus est, qui numeros ordinis peregrinis distribuit.</p><p>Prohibetur immortalem obtutum Spiritus Scientiae quaestionibus de clavibus cellarii aut capris amissis turbare.</p><blockquote>«Ego sum Spiritus Scientiae Universi Ordinati, non officina rerum amissarum! Quaestiones ab hora nona usque ad meridiem accipio!» — tonuit Orlangur, nivem de montibus movens.</blockquote>'
            }
        }
    },
    {
        id: 15,
        category: 'hjorward',
        categoryName: 'Хьёрвард',
        bannerClass: 'bg-hjorward-3',
        emoji: '🪓🍺⚒️',
        bannerLabel: 'Подгорные чертоги',
        date: '22 Дня Тьмы, Эпоха Перемен',
        baseReactions: { fire: 55, laugh: 83, wow: 21, love: 34, epic: 47 },
        translations: {
            ru: {
                title: 'Гномы Западного Хьёрварда запатентовали саморазогревающуюся кружку для тёмного эля',
                summary: 'В дно сосуда вплавлен осколок огненного рубина, который поддерживает температуру напитка даже в метель.',
                fullText: '<p>Мастера-кузнецы подгорных кланов Западного Хьёрварда представили главное изобретение этой зимы — тяжёлую кованую кружку «Очаг в ладони», созданную специально для долгих походов и ночных караулов.</p><p>В двойное дно сосуда из закалённой стали вплавлен крошечный осколок огненного рубина и выгравирована руна постоянного жара, которая нагревает содержимое ровно до температуры свежесваренного эля.</p><p>Испытания на перевале Седых Ветров показали, что напиток остаётся горячим трое суток подряд даже в лютую пургу, а если перевернуть пустую кружку вверх дном, на ней можно за пять минут поджарить пару колбасок или растопить снег для коня.</p><blockquote>«Настоящий воин не должен пить ледяную брагу на привале и стучать зубами громче, чем лязгает его секира о щит», — заявил на презентации главный рунодел клана Торин Железнобород.</blockquote><p>Первая партия из пятисот кружек разлетелась среди наёмников и купцов за два часа, а гильдия магов уже выразила обеспокоенность тем, что гномы тратят редкие огненные самоцветы на пивную посуду.</p>'
            },
            en: {
                title: 'Dwarves of Western Hjorward Patent Self-Heating Mug for Dark Ale',
                summary: 'A fire-ruby shard forged into the base keeps drinks warm even during fierce blizzards.',
                fullText: '<p>Master smiths of Western Hjorward’s subterranean clans have unveiled this winter’s hottest invention—a heavy forged tankard called "Hearth-in-Hand," built specifically for long marches and night watches.</p><p>Forged into the tankard’s double-layered steel base is a tiny fire-ruby shard etched with a sustained-heat rune that keeps drinks at the exact temperature of freshly brewed ale.</p><p>Field tests on Gray Winds Pass proved the brew stays piping hot for three days straight in a blizzard—and when flipped upside down, the empty mug can fry sausages or melt snow for a warhorse in five minutes.</p><blockquote>"A true warrior should never drink freezing brew at camp or chatter his teeth louder than his axe rings against a shield," declared chief runemaster Thorin Ironbeard.</blockquote><p>The first batch of five hundred tankards sold out to mercenaries and merchants within two hours, prompting complaints from the Mages Guild over using rare fire-gems for tavernware.</p>'
            },
            lore: {
                langLabel: 'Рунное наречие кланов',
                title: '🪓 Khazad-Hjorward: Runa-Ignis in Poculo Cervisiae 🍺',
                summary: 'Fabri Occidentalis Hjorward rubinum ignis in pocula inclusere — cervisia calida in omni nive!',
                fullText: '<p><em>[Клеймо Подгорных Кланов Хьёрварда]:</em></p><p><strong>«IGNIS ET FERRUM!»</strong> Magistri-fabri clanuum subterraneorum poculum ferreum «Focus in Manu» pro longis itineribus hiemalibus creaverunt.</p><p>In fundo duplici fragmentum rubini ignis cum runa caloris aeterni inclusum est, quod cervisiam per tres dies calidam servat et nivem in castris liquescit.</p><blockquote>«Verus bellator numquam cervisiam glacialem in castris bibere debet!» — proclamavit magister runarum Thorin Ironbeard.</blockquote>'
            }
        }
    },
    {
        id: 16,
        category: 'hjorward',
        categoryName: 'Хьёрвард',
        bannerClass: 'bg-hjorward',
        emoji: '🎄🗡️❄️',
        bannerLabel: 'Хьёрвард • Зимний Солнцеворот',
        date: '30 Дней Тьмы, Эпоха Перемен',
        baseReactions: { fire: 79, laugh: 68, wow: 44, love: 52, epic: 91 },
        translations: {
            ru: {
                title: 'Одноглазый странник Хрофт объявил новогоднее перемирие между войсками Молодых Богов и магами',
                summary: 'На день Зимнего Солнцеворота в Хьёрварде запрещены боевые заклятия, а в тавернах подают бесплатный медовый сбитень.',
                fullText: '<p>Древний одноглазый странник Хрофт, помнящий ещё времена до падения Старых Богов, выступил гарантом великого праздничного перемирия на всей территории Восточного и Западного Хьёрварда.</p><p>Согласно заключённому договору, на три дня Зимнего Солнцеворота легионы Молодых Богов, вольные наёмники и адепты Истинной Магии складывают зачарованные клинки и ставят запрет на любые боевые заклятия.</p><p>На нейтральной полосе у старого тракта уже зажгли стометровые костры, вокруг которых вчерашние противники вместе жарят кабанов, обмениваются трофейными амулетами и соревнуются в метании топоров по снеговикам.</p><blockquote>«Раз в год даже в суровом Упорядоченном можно отложить боевые посохи, снять шлемы и просто поздравить соседей с тем, что мир снова устоял», — улыбнулся Хрофт, поднимая рог с пряным медовым сбитнем.</blockquote><p>Во всех придорожных тавернах континента до самого рассвета за счёт древнего странника наливают горячий сбитень с корицей и подают пироги с дичью каждому путнику.</p>'
            },
            en: {
                title: 'One-Eyed Wanderer Hroft Declares New Year Truce Between Young Gods’ Armies and Mages',
                summary: 'Combat spells are banned across Hjorward for the Winter Solstice as taverns serve free honey sbiten.',
                fullText: '<p>Ancient one-eyed wanderer Hroft, who remembers the ages before the fall of the Old Gods, has guaranteed a grand holiday truce across both Eastern and Western Hjorward.</p><p>Under the pact, for the three days of the Winter Solstice, the legions of the Young Gods, free mercenaries, and True Magic adepts have sheathed their enchanted blades and banned all combat spells.</p><p>Along the neutral border road, hundred-foot bonfires now blaze as yesterday’s rivals roast wild boars together, swap trophy amulets, and compete in axe-throwing at snowmen.</p><blockquote>"Once a year, even in the harsh Ordered Universe, we can set down our battle staves, take off our helms, and simply toast our neighbors that the world still stands," smiled Hroft, raising a horn of spiced honey sbiten.</blockquote><p>Across every roadside tavern on the continent, hot cinnamon sbiten and venison pies are served free until dawn on the ancient wanderer’s tab.</p>'
            },
            lore: {
                langLabel: 'Высокое Наречие Магов',
                title: '🎄 Pax Hrofti: Solstitium Hiemis in Omni Hjorward 🗡️',
                summary: 'Unoculus Hroft indutias per totum Universum Ordinatum edixit — magia bellica vetita usque ad auroram!',
                fullText: '<p><em>[Песнь Зимнего Солнцеворота // Хьёрвард]:</em></p><p><strong>«PAX IN ORDO ET GLORIA!»</strong> Antiquus viator unoculus Hroft, qui tempora ante casum Veterum Deorum meminit, magnas indutias festivas per Orientem et Occidentem Hjorward sanxit.</p><p>Per tres dies Solstitii Hiemis legiones Iuvenum Deorum et adepti Magiae Verae gladios incantatos deposuerunt et ignes centum metrorum accenderunt.</p><blockquote>«Semel in anno etiam in severo Universo Ordinato baculos bellicos deponere et vicinos salutare possumus!» — subrisit Hroft, cornu mulsi melliti tollens.</blockquote>'
            }
        }
    }

];

// --- АВТООПРЕДЕЛЕНИЕ ЯЗЫКА РЕГИОНА И РЕЖИМ ОРИГИНАЛА ВСЕЛЕННОЙ ---
function detectUserLanguage() {
    const saved = localStorage.getItem('funnews_lang');
    if (saved) return saved;
    const navLang = (navigator.language || navigator.userLanguage || 'ru').toLowerCase();
    return navLang.startsWith('ru') ? 'ru' : 'en';
}

let currentLang = detectUserLanguage();

function getArticleText(article) {
    if (!article.translations) return article;
    return article.translations[currentLang] || article.translations['ru'];
}

function setLanguageMode(mode) {
    currentLang = mode;
    localStorage.setItem('funnews_lang', mode);
    stopSpeechUI();
    populateVoices();
    updateHero();
    updateTicker();
    renderNews();
    if (currentModalId && document.getElementById('article-modal').style.display === 'flex') {
        openModal(currentModalId);
    }
    updateLangButtonUI();
}


function toggleLoreOriginal() {
    const defaultRegionLang = (navigator.language || 'ru').toLowerCase().startsWith('ru') ? 'ru' : 'en';
    const nextMode = currentLang === 'lore' ? defaultRegionLang : 'lore';
    setLanguageMode(nextMode);
}

function updateLangButtonUI() {
    const btn = document.getElementById('lore-toggle-btn');
    if (!btn) return;
    if (currentLang === 'lore') {
        btn.classList.add('active-radio');
        btn.innerText = '🌍 Перевод региона';
    } else {
        btn.classList.remove('active-radio');
        btn.innerText = '📜 Оригинал миров';
    }
}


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
    date: '30 декабря 2026',
    translations: {
        ru: {
            badge: 'Эксклюзив мультивселенной',
            title: 'Межпространственный портал объединил четыре мира: от солнечного будущего до таинственного Хьёрварда',
            subtitle: 'Специальный выпуск новостей из далёкого будущего, неоновых мегаполисов, провинций Тамриэля и земель Упорядоченного.',
            btn: 'Читать полностью',
            fullText: '<p>Редакция FunNews запустила прямую трансляцию сразу из четырёх реальностей: Вселенной Добра (Эдем-9), неонового Найт-Сити, заснеженного Скайрима и магического Хьёрварда.</p><p>Используйте меню сверху или метео-сводку, чтобы переключаться между мирами, слушать тематический эфир и оставлять реакции.</p>'
        },
        en: {
            badge: 'Multiverse Exclusive',
            title: 'Interdimensional Portal Unites Four Worlds: From Sunny Future to Mysterious Hjorward',
            subtitle: 'Special broadcast from distant orbital sanctuaries, neon megacities, Skyrim provinces, and the Ordered Universe.',
            btn: 'Read Full Story',
            fullText: '<p>FunNews has launched a live feed across four realities: the Universe of Kindness (Eden-9), neon Night City, snowy Skyrim, and magical Hjorward.</p><p>Use the top bar or weather widget to switch worlds, tune into ambient streams, and leave reactions.</p>'
        },
        lore: {
            langLabel: 'Хроника Портала',
            badge: '🌀 NEXUS QUATTUOR MUNDORUM',
            title: '🌀 Porta-Astralis Quattuor Mundos Coniunxit: Eden-9, Night City, Skyrim & Hjorward! ⚔️',
            subtitle: 'Lumina Sol-Pax, Chrome-2077, Dovah-Thu’um et Magia Vera Universi Ordinati in uno portali!',
            btn: 'Aperire Chronica',
            fullText: '<p><em>[Перехват Межпространственного Маяка]:</em></p><p><strong>«QUATTUOR MUNDI IN UNO!»</strong> Редакция FunNews объединила потоки связи Эдема-9, Найт-Сити, Вайтрана и Восточного Хьёрварда в единый информационный узел.</p><p>Переключайте миры, слушайте музыку реальностей и изучайте хроники!</p>'
        }
    }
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
    ],
	hjorward: [
        { icon: '🌌', temp: '-4°C', desc: 'Магическое сияние, слабый ветер Тьмы' },
        { icon: '⚡', temp: '+3°C', desc: 'Возмущения потоков Упорядоченного' }
    ]

};

// --- НАТИВНАЯ РЕКЛАМА МИРОВ ---
const WORLD_ADS = [
    {
        id: 'ad-kindness',
        category: 'kindness',
        bgClass: 'bg-kindness',
        icon: '🐱🚀',
        translations: {
            ru: {
                tag: 'Реклама • Курорты Эдема-9',
                title: 'Устали от гравитации? Пушистая терапия на орбите Сатурна!',
                desc: 'Первые 3 дня обнимашек с ксено-котами и безлимитный облепиховый чай — бесплатно по промокоду PURR3042.',
                cta: 'Забронировать капсулу',
                alertMsg: '✨ Промокод PURR3042 активирован! Свободный шаттл с орбиты Земли отправится через 12 минут.'
            },
            en: {
                tag: 'Sponsored • Eden-9 Resorts',
                title: 'Tired of Gravity? Fluffy Xeno-Cat Therapy in Saturn’s Orbit!',
                desc: 'First 3 days of zero-G cuddles and unlimited sea-buckthorn tea free with promo code PURR3042.',
                cta: 'Book a Pod',
                alertMsg: '✨ Promo code PURR3042 activated! Next shuttle from Earth orbit departs in 12 minutes.'
            },
            lore: {
                tag: 'Anuntio • Eden-9',
                title: '✨ Aether-Felis Therapia in Orbita Saturnia! ✨',
                desc: 'Tres dies amplexus gratis cum codice PURR3042. Sol-Pax Concilium approbat!',
                cta: 'Volare ad Eden-9',
                alertMsg: '✨ Codex PURR3042 acceptus est! Navis lucis parata est.'
            }
        }
    },
    {
        id: 'ad-cyberpunk',
        category: 'cyberpunk',
        bgClass: 'bg-cyberpunk',
        icon: '🦾🍜',
        translations: {
            ru: {
                tag: 'Реклама • Арасака & Дядюшка Вонг',
                title: 'Импланты «Око-Lite v2.5» — теперь всего 2 рекламных ролика при моргании!',
                desc: 'Оформите кредит под 400% годовых и получите пожизненную подписку на синтетический рамен в подарок.',
                cta: 'Установить в кредит',
                alertMsg: '⚠️ Ошибка нейросети: ваш счёт в банке Найт-Сити заблокирован, но мы уже записали вас в очередь к рипердоку!'
            },
            en: {
                tag: 'Sponsored • Arasaka & Uncle Wong',
                title: 'Oko-Lite v2.5 Optics — Now Only 2 Unskippable Ads Per Blink!',
                desc: 'Sign up at 400% APR and get a lifetime subscription to synthetic ramen included.',
                cta: 'Install on Credit',
                alertMsg: '⚠️ Neural Link Error: Your Night City eddies balance is zero, but a back-alley ripperdoc is waiting!'
            },
            lore: {
                tag: 'Net-Spam // Night City 2077',
                title: '🦾 Chrome Deal: Oko-Lite v2.5 — Only 2 Ramen Ads Per Blink, Choom! 🍜',
                desc: 'Zero eddies? No problem! 400% APR corpo-loan + free synth-noodles in Watson!',
                cta: 'Chip In Now',
                alertMsg: '⚠️ ICE Warning: Corpo debt-collectors dispatched to your Megabuilding!'
            }
        }
    },
    {
        id: 'ad-skyrim',
        category: 'skyrim',
        bgClass: 'bg-skyrim',
        icon: '🍯⚔️',
        translations: {
            ru: {
                tag: 'Объявление • Лавка Белетора в Вайтране',
                title: 'Куплю всё! Дорого! Особенно эйдарский сыр, драконьи кости и вашу душу!',
                desc: 'Загляните в «Товары Белетора» на рыночной площади. Продал бы родную сестру, будь она у меня!',
                cta: 'Поторговаться',
                alertMsg: '💰 Белетор: «Отличная сделка! За этот мешок капусты и ржавый железный кинжал даю аж 4 септима!»'
            },
            en: {
                tag: 'Notice • Belethor’s General Goods',
                title: 'Everything’s for Sale! Eidar Cheese, Dragon Bones, Even Relatives!',
                desc: 'Visit Belethor’s shop in Whiterun Market. If I had a sister, I’d sell her in a second!',
                cta: 'Barter Now',
                alertMsg: '💰 Belethor: "Do come back! For that cabbage and rusty iron dagger, I’ll give you 4 septims!"'
            },
            lore: {
                tag: 'Tabula • Whiterun Market',
                title: '🍯 Belethor-Mercator: Eidar-Cheese, Dovah-Bones & Septims! ⚔️',
                desc: '«Si sororem haberem, venderem!» — Best deals in Whiterun-heim, Dovahkiin!',
                cta: 'Septim-Trade',
                alertMsg: '💰 Belethor: «Drem Yol Lok! 4 Septims for your iron dagger!»'
            }
        }
    },
	{
        id: 'ad-hjorward',
        category: 'hjorward',
        bgClass: 'bg-hjorward',
        icon: '🧙‍♂️🔮',
        translations: {
            ru: {
                tag: 'Объявление • Башня Хедина и Ракота',
                title: 'Устали от капризов Молодых Богов? Запишитесь в легион Истинных Магов!',
                desc: 'Выдаём базовый посох, амулет от сглаза и путеводитель по Упорядоченному. Скидка 50% выпускникам магических школ!',
                cta: 'Вступить в орден',
                alertMsg: '🔮 Ракот: «Отлично! Твоя душа уже внесена в списки. Ждём у границы Восточного Хьёрварда на рассвете!»'
            },
            en: {
                tag: 'Notice • Tower of Hedin & Rakoth',
                title: 'Tired of Young Gods’ Whims? Enlist in the True Mages Legion!',
                desc: 'Free starter staff, anti-hex amulet, and Ordered Universe guidebook. 50% off for magic school graduates!',
                cta: 'Join the Order',
                alertMsg: '🔮 Rakoth: "Splendid! Your name is inscribed in the tome. Meet us at Eastern Hjorward’s border at dawn!"'
            },
            lore: {
                tag: 'Edictum • Magia Vera',
                title: '🧙‍♂️ Hedin & Rakoth: Ordo Magorum Verorum Vocat! 🔮',
                desc: 'Baculus et amuletum gratis! Присоединяйся к Истинным Магам Хьёрварда!',
                cta: 'Intrare Ordinem',
                alertMsg: '🔮 Rakoth: «Ordo et Tenebris! Ждём тебя у башни на рассвете!»'
            }
        }
    }

];

function triggerWorldAd(adId) {
    const ad = WORLD_ADS.find(a => a.id === adId);
    if (!ad) return;
    const t = ad.translations[currentLang] || ad.translations['ru'];
    alert(t.alertMsg);
}


let userVotes = JSON.parse(localStorage.getItem('funnews_votes') || '{}');
let readArticles = JSON.parse(localStorage.getItem('funnews_read') || '[]');
let currentFilter = 'all';
let currentModalId = null;
let weatherIdx = 0;

function updateHero() {
    const t = getArticleText(heroArticle);
    document.getElementById('hero-section').innerHTML = `
        <span class="badge">${t.badge || heroArticle.categoryName}</span>
        <h1>${t.title}</h1>
        <p>${t.subtitle || ''}</p>
        <button class="btn" onclick="openModal('hero')">${t.btn || 'Читать полностью'}</button>
    `;
}


function updateTicker() {
    document.getElementById('ticker-list').innerHTML = [16, 12, 11, 10, 7].map(id => {
        const item = articles.find(a => a.id === id);
        return `<span class="ticker-item" onclick="openModal(${item.id})">⚡ ${getArticleText(item).title}</span>`;
    }).join('');
}

function initUI() {
    updateHero();
    updateTicker();


    const savedTheme = localStorage.getItem('funnews_theme');
    const hour = new Date().getHours();
    const isDark = savedTheme ? savedTheme === 'dark' : (hour >= 20 || hour < 7);
    applyTheme(isDark);
    updateLangButtonUI();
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
        { cat: 'skyrim', name: 'Вайтран • Тамриэль' },
        { cat: 'hjorward', name: 'Хьёрвард • Упорядоченное' }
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
    let list = filter === 'all' ? [...articles] : articles.filter(a => a.category === filter);
    if (q) {
        list = list.filter(a => {
            const t = getArticleText(a);
            return t.title.toLowerCase().includes(q) || t.summary.toLowerCase().includes(q);
        });
    }
    list.sort((a, b) => b.id - a.id);
    document.getElementById('results-count').innerText = `Показано новостей: ${list.length}`;
    if (!list.length) {
        container.innerHTML = `<div class="empty-state"><h3>Ничего не найдено 🛸</h3></div>`;
        return;
    }

    const cardsHtml = list.map(a => {
        const t = getArticleText(a);
        const counts = getArticleCounts(a);
        const total = Object.values(counts).reduce((s, v) => s + v, 0);
        const top = REACTION_TYPES.map(r => ({ e: r.emoji, c: counts[r.key] })).sort((x, y) => y.c - x.c).slice(0, 3).map(x => x.e).join('');
        const readMark = readArticles.includes(String(a.id)) ? '<span class="read-badge">✓ Прочитано</span>' : '';
        const loreMark = (currentLang === 'lore' && t.langLabel) ? `<span class="read-badge">🗣️ ${t.langLabel}</span>` : '';
        return `<article class="card">
            <div class="media-box">
                <img src="${a.autoImagePath}" alt="${t.title}" class="card-photo" onerror="this.parentElement.innerHTML='<div class=\\'fallback-banner ${a.bannerClass}\\'><span class=\\'emoji\\'>${a.emoji}</span><span class=\\'banner-label\\'>${a.bannerLabel}</span></div>'">
            </div>
            <div class="card-body">
                <div class="card-meta"><span class="card-category">${a.categoryName}</span><span>${a.date}${readMark}${loreMark}</span></div>
                <h2>${t.title}</h2>
                <p>${t.summary}</p>
                <div class="card-footer">
                    <button class="read-more" onclick="openModal(${a.id})">Читать полностью &rarr;</button>
                    <div class="card-reactions-preview" onclick="openModal(${a.id})">${top} <span>${total}</span></div>
                </div>
            </div>
        </article>`;
    });

    // Вставляем рекламу после каждых 3 карточек (после 3-й, 6-й и 9-й новости)
    const matchingAds = filter === 'all' ? [...WORLD_ADS] : WORLD_ADS.filter(ad => ad.category === filter);
    if (matchingAds.length > 0 && cardsHtml.length > 3) {
        matchingAds.sort(() => Math.random() - 0.5);
        let adCounter = 0;
        for (let i = 3; i < cardsHtml.length; i += 4) {
            const ad = matchingAds[adCounter % matchingAds.length];
            const t = ad.translations[currentLang] || ad.translations['ru'];
            const banner = `
                <div class="ad-card ${ad.bgClass}">
                    <span class="ad-badge">${t.tag}</span>
                    <div class="ad-content">
                        <span class="ad-icon">${ad.icon}</span>
                        <div class="ad-text">
                            <h3>${t.title}</h3>
                            <p>${t.desc}</p>
                        </div>
                    </div>
                    <button class="ad-btn" onclick="triggerWorldAd('${ad.id}')">${t.cta}</button>
                </div>
            `;
            cardsHtml.splice(i, 0, banner);
            adCounter++;
        }
    }
    container.innerHTML = cardsHtml.join('');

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
    stopSpeechUI();
    populateVoices();


    currentModalId = id;
    const data = id === 'hero' ? heroArticle : articles.find(a => a.id === id);
    if (!data) return;

    const t = getArticleText(data);
    const words = t.fullText.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).length;
    const mins = Math.max(1, Math.round(words / 180));

    document.getElementById('modal-cat').innerText = data.categoryName;
    document.getElementById('modal-title').innerText = t.title;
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

    document.getElementById('modal-text').innerHTML = t.fullText;
    renderModalReactions(data);
    document.getElementById('article-modal').style.display = 'flex';
    document.getElementById('modal-scroll-area').scrollTop = 0;
}


function closeModal() {
    stopSpeechUI();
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

// --- ПРОФЕССИОНАЛЬНЫЙ ДИКТОР МУЛЬТИВСЕЛЕННОЙ С УДАРЕНИЯМИ И ПАУЗАМИ ---
let ttsVoices = [];
let ttsQueue = [];
let ttsActive = false;

const PRONUNCIATION_MAP = [
    [/Хьёрвард[ауеом]?/gi, 'Хьёр-вард'],
    [/Орлангур[ауеом]?/gi, 'Орлан-гур'],
    [/ту[’']ум[ауеом]?/gi, 'ту-ум'],
    [/ксено-кот(ы|ов|ам|ами|ах)?/gi, 'ксено кот$1'],
    [/рипердок(и|ов|ам|ами|ах)?/gi, 'рипер-док$1'],
    [/нетраннер(ы|ов|ам|ами|ах)?/gi, 'нет-раннер$1'],
    [/Фус Ро Да/gi, 'Фус, Ро, Да'],
    [/Йол Тор Шул/gi, 'Йол, Тор, Шул'],
    [/Эдем-9/gi, 'Эдем девять'],
    [/Око-Lite/gi, 'Око Лайт'],
    [/v2\.4/gi, 'версии два и четыре'],
    [/v2\.5/gi, 'версии два и пять']
];

function prepareSpeechText(rawText) {
    let text = rawText;

    if (currentLang === 'ru') {
        PRONUNCIATION_MAP.forEach(([regex, replacement]) => {
            text = text.replace(regex, replacement);
        });
    }

    text = text
        .replace(/\s+[—–-]\s+/g, ', ... ')
        .replace(/:\s+/g, ': ... ')
        .replace(/;\s+/g, '; ... ')
        .replace(/!\s+/g, '! ... ')
        .replace(/\?\s+/g, '? ... ')
        .replace(/\.\s+/g, '. .. ');

    return text.trim();
}

function populateVoices() {
    if (!('speechSynthesis' in window)) return;
    ttsVoices = window.speechSynthesis.getVoices();
    const select = document.getElementById('tts-voice');
    if (!select) return;

    const targetPrefix = currentLang === 'en' ? 'en' : 'ru';
    const filtered = ttsVoices.filter(v => v.lang.toLowerCase().startsWith(targetPrefix));
    const list = filtered.length ? filtered : ttsVoices;

    select.innerHTML = `<option value="">🎙️ Студийный голос (Авто)</option>` +
        list.map(v => `<option value="${v.name}">${v.name.replace(/Microsoft |Google |Online \(Natural\) /g, '')}</option>`).join('');
}

if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = populateVoices;
}

function stopSpeechUI() {
    ttsActive = false;
    ttsQueue = [];
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    const btn = document.getElementById('tts-btn');
    if (btn) {
        btn.classList.remove('speaking');
        btn.innerText = '🔊 Прослушать новость';
    }
    document.querySelectorAll('.tts-highlight').forEach(el => el.classList.remove('tts-highlight'));
    if (typeof bgAudio !== 'undefined') bgAudio.volume = 0.35;
}

function speakNextChunk(worldPreset) {
    if (!ttsActive || ttsQueue.length === 0) {
        stopSpeechUI();
        return;
    }

    const chunk = ttsQueue.shift();
    document.querySelectorAll('.tts-highlight').forEach(el => el.classList.remove('tts-highlight'));
    if (chunk.el) chunk.el.classList.add('tts-highlight');

    const preparedText = prepareSpeechText(chunk.text);
    const u = new SpeechSynthesisUtterance(preparedText);
    const targetLang = currentLang === 'en' ? 'en-US' : 'ru-RU';
    u.lang = targetLang;

    const chosenName = document.getElementById('tts-voice')?.value;
    if (chosenName) {
        const found = ttsVoices.find(v => v.name === chosenName);
        if (found) u.voice = found;
    } else {
        const langVoices = ttsVoices.filter(v => v.lang.toLowerCase().startsWith(currentLang === 'en' ? 'en' : 'ru'));
        const best = langVoices.find(v => v.name.includes('Natural') || v.name.includes('Online'))
                  || langVoices.find(v => v.name.includes('Google'))
                  || langVoices[0];
        if (best) u.voice = best;
    }

    const userSpeed = parseFloat(document.getElementById('tts-rate')?.value || '1');

    if (chunk.isQuote) {
        u.rate = Math.min(1.8, Math.max(0.6, (worldPreset.rate * 0.94) * userSpeed));
        u.pitch = worldPreset.pitch * 0.92;
    } else if (chunk.isTitle) {
        u.rate = Math.min(1.8, Math.max(0.6, (worldPreset.rate * 0.92) * userSpeed));
        u.pitch = worldPreset.pitch * 1.04;
    } else {
        u.rate = Math.min(1.8, Math.max(0.6, worldPreset.rate * userSpeed));
        u.pitch = worldPreset.pitch;
    }

    u.onend = () => {
        if (!ttsActive) return;
        setTimeout(() => speakNextChunk(worldPreset), 280);
    };
    u.onerror = () => stopSpeechUI();

    window.speechSynthesis.speak(u);
}

function toggleSpeech() {
    if (!('speechSynthesis' in window)) return;
    if (ttsActive || window.speechSynthesis.speaking) {
        stopSpeechUI();
        return;
    }

    const data = currentModalId === 'hero' ? heroArticle : articles.find(a => a.id === currentModalId);
    const cat = data ? data.category : 'all';

    const presets = {
        kindness: { pitch: 1.08, rate: 0.95 },
        cyberpunk: { pitch: 0.94, rate: 1.06 },
        skyrim: { pitch: 0.85, rate: 0.90 },
        hjorward: { pitch: 0.82, rate: 0.88 },
        all: { pitch: 0.98, rate: 0.96 }
    };
    const preset = presets[cat] || presets.all;

    const titleEl = document.getElementById('modal-title');
    ttsQueue = [{ text: titleEl.innerText, el: titleEl, isTitle: true, isQuote: false }];

    document.querySelectorAll('#modal-text p, #modal-text blockquote').forEach(el => {
        const txt = el.innerText.trim();
        if (txt) {
            ttsQueue.push({
                text: txt,
                el: el,
                isTitle: false,
                isQuote: el.tagName.toLowerCase() === 'blockquote'
            });
        }
    });

    if (typeof bgAudio !== 'undefined' && typeof radioPlaying !== 'undefined' && radioPlaying) {
        bgAudio.volume = 0.06;
    }

    ttsActive = true;
    const btn = document.getElementById('tts-btn');
    btn.classList.add('speaking');
    btn.innerText = '⏹️ Остановить';

    speakNextChunk(preset);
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
// --- РАДИО МУЛЬТИВСЕЛЕННОЙ (Авто-плейлисты с Internet Archive + резервный звук) ---
const ARCHIVE_COLLECTIONS = {
	all: 'ambientforfilm',
    kindness: 'ambient-space-music-hd',
    skyrim: '53-skyrim-atmospheres',
    cyberpunk: 'cyberpunk-albums',
	hjorward: 'lp_in-a-medieval-garden-instrumental-and-voca_stanley-buetens-lute-ensemble'
};

const playlistCache = {};
let currentPlaylist = [];
let currentTrackIdx = 0;

let bgAudio = new Audio();
bgAudio.volume = 0.35;

let audioCtx = null;
let radioPlaying = false;
let radioNodes = [];

function stopRadioNodes() {
    bgAudio.pause();
    radioNodes.forEach(n => {
        try { n.stop(); } catch (e) {}
        try { n.disconnect(); } catch (e) {}
    });
    radioNodes = [];
}

function startAmbientSynth() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const master = audioCtx.createGain();
    master.gain.setValueAtTime(0.001, audioCtx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.15, audioCtx.currentTime + 1.2);
    master.connect(audioCtx.destination);
    radioNodes.push(master);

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

// Загружаем список всех MP3 из каталога archive.org
async function loadArchivePlaylist(identifier) {
    if (playlistCache[identifier]) return playlistCache[identifier];
    const base = 'https://archive.org';
    const res = await fetch(`${base}/metadata/${identifier}`);
    const data = await res.json();
    const tracks = data.files
        .filter(f => f.name.toLowerCase().endsWith('.mp3'))
        .map(f => `${base}/download/${identifier}/${encodeURIComponent(f.name)}`);
    playlistCache[identifier] = tracks;
    return tracks;
}


function getRandomTrackIndex() {
    if (currentPlaylist.length <= 1) return 0;
    let nextIdx;
    do {
        nextIdx = Math.floor(Math.random() * currentPlaylist.length);
    } while (nextIdx === currentTrackIdx); // Чтобы один и тот же трек не выпал дважды подряд
    return nextIdx;
}

function playTrackFromList(index) {
    if (!radioPlaying || !currentPlaylist.length) return;
    currentTrackIdx = index % currentPlaylist.length;
    bgAudio.src = currentPlaylist[currentTrackIdx];
    bgAudio.play().catch(() => {
        // Если текущий файл не открылся — берём другой случайный трек
        playTrackFromList(getRandomTrackIndex());
    });
}

// Когда трек заканчивается — выбирается новый случайный трек из каталога
bgAudio.addEventListener('ended', () => {
    playTrackFromList(getRandomTrackIndex());
});


async function startWorldSound(world) {
    stopRadioNodes();
    const identifier = ARCHIVE_COLLECTIONS[world];

    if (!identifier) {
        startAmbientSynth();
        return;
    }

    try {
        const tracks = await loadArchivePlaylist(identifier);
        if (!radioPlaying) return;
        if (tracks.length > 0) {
            currentPlaylist = tracks;
            // Запускаем со случайного трека из альбома
            playTrackFromList(Math.floor(Math.random() * tracks.length));
        } else {
            startAmbientSynth();
        }
    } catch (e) {
        if (radioPlaying) startAmbientSynth();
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
// --- ОКНО ПОДДЕРЖКИ ПРОЕКТА (BOOSTY + QR) ---
function openDonateModal() {
    const boostyUrl = 'https://boosty.to' + '/funnews/donate?qr=true';

    const texts = {
        ru: {
            cat: 'Маяк Мультивселенной',
            title: '☕ Поддержать развитие FunNews',
            date: 'Топливо для межпространственных шаттлов',
            desc: 'Если вам нравятся сводки из Вселенной Добра, Найт-Сити и Скайрима, вы можете угостить редакцию кофе или поддержать покупку собственного домена!',
            btn: '🚀 Перейти на Boosty',
            hint: 'С компьютера наведите камеру телефона на QR-код, а со смартфона просто нажмите кнопку выше'
        },
        en: {
            cat: 'Multiverse Beacon',
            title: '☕ Support FunNews Development',
            date: 'Fuel for Interdimensional Shuttles',
            desc: 'Enjoying dispatches from Eden-9, Night City, and Skyrim? Buy our editorial crew a coffee or help fund a custom domain!',
            btn: '🚀 Open Boosty Page',
            hint: 'Scan the QR code with your phone camera, or tap the button above on mobile'
        },
        lore: {
            cat: 'Fons Lucis & Eddies & Septims',
            title: '☕ Donum pro FunNews Portali 🚀',
            date: 'Astra-Fuel • Cyber-Eddies • Dovah-Gold',
            desc: 'Sol-Pax, Night City chooms & Whiterun Jarl gratias agunt! Supporta portalem cum Boosty-codice:',
            btn: '⚡ Boosty-Portal',
            hint: 'Scan QR-rune aut preme button supra!'
        }
    };

    const t = texts[currentLang] || texts['ru'];

    document.getElementById('modal-cat').innerText = t.cat;
    document.getElementById('modal-title').innerText = t.title;
    document.getElementById('modal-date').innerText = t.date;
    document.getElementById('reading-progress').style.width = '100%';
    document.getElementById('modal-media').innerHTML = '';

    document.getElementById('modal-text').innerHTML = `
        <div class="donate-box">
            <p>${t.desc}</p>
            <div class="qr-frame">
                <img src="donate-qr.png" alt="QR-код Boosty FunNews">
            </div>
            <div class="donate-actions">
                <a href="${boostyUrl}" target="_blank" rel="noopener" class="btn" style="text-decoration: none;">${t.btn}</a>
            </div>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 14px;">${t.hint}</p>
        </div>
    `;
    document.getElementById('modal-reactions').innerHTML = '';
    document.getElementById('article-modal').style.display = 'flex';
    document.getElementById('modal-scroll-area').scrollTop = 0;
}




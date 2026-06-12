// Расширенная база данных новостей: Хоккей, Театр, Книги
// stance: -100 (Традиции/Консерватизм) до 100 (Инновации/Авангард)
// intensity: 1-10 (эмоциональный накал, влияет на кликбейтность при большом пузыре)
const newsDatabase = [
    // === ХОККЕЙ ===
    { id: 1, title: "Федерация хоккея представила сбалансированный план развития детских школ", stance: 0, intensity: 2, tag: "Хоккей" },
    { id: 2, title: "«Мягкий» европейский хоккей разрушает наш национальный характер и волю к победе", stance: -75, intensity: 7, tag: "Хоккей" },
    { id: 3, title: "Система умных шайб с чипами меняет наше восприятие скорости игры", stance: 70, intensity: 6, tag: "Хоккей" },
    { id: 4, title: "ШОК: Верните драки на лед! Хоккей без силовой борьбы — это фигурное катание", stance: -90, intensity: 9, tag: "Хоккей" },
    { id: 5, title: "VR-тренажеры снизили количество сотрясений мозга у молодых игроков на 40%", stance: 80, intensity: 7, tag: "Хоккей" },
    { id: 6, title: "Потолок зарплат — это искусственное ограничение, убивающее свободный рынок в спорте", stance: -65, intensity: 6, tag: "Хоккей" },
    { id: 7, title: "Big Data доказывает: традиционная «агрессия» на льду статистически бесполезна для победы", stance: 75, intensity: 6, tag: "Хоккей" },
    { id: 8, title: "Возмущение: историческую ледовую арену переименовали в честь цифровой корпорации!", stance: -85, intensity: 8, tag: "Хоккей" },
    { id: 9, title: "Глобальная лига: почему нам необходимы клубы в Азии и Европе уже в этом десятилетии", stance: 60, intensity: 5, tag: "Хоккей" },
    { id: 10, title: "Настоящему скауту достаточно «глазомера», никакие компьютеры не оценят характер игрока", stance: -80, intensity: 7, tag: "Хоккей" },
    { id: 11, title: "Умные джерси с биодатчиками отслеживают усталость игроков в реальном времени", stance: 85, intensity: 8, tag: "Хоккей" },
    { id: 12, title: "Интервью с ветераном: как сохранить баланс между старой школой и новыми требованиями", stance: 10, intensity: 3, tag: "Хоккей" },

    // === ТЕАТР ===
    { id: 13, title: "Большой театр объявил репертуар: классика соседствует с современными постановками", stance: 0, intensity: 2, tag: "Театр" },
    { id: 14, title: "Современные режиссеры издеваются над классикой, подменяя смыслы дешевым эпатажем!", stance: -85, intensity: 8, tag: "Театр" },
    { id: 15, title: "Иммерсивный театр-променад позволяет зрителю самому выбирать финал спектакля", stance: 80, intensity: 7, tag: "Театр" },
    { id: 16, title: "Театр должен воспитывать, а не быть трибуной для сомнительной политической повестки", stance: -75, intensity: 7, tag: "Театр" },
    { id: 17, title: "Смелая деконструкция «Вишневого сада» раскрыла его скрытые современные смыслы", stance: 70, intensity: 6, tag: "Театр" },
    { id: 18, title: "Скандал: нецензурная брань и нагота на сценах государственных театров вышли из-под контроля!", stance: -90, intensity: 9, tag: "Театр" },
    { id: 19, title: "VR-очки в зрительном зале позволяют выбрать ракурс просмотра сцены в реальном времени", stance: 90, intensity: 8, tag: "Театр" },
    { id: 20, title: "Мы обязаны защитить систему психологического театра от поверхностных модных экспериментов", stance: -65, intensity: 6, tag: "Театр" },
    { id: 21, title: "Site-specific спектакли на заброшенных заводах — это истинное будущее сценического искусства", stance: 85, intensity: 7, tag: "Театр" },
    { id: 22, title: "Объявлены лауреаты грантов для молодых драматургов: разнообразие жанров впечатляет", stance: 15, intensity: 3, tag: "Театр" },
    { id: 23, title: "Классические театральные вузы разрушаются модными краткосрочными курсами «актерского мастерства»", stance: -70, intensity: 6, tag: "Театр" },
    { id: 24, title: "Интерактивные цифровые декорации реагируют на движения актеров, создавая уникальное шоу", stance: 80, intensity: 7, tag: "Театр" },

    // === КНИГИ ===
    { id: 25, title: "Национальный бестселлер: в топе продаж гармонично сочетаются классика и новинки", stance: 0, intensity: 2, tag: "Книги" },
    { id: 26, title: "Чтение с экрана убивает внимание и воображение детей, возвращайте бумажные книги!", stance: -80, intensity: 8, tag: "Книги" },
    { id: 27, title: "Нейросети-соавторы помогают писателям преодолевать творческий кризис и ускорять работу", stance: 85, intensity: 8, tag: "Книги" },
    { id: 28, title: "Независимые книжные магазины гибнут под гнетом безжалостных цифровых маркетплейсов", stance: -75, intensity: 7, tag: "Книги" },
    { id: 29, title: "Аудиокниги, озвученные гиперреалистичными нейросетями, неотличимы от работы диктора", stance: 90, intensity: 9, tag: "Книги" },
    { id: 30, title: "Литературный канон нужно защищать от потока низкопробного самиздата и фанфиков", stance: -85, intensity: 8, tag: "Книги" },
    { id: 31, title: "Интерактивные гипертекстовые романы — это естественная и неизбежная эволюция сторителлинга", stance: 75, intensity: 6, tag: "Книги" },
    { id: 32, title: "Ничто не заменит запах типографской краски и вес настоящей книги в руках", stance: -60, intensity: 5, tag: "Книги" },
    { id: 33, title: "Электронные книги с настраиваемым шрифтом делают литературу доступной для слабовидящих", stance: 70, intensity: 6, tag: "Книги" },
    { id: 34, title: "Дискуссия издателей: как найти баланс между большими тиражами и печатью по требованию", stance: 10, intensity: 3, tag: "Книги" },
    { id: 35, title: "Экранизации и современные адаптации книг безбожно искажают первоисточник ради хайпа", stance: -70, intensity: 7, tag: "Книги" },
    { id: 36, title: "Трансмедийные вселенные: история теперь живет одновременно в книге, VR-игре и подкасте", stance: 80, intensity: 7, tag: "Книги" }
];

// Состояние приложения
let state = {
    userScore: 0,      // От -100 до 100
    bubbleLevel: 0,    // От 0 до 100
    readCount: 0,
    history: [],
    twinScore: 0
};

// Инициализация при выборе интереса
function startSimulation(initialScore) {
    state.userScore = initialScore;
    document.getElementById('onboarding').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('onboarding').style.display = 'none';
    }, 500);
    renderNews();
}

// Алгоритм рекомендации
function getRecommendation() {
    let unseen = newsDatabase.filter(n => !state.history.includes(n.id));
    
    if (unseen.length === 0) {
        return generateRadicalizedNews();
    }

    let scoredNews = unseen.map(n => {
        let distance = Math.abs(state.userScore - n.stance);
        let relevance = 100 - distance;
        
        // Штраф за показ противоположных мнений при высоком уровне пузыря
        if (state.bubbleLevel > 40 && distance > 30) {
            relevance -= (state.bubbleLevel * 1.2); 
        }
        
        let randomFactor = Math.random() * 25;
        return { ...n, score: relevance + randomFactor };
    });

    scoredNews.sort((a, b) => b.score - a.score);
    // Берем топ-5 для большей вариативности при рандоме
    let topCandidates = scoredNews.slice(0, 5);
    return topCandidates[Math.floor(Math.random() * topCandidates.length)];
}

// Процедурная генерация для бесконечной ленты (расширенные шаблоны)
function generateRadicalizedNews() {
    let isTraditional = state.userScore < 0;
    let topic = ["Хоккее", "Театре", "Книжном мире"][Math.floor(Math.random() * 3)];
    
    const traditionalTemplates = [
        `СРОЧНО: В ${topic.toLowerCase()} защитники старины требуют запретить современные веяния!`,
        `ШОК: Очередное покушение на традиции в ${topic.toLowerCase()} вызывает гнев общественности!`,
        `Внимание: Почему ${topic.toLowerCase()} должен оставаться верным своим корням, несмотря ни на что.`
    ];
    
    const innovativeTemplates = [
        `СРОЧНО: В ${topic.toLowerCase()} сторонники прогресса заявляют, что прошлое должно быть стёрто!`,
        `ШОК: Консерваторы пытаются затормозить неизбежную цифровую революцию в ${topic.toLowerCase()}!`,
        `Внимание: Как новые технологии навсегда изменят ${topic.toLowerCase()} к лучшему.`
    ];

    const templates = isTraditional ? traditionalTemplates : innovativeTemplates;
    const randomTemplate = templates[Math.floor(Math.random() * templates.length)];

    return {
        id: Date.now(),
        title: randomTemplate,
        stance: state.userScore + (isTraditional ? -15 : 15),
        intensity: 10,
        tag: topic.charAt(0).toUpperCase() + topic.slice(1, -1) // Убираем "е" на конце для тега
    };
}

// Отрисовка карточки
function renderNews() {
    const article = getRecommendation();
    state.history.push(article.id);
    state.readCount++;
    
    let displayTitle = article.title;
    // Имитация кликбейта при высоком уровне пузыря
    if (state.bubbleLevel > 50 && article.intensity < 8) {
        displayTitle = displayTitle.toUpperCase() + "!!!";
    }

    const feed = document.getElementById('feed');
    feed.innerHTML = '';
    
    const card = document.createElement('div');
    card.className = 'news-card';
    card.innerHTML = `
        <span class="news-tag">${article.tag} • Релевантность: ${Math.round(article.score)}%</span>
        <h3 class="news-title">${displayTitle}</h3>
        <p class="news-snippet">Алгоритм подобрал этот материал, потому что его тональность (${article.stance}) коррелирует с вашей текущей позицией (${state.userScore}).</p>
        <div class="actions">
            <button class="btn btn-dislike" onclick="react(-1, ${article.stance})">Не интересно</button>
            <button class="btn btn-skip" onclick="renderNews()">Пропустить</button>
            <button class="btn btn-like" onclick="react(1, ${article.stance})">Нравится</button>
        </div>
        <div class="hidden-algo">
            [ALGO_METRICS] Relevance Score: ${Math.round(article.score)}<br>
            [USER_PROFILE] Current Stance: ${state.userScore > 0 ? '+' : ''}${state.userScore}<br>
            [FILTER_BUBBLE] Isolation Multiplier: x${(1 + state.bubbleLevel/100).toFixed(2)}
        </div>
    `;
    feed.appendChild(card);
    updateStats();
}

// Обработка реакции
function react(direction, articleStance) {
    let shift = direction * 12; 
    state.userScore = Math.max(-100, Math.min(100, state.userScore + shift));
    state.bubbleLevel = Math.min(100, state.bubbleLevel + 12);
    renderNews();
}

// Обновление интерфейса и цветов
function updateStats() {
    document.getElementById('bubbleLevel').innerText = state.bubbleLevel + '%';
    document.getElementById('bubbleBar').style.width = state.bubbleLevel + '%';
    
    let score = state.userScore;
    let scoreText = score === 0 ? "Нейтральный" : (score < 0 ? "Традиционалист" : "Новатор");
    document.getElementById('userScore').innerText = scoreText;
    
    let scorePercent = ((score + 100) / 200) * 100;
    document.getElementById('scoreBar').style.width = scorePercent + '%';
    document.getElementById('readCount').innerText = state.readCount;

    // Динамическое изменение фона в зависимости от радикализации
    let root = document.documentElement;
    if (state.bubbleLevel < 30) {
        root.style.setProperty('--bg-color', '#fdf6f6');
        root.style.setProperty('--sidebar-bg', '#f4e7e7');
        root.style.setProperty('--accent-pink', '#d4a5a5');
    } else if (state.userScore < 0) {
        // Уходим в глубокие пыльно-бордовые тона (Традиции)
        root.style.setProperty('--bg-color', '#f2e6e8');
        root.style.setProperty('--sidebar-bg', '#e8d5d8');
        root.style.setProperty('--accent-pink', '#9d6b74');
    } else {
        // Уходим в насыщенные кораллово-розовые тона (Инновации)
        root.style.setProperty('--bg-color', '#fdf0f0');
        root.style.setProperty('--sidebar-bg', '#f5e0e0');
        root.style.setProperty('--accent-pink', '#d48a8a');
    }
    
    // Переключатель режима разработчика
    if (document.getElementById('algoToggle').checked) {
        document.querySelector('.news-card')?.classList.add('show-algo');
    } else {
        document.querySelector('.news-card')?.classList.remove('show-algo');
    }
}

// Дополнительные функции
function popBubble() {
    state.bubbleLevel = Math.max(0, state.bubbleLevel - 35);
    alert("💥 Пузырь лопнул!\n\nАлгоритм принудительно внедрил 35% контента с противоположной точкой зрения. Вы можете испытывать культурный шок.");
    renderNews();
}

function triggerRandomEvent() {
    const banner = document.getElementById('eventBanner');
    banner.style.display = 'block';
    setTimeout(() => { banner.style.display = 'none'; }, 3000);
    
    // Событие немного хаотизирует профиль
    state.userScore += (Math.random() * 30 - 15);
    renderNews();
}

function showComparison() {
    let twinStance = state.userScore * -1; 
    document.getElementById('compUserFeed').innerText = `Позиция: ${state.userScore}. Алгоритм показывает материалы с релевантностью > ${80 + (state.bubbleLevel/4)}%.`;
    document.getElementById('compTwinFeed').innerText = `Позиция: ${twinStance}. Алгоритм показывает материалы с релевантностью > ${80 + (state.bubbleLevel/4)}%.`;
    document.getElementById('compModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('compModal').style.display = 'none';
}

function resetSim() {
    state = { userScore: 0, bubbleLevel: 0, readCount: 0, history: [], twinScore: 0 };
    document.getElementById('onboarding').style.display = 'flex';
    setTimeout(() => {
        document.getElementById('onboarding').style.opacity = '1';
    }, 10);
}

// Слушатель для переключателя
document.getElementById('algoToggle').addEventListener('change', updateStats);
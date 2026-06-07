// ===== SAVE SYSTEM =====
let money = +localStorage.getItem("money") || 0;
let xp = +localStorage.getItem("xp") || 0;
let level = +localStorage.getItem("level") || 1;

// ===== GAME STATE =====
let stands = +localStorage.getItem("stands") || 0;
let workers = +localStorage.getItem("workers") || 0;
let stocks = +localStorage.getItem("stocks") || 0;
let stockPrice = 50;

let career = "Unemployed";

// ===== WORDS =====
const words = ["banana","startup","money","business","success","coding"];
let currentWord = "";

// ===== ELEMENTS =====
const el = (id) => document.getElementById(id);

// ===== UI =====
function updateUI() {
    el("money").textContent = money;
    el("xp").textContent = xp;
    el("level").textContent = level;
    el("stands").textContent = stands;
    el("workers").textContent = workers;
    el("stocks").textContent = stocks;
    el("stockPrice").textContent = stockPrice;
    el("career").textContent = career;

    localStorage.setItem("money", money);
    localStorage.setItem("xp", xp);
    localStorage.setItem("level", level);
    localStorage.setItem("stands", stands);
    localStorage.setItem("workers", workers);
    localStorage.setItem("stocks", stocks);
}

// ===== LEVEL SYSTEM =====
function addXP(amount) {
    xp += amount;

    if (xp >= level * 100) {
        xp = 0;
        level++;
        showPopup("LEVEL UP! 🚀");
        checkCareer();
    }
}

// ===== CAREERS =====
function checkCareer() {
    if (level >= 1) career = "Freelancer";
    if (level >= 3) career = "Cashier";
    if (level >= 5) career = "Manager";
    if (level >= 8) career = "Business Owner";
    if (level >= 12) career = "CEO";
}

// ===== JOBS =====
function newJob() {
    currentWord = words[Math.floor(Math.random()*words.length)];
    el("word").textContent = currentWord;
}

el("submit").onclick = () => {
    if (el("answer").value.toLowerCase() === currentWord) {
        money += 25;
        addXP(20);
        el("answer").value = "";
        newJob();
        updateUI();
        showPopup("+$25 💰");
    } else {
        showPopup("Wrong ❌");
    }
};

// ===== BUSINESSES =====
el("buyLemonade").onclick = () => {
    if (money >= 100) {
        money -= 100;
        stands++;
        updateUI();
    }
};

// ===== EMPLOYEES =====
el("hireWorker").onclick = () => {
    if (money >= 250) {
        money -= 250;
        workers++;
        updateUI();
    }
};

// ===== STOCKS =====
el("buyStock").onclick = () => {
    if (money >= stockPrice) {
        money -= stockPrice;
        stocks++;
        updateUI();
    }
};

// stock changes
setInterval(() => {
    stockPrice += Math.floor(Math.random()*10 - 5);
    if (stockPrice < 10) stockPrice = 10;
    updateUI();
}, 4000);

// passive income
setInterval(() => {
    money += stands * 5 + workers * 10;
    updateUI();
}, 2000);

// ===== RANDOM EVENTS =====
const events = [
    {text:"Investor gives you $100!", money:100},
    {text:"You got fined $50", money:-50},
    {text:"Viral success! +$200", money:200},
    {text:"Market crash! -$80", money:-80}
];

setInterval(() => {
    let e = events[Math.floor(Math.random()*events.length)];
    money += e.money;
    el("eventText").textContent = e.text;
    showPopup(e.text);
    updateUI();
}, 10000);

// ===== POPUPS =====
function showPopup(text) {
    let p = el("popup");
    p.textContent = text;
    p.style.opacity = 1;
    setTimeout(() => p.style.opacity = 0, 1000);
}

// ===== ACHIEVEMENTS =====
function checkAchievements() {
    let list = el("achievements");

    let achievements = [];

    if (money >= 1000) achievements.push("💰 First $1000");
    if (stands >= 5) achievements.push("🏢 Business Tycoon");
    if (workers >= 3) achievements.push("👨‍💼 Employer");
    if (level >= 10) achievements.push("⭐ Level 10 Achiever");

    list.innerHTML = achievements.map(a => `<li>${a}</li>`).join("");
}

setInterval(checkAchievements, 2000);

// ===== INIT =====
newJob();
updateUI();
checkCareer();
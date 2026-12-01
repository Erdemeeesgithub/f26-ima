const drinks = [
    { name: "matcha", emoji: "🍵", cups: 5, price: 6 },
    { name: "coffee", emoji: "☕", cups: 3, price: 5 },
    { name: "bubble tea", emoji: "🧋", cups: 2, price: 7 },
    { name: "strawberry milk", emoji: "🍓", cups: 4, price: 3 },
    { name: "soda", emoji: "🥤", cups: 1, price: 2 }
];

const chart = document.getElementById("chart");
const chartTitle = document.getElementById("chart-title");
const totalText = document.getElementById("total");
const cupsBtn = document.getElementById("cups-btn");
const moneyBtn = document.getElementById("money-btn");

for (const drink of drinks) {
    drink.money = drink.cups * drink.price;
}

function showChart(type) {
    chart.innerHTML = "";

    const sorted = [...drinks].sort(function (a, b) {
        return b[type] - a[type];
    });

    for (const drink of sorted) {
        const row = document.createElement("div");
        row.className = "row";

        const label = document.createElement("span");
        label.className = "label";
        label.textContent = drink.emoji + " " + drink.name;

        const bar = document.createElement("div");
        bar.className = "bar " + type;

        const value = document.createElement("span");

        if (type === "cups") {
            bar.style.width = drink.cups * 40 + "px";
            value.textContent = drink.cups + " cups";
        } else {
            bar.style.width = drink.money * 6 + "px";
            value.textContent = "$" + drink.money;
        }

        row.append(label, bar, value);
        chart.appendChild(row);
    }

    if (type === "cups") {
        chartTitle.textContent = "what i drink the most";
    } else {
        chartTitle.textContent = "where my money goes";
    }
}

let totalCups = 0;
let totalMoney = 0;
for (const drink of drinks) {
    totalCups = totalCups + drink.cups;
    totalMoney = totalMoney + drink.money;
}
totalText.textContent = "total: " + totalCups + " drinks and $" + totalMoney;

cupsBtn.addEventListener("click", function () {
    showChart("cups");
});

moneyBtn.addEventListener("click", function () {
    showChart("money");
});

showChart("cups");
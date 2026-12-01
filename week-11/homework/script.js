const chart = document.getElementById("chart");
const chartTitle = document.getElementById("chart-title");
const totalText = document.getElementById("total");
const cupsBtn = document.getElementById("cups-btn");
const moneyBtn = document.getElementById("money-btn");

let drinks = [];

function parseCSV(text) {
    const lines = text.trim().split(/\r?\n/);
    const headers = lines[0].split(",");

    return lines.slice(1).map(function (line) {
        const values = line.split(",");
        const record = {};
        headers.forEach(function (header, i) {
            record[header] = values[i];
        });
        return record;
    });
}

async function loadDrinks() {
    try {
        const response = await fetch("drinks.csv");

        if (!response.ok) {
            throw new Error("could not load csv");
        }

        const text = await response.text();
        drinks = parseCSV(text);

        for (const drink of drinks) {
            drink.cups = Number(drink.cups);
            drink.price = Number(drink.price);
            drink.money = drink.cups * drink.price;
        }

        showTotals();
        showChart("cups");

    } catch (error) {
        chart.textContent = "couldn't load my drinks";
        console.error(error);
    }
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

function showTotals() {
    let totalCups = 0;
    let totalMoney = 0;

    for (const drink of drinks) {
        totalCups = totalCups + drink.cups;
        totalMoney = totalMoney + drink.money;
    }

    totalText.textContent = "total: " + totalCups + " drinks and $" + totalMoney;
}

cupsBtn.addEventListener("click", function () {
    showChart("cups");
});

moneyBtn.addEventListener("click", function () {
    showChart("money");
});

loadDrinks();
const cards = document.querySelectorAll(".experiment-card");
const labArea = document.getElementById("labArea");
const backButton = document.getElementById("backButton");
const labPanels = document.querySelectorAll(".lab-panel");

const titles = {
    exp1: "The Fizzy Reaction",
    exp2: "Colour Detective",
    exp3: "Oil and Water",
    exp4: "Colour Mixing",
    exp5: "Float or Sink?",
    exp6: "Growing Crystals"
};

const descriptions = {
    exp1: "Explore a reaction between two everyday kitchen ingredients.",
    exp2: "Investigate how an indicator changes colour.",
    exp3: "Discover why oil and water stay separate.",
    exp4: "Experiment with different paint colours.",
    exp5: "Test which objects float or sink.",
    exp6: "Learn how salt crystals can form."
};

let completed = new Set();

cards.forEach(card => {
    card.addEventListener("click", () => {
        openExperiment(card.dataset.open);
    });
});

function openExperiment(id) {
    labArea.classList.add("active");

    labPanels.forEach(panel => {
        panel.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
    document.getElementById("labTitle").textContent = titles[id];
    document.getElementById("labDescription").textContent = descriptions[id];

    labArea.scrollIntoView({ behavior: "smooth" });
}

backButton.addEventListener("click", () => {
    labArea.classList.remove("active");
    document.getElementById("experiments").scrollIntoView({ behavior: "smooth" });
});

const ingredients = document.querySelectorAll(".ingredient");
const zones = document.querySelectorAll(".drop-zone");

ingredients.forEach(item => {
    item.addEventListener("dragstart", event => {
        event.dataTransfer.setData("item", item.dataset.item);
        event.dataTransfer.setData("experiment", item.dataset.experiment);
        item.classList.add("dragging");
    });

    item.addEventListener("dragend", () => {
        item.classList.remove("dragging");
    });
});

zones.forEach(zone => {
    zone.addEventListener("dragover", event => {
        event.preventDefault();
        zone.classList.add("drag-over");
    });

    zone.addEventListener("dragleave", () => {
        zone.classList.remove("drag-over");
    });

    zone.addEventListener("drop", event => {
        event.preventDefault();
        zone.classList.remove("drag-over");

        const item = event.dataTransfer.getData("item");
        const experiment = event.dataTransfer.getData("experiment");

        if (zone.dataset.experiment !== experiment) return;

        runExperiment(experiment, item, zone);
    });
});

function runExperiment(experiment, item, zone) {
    if (experiment === "exp1") runReaction(item);
    if (experiment === "exp2") runIndicator(item, zone);
    if (experiment === "exp3") runDensity(item);
    if (experiment === "exp4") runColours(item);
    if (experiment === "exp5") runFloating(item);
    if (experiment === "exp6") runCrystals(item);
}

function finish(id) {
    completed.add(id);

    const count = completed.size;

    document.getElementById("progressFill").style.width =
        (count / 6 * 100) + "%";

    document.getElementById("progressText").textContent =
        count + " of 6 experiments completed";

    document.getElementById("progressCount").textContent =
        count === 6 ? "All experiments discovered!" : "Keep exploring!";
}

function setResult(id, message) {
    document.getElementById(id).textContent = message;
}

let sodaAdded = false;
let vinegarAdded = false;

function runReaction(item) {
    if (item === "soda") sodaAdded = true;
    if (item === "vinegar") vinegarAdded = true;

    if (sodaAdded) {
        document.getElementById("reactionLiquid").style.height = "45%";
        document.getElementById("reactionLiquid").style.background = "#d6e7c8";
    }

    if (sodaAdded && vinegarAdded) {
        document.getElementById("reactionLiquid").style.height = "75%";
        createBubbles();

        setResult("result1",
            "Fizz! Carbon dioxide gas is produced when vinegar reacts with baking soda.");

        finish("exp1");
    } else {
        setResult("result1", "Good! Now add the other ingredient.");
    }
}

function createBubbles() {
    const area = document.getElementById("reactionBubbles");
    area.innerHTML = "";

    for (let i = 0; i < 28; i++) {
        const bubble = document.createElement("div");
        bubble.className = "bubble";

        bubble.style.left = Math.random() * 85 + "%";
        bubble.style.width = (5 + Math.random() * 9) + "px";
        bubble.style.height = bubble.style.width;
        bubble.style.animationDelay = Math.random() * 2 + "s";

        area.appendChild(bubble);
    }
}

let tubeColours = {};

function runIndicator(item, zone) {
    const tube = zone.dataset.tube;

    if (tubeColours[tube]) return;

    const colours = {
        water: ["#9e9bd0", "Water is approximately neutral. The indicator stays purple."],
        acid: ["#dc8291", "Vinegar is acidic, so the indicator becomes pink or red."],
        base: ["#83b88c", "Baking soda solution is basic, so the indicator becomes blue-green."]
    };

    if (!colours[item]) return;

    tubeColours[tube] = item;

    const liquid = zone.querySelector(".tube-liquid");
    liquid.style.height = "65%";
    liquid.style.background = colours[item][0];

    const count = Object.keys(tubeColours).length;

    setResult("result2", colours[item][1]);

    if (count === 3) {
        finish("exp2");
        setResult("result2", "All three test tubes are ready! Compare the colours to see how acidity changes the indicator.");
    }
}

let densityItems = new Set();

function runDensity(item) {
    if (densityItems.has(item)) return;

    if (item === "water") {
        densityItems.add(item);
        document.getElementById("densityWater").style.height = "65%";
    }

    if (item === "oil") {
        densityItems.add(item);
        document.getElementById("densityOil").style.height = "25%";
    }

    if (densityItems.size === 2) {
        finish("exp3");
        setResult("result3", "The oil forms a layer above the water. Oil is less dense and does not mix with water.");
    } else {
        setResult("result3", "One liquid added. Try adding the other one.");
    }
}

let selectedColours = [];

const colourMixes = {
    "red-yellow": ["#e7a04d", "Orange"],
    "blue-yellow": ["#82aa65", "Green"],
    "blue-red": ["#9572b4", "Purple"]
};

function runColours(item) {
    if (selectedColours.includes(item)) return;

    selectedColours.push(item);

    if (selectedColours.length === 1) {
        setResult("result4", "First colour added. Choose another colour.");
    }

    if (selectedColours.length === 2) {
        const key = selectedColours.slice().sort().join("-");
        const result = colourMixes[key];

        if (!result) return;

        document.getElementById("mixedColour").style.background = result[0];

        setResult("result4", "You created " + result[1] + "! This is an example of mixing paint pigments.");
        finish("exp4");
    }
}

let floatingItems = new Set();

function runFloating(item) {
    if (floatingItems.has(item)) return;

    floatingItems.add(item);

    const properties = {
        cork: ["#b68c5d", "Cork usually floats because its overall density is lower than water."],
        coin: ["#b9a66b", "A metal coin usually sinks because its density is higher than water."],
        wood: ["#9c774d", "Many types of wood float because their average density is lower than water."],
        stone: ["#888e87", "A typical stone sinks because its density is higher than water."]
    };

    const [colour, message] = properties[item];

    const object = document.createElement("div");
    object.className = "floating-object";
    object.style.background = colour;
    object.style.left = (15 + Math.random() * 65) + "%";

    if (item === "cork" || item === "wood") {
        object.style.bottom = "57%";
    } else {
        object.style.bottom = "8%";
    }

    document.getElementById("floatingObjects").appendChild(object);

    setResult("result5", message);

    if (floatingItems.size === 4) {
        finish("exp5");
    }
}

let saltAdded = false;
let waterAdded = false;

function runCrystals(item) {
    if (item === "salt") saltAdded = true;
    if (item === "water") waterAdded = true;

    if (saltAdded) {
        document.getElementById("crystalParticles").innerHTML =
            '<div class="crystal"></div><div class="crystal"></div>';
    }

    if (waterAdded) {
        document.getElementById("crystalWater").style.height = "55%";
    }

    if (saltAdded && waterAdded) {
        setResult("result6", "The salt dissolves in water. In real life, crystals can form as the water slowly evaporates.");
        finish("exp6");

        setTimeout(() => {
            const area = document.getElementById("crystalParticles");
            area.innerHTML = "";

            for (let i = 0; i < 9; i++) {
                const crystal = document.createElement("div");
                crystal.className = "crystal";
                crystal.style.left = (8 + i * 10) + "%";
                crystal.style.animationDelay = (i * .12) + "s";
                area.appendChild(crystal);
            }

            document.getElementById("crystalWater").style.height = "12%";
        }, 1800);
    } else {
        setResult("result6", "Good! Add the other ingredient.");
    }
}

document.querySelectorAll(".reset-button").forEach(button => {
    button.addEventListener("click", () => resetExperiment(button.dataset.reset));
});

function resetExperiment(id) {
    if (id === "exp1") {
        sodaAdded = false;
        vinegarAdded = false;
        document.getElementById("reactionLiquid").style.height = "0";
        document.getElementById("reactionBubbles").innerHTML = "";
        setResult("result1", "Waiting for ingredients...");
    }

    if (id === "exp2") {
        tubeColours = {};

        document.querySelectorAll("#exp2 .tube-liquid").forEach(liquid => {
            liquid.style.height = "0";
        });

        setResult("result2", "Your test tubes are empty.");
    }

    if (id === "exp3") {
        densityItems.clear();
        document.getElementById("densityWater").style.height = "0";
        document.getElementById("densityOil").style.height = "0";
        setResult("result3", "The container is empty.");
    }

    if (id === "exp4") {
        selectedColours = [];
        document.getElementById("mixedColour").style.background = "transparent";
        setResult("result4", "Ready to mix colours.");
    }

    if (id === "exp5") {
        floatingItems.clear();
        document.getElementById("floatingObjects").innerHTML = "";
        setResult("result5", "Waiting for an object...");
    }

    if (id === "exp6") {
        saltAdded = false;
        waterAdded = false;
        document.getElementById("crystalWater").style.height = "0";
        document.getElementById("crystalParticles").innerHTML = "";
        setResult("result6", "The dish is empty.");
    }
}

const answers = {
    1: "Carbon dioxide (CO₂) gas forms during the reaction.",
    2: "It usually becomes pink or red because acids change the indicator colour.",
    3: "Oil is less dense than water and the two liquids do not mix.",
    4: "Red and yellow paint make orange.",
    5: "A coin is denser than water, so it sinks.",
    6: "Salt remains and can form crystals as the water evaporates."
};

document.querySelectorAll("[data-question]").forEach(button => {
    button.addEventListener("click", () => {
        const number = button.dataset.answer;
        const answer = document.getElementById("answer" + number);

        answer.textContent = answers[number];
        answer.classList.toggle("show");
    });
});

/* PERIODIC TABLE */

const elements = [
["H","Hydrogen"],["He","Helium"],
["Li","Lithium"],["Be","Beryllium"],["B","Boron"],["C","Carbon"],["N","Nitrogen"],["O","Oxygen"],["F","Fluorine"],["Ne","Neon"],
["Na","Sodium"],["Mg","Magnesium"],["Al","Aluminium"],["Si","Silicon"],["P","Phosphorus"],["S","Sulfur"],["Cl","Chlorine"],["Ar","Argon"],
["K","Potassium"],["Ca","Calcium"],["Sc","Scandium"],["Ti","Titanium"],["V","Vanadium"],["Cr","Chromium"],["Mn","Manganese"],["Fe","Iron"],["Co","Cobalt"],["Ni","Nickel"],["Cu","Copper"],["Zn","Zinc"],["Ga","Gallium"],["Ge","Germanium"],["As","Arsenic"],["Se","Selenium"],["Br","Bromine"],["Kr","Krypton"],
["Rb","Rubidium"],["Sr","Strontium"],["Y","Yttrium"],["Zr","Zirconium"],["Nb","Niobium"],["Mo","Molybdenum"],["Tc","Technetium"],["Ru","Ruthenium"],["Rh","Rhodium"],["Pd","Palladium"],["Ag","Silver"],["Cd","Cadmium"],["In","Indium"],["Sn","Tin"],["Sb","Antimony"],["Te","Tellurium"],["I","Iodine"],["Xe","Xenon"],
["Cs","Caesium"],["Ba","Barium"],["La","Lanthanum"],["Ce","Cerium"],["Pr","Praseodymium"],["Nd","Neodymium"],["Pm","Promethium"],["Sm","Samarium"],["Eu","Europium"],["Gd","Gadolinium"],["Tb","Terbium"],["Dy","Dysprosium"],["Ho","Holmium"],["Er","Erbium"],["Tm","Thulium"],["Yb","Ytterbium"],["Lu","Lutetium"],["Hf","Hafnium"],["Ta","Tantalum"],["W","Tungsten"],["Re","Rhenium"],["Os","Osmium"],["Ir","Iridium"],["Pt","Platinum"],["Au","Gold"],["Hg","Mercury"],["Tl","Thallium"],["Pb","Lead"],["Bi","Bismuth"],["Po","Polonium"],["At","Astatine"],["Rn","Radon"],
["Fr","Francium"],["Ra","Radium"],["Ac","Actinium"],["Th","Thorium"],["Pa","Protactinium"],["U","Uranium"],["Np","Neptunium"],["Pu","Plutonium"],["Am","Americium"],["Cm","Curium"],["Bk","Berkelium"],["Cf","Californium"],["Es","Einsteinium"],["Fm","Fermium"],["Md","Mendelevium"],["No","Nobelium"],["Lr","Lawrencium"],["Rf","Rutherfordium"],["Db","Dubnium"],["Sg","Seaborgium"],["Bh","Bohrium"],["Hs","Hassium"],["Mt","Meitnerium"],["Ds","Darmstadtium"],["Rg","Roentgenium"],["Cn","Copernicium"],["Nh","Nihonium"],["Fl","Flerovium"],["Mc","Moscovium"],["Lv","Livermorium"],["Ts","Tennessine"],["Og","Oganesson"]
];

const positions = [];

function addPeriod(numbers, row, columns) {
    numbers.forEach((number, index) => {
        positions.push([number, row, columns[index]]);
    });
}

addPeriod([1, 2], 1, [1, 18]);
addPeriod([3, 4, 5, 6, 7, 8, 9, 10], 2, [1, 2, 13, 14, 15, 16, 17, 18]);
addPeriod([11, 12, 13, 14, 15, 16, 17, 18], 3, [1, 2, 13, 14, 15, 16, 17, 18]);

for (let i = 19; i <= 36; i++) {
    positions.push([i, 4, i - 18]);
}

for (let i = 37; i <= 54; i++) {
    positions.push([i, 5, i - 36]);
}

addPeriod([55, 56], 6, [1, 2]);
addPeriod([72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86], 6,
    [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]);

addPeriod([87, 88], 7, [1, 2]);
addPeriod([104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118], 7,
    [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]);

for (let i = 57; i <= 71; i++) {
    positions.push([i, 8, i - 54]);
}

for (let i = 89; i <= 103; i++) {
    positions.push([i, 9, i - 86]);
}

const table = document.getElementById("periodicTable");

const elementCategories = {
    nonmetal: [1, 6, 7, 8, 15, 16, 34],
    noble: [2, 10, 18, 36, 54, 86, 118],
    metalloid: [5, 14, 32, 33, 51, 52, 84],
    unknown: [109, 110, 111, 112, 113, 114, 115, 116, 117, 118]
};

function getCategory(number) {
    if (elementCategories.noble.includes(number)) return "noble";
    if (elementCategories.nonmetal.includes(number)) return "nonmetal";
    if (elementCategories.metalloid.includes(number)) return "metalloid";
    if (elementCategories.unknown.includes(number)) return "unknown";
    return "metal";
}

if (table) {
    table.innerHTML = "";

    positions.forEach(([number, row, column]) => {
        const [symbol, name] = elements[number - 1];

        const tile = document.createElement("button");
        tile.className = "element " + getCategory(number);
        tile.style.gridRow = row;
        tile.style.gridColumn = column;

        tile.innerHTML = `
            <span class="element-number">${number}</span>
            <strong>${symbol}</strong>
            <small>${name}</small>
        `;

        tile.addEventListener("click", () => {
            document.getElementById("detailSymbol").textContent = symbol;
            document.getElementById("detailName").textContent = name;
            document.getElementById("detailInfo").textContent =
                "Atomic number: " + number;
            document.getElementById("detailExtra").textContent =
                name + " is element number " + number + " in the periodic table.";
        });

        table.appendChild(tile);
    });
}

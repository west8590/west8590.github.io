let mainTable = document.getElementById("mainTable");
let runDropdown = document.getElementById("runDropdown");
let runSubcategory = document.getElementById("runSubCategory");
let copyBox = document.getElementById("copyBox");
let saveInDisplayMode = document.getElementById("saveInDisplayMode");
let totalTimeLabel = document.getElementById("totalTimeLabel");

function readDropdown(dropdown) {
    return dropdown.options[dropdown.selectedIndex].value;
}

function addRunSubcategory(dropdown, text) {
    let option = document.createElement("option");
    let optionText = document.createTextNode(text);
    option.appendChild(optionText);
    dropdown.appendChild(option);
}

function initRunSubcategoryDropdown(name) {
    let dropdown = document.createElement("select");
    let dropdownText = document.createTextNode(name);
    runSubcategory.appendChild(dropdownText);
    runSubcategory.appendChild(dropdown);
    dropdown.setAttribute("id", "runSubcategoryDropdown");
    return dropdown;
}

function insertSecretLevelCheckbox(level) {
    let newBox = document.createElement("input");
    newBox.setAttribute("type", "checkbox");
    let newText = document.createTextNode(level);
    runSubcategory.appendChild(newText);
    runSubcategory.appendChild(newBox);

    let newBreak = document.createElement("br");
    runSubcategory.appendChild(newBreak);
}

function updateRunSubcategoryDropdown() {
    let run = readDropdown(runDropdown);
    runSubcategory.innerHTML = "";
    if (run == "Fraud Full Game") {
        insertSecretLevelCheckbox("0-S");
        insertSecretLevelCheckbox("1-S");
        insertSecretLevelCheckbox("2-S");
        insertSecretLevelCheckbox("4-S");
        insertSecretLevelCheckbox("5-S");
        insertSecretLevelCheckbox("7-S");
    }
    if (run == "Layer") {
        let dropdown = initRunSubcategoryDropdown("Layer: ");

        addRunSubcategory(dropdown, "0: Prelude");
        addRunSubcategory(dropdown, "1: Limbo");
        addRunSubcategory(dropdown, "2: Lust");
        addRunSubcategory(dropdown, "3: Gluttony");
        addRunSubcategory(dropdown, "4: Greed");
        addRunSubcategory(dropdown, "5: Wrath");
        addRunSubcategory(dropdown, "6: Heresy");
        addRunSubcategory(dropdown, "7: Violence");
        addRunSubcategory(dropdown, "8: Fraud");
    }
    if (run == "Act") {
        let dropdown = initRunSubcategoryDropdown("Act: ");

        addRunSubcategory(dropdown, "1: Infinite Hyperdeath");
        addRunSubcategory(dropdown, "2: Imperfect Hatred");
    }
}

function createRowOperation(button) {
    let newOperation = document.createElement("button");
    let newOperationText = document.createTextNode(button);
    newOperation.appendChild(newOperationText);
    return newOperation;
}

function isInt(str) {
    if (typeof str != 'string') return false;
    return /^-?\d+$/.test(str.trim());
}

function isValidTime(str) {
    const regex = /^\s*(?:(\d+):)?([0-5]?\d)(?:\.(\d+))?\s*$/;
    return regex.test(str);
}

function parseTimeToMs(input) {
    if (typeof input === "number") return input * 1000;

    const str = String(input).trim();
    const [minSecPart, msPart = "0"] = str.split(".");
    const ms = Number(msPart.padEnd(3, "0").slice(0, 3));

    const parts = minSecPart.split(":").map(Number);
    let minutes = 0;
    let seconds = 0;

    if (parts.length === 2) {
        [minutes, seconds] = parts;
    } else {
        [seconds] = parts;
    }

    return (minutes * 60 + seconds) * 1000 + ms;
}

function formatMs(totalMs) {
    const roundedMs = Math.round(totalMs);
    const totalSeconds = Math.floor(roundedMs / 1000);
    const ms = String(roundedMs % 1000).padStart(3, "0");

    if (totalSeconds >= 60) {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = String(totalSeconds % 60).padStart(2, "0");
        return `${minutes}:${seconds}.${ms}`;
    }

    return `${totalSeconds}.${ms}`;
}

function calculateTimes() {
    for (let i = 1; i < mainTable.children.length; i++) {
        let row = mainTable.children[i];
        let time = row.children[0].innerText;
        time = time.trim();
        if (time.length === 0) {
            row.children[1].innerText = "";
            continue;
        }
        if (!isValidTime(time)) {
            row.children[1].innerText = "NaN";
            continue;
        }
        if (i == 1) {
            row.children[1].innerText = row.children[0].innerText;
        } else {
            let prevTotal = mainTable.children[i - 1].children[1].innerText;
            if (prevTotal.trim() == "") {
                let toContinue = false;
                for (let offset = 2; offset < mainTable.children.length; offset++) {
                    if (i - offset == 0) {
                        row.children[1].innerText = row.children[0].innerText;
                        toContinue = true;
                        break;
                    }
                    prevTotal = mainTable.children[i - offset].children[1].innerText;
                    if (prevTotal.trim() != "") break;
                }
                if (toContinue) continue;
            }
            if (prevTotal == "NaN") {
                row.children[1].innerText = "NaN";
                continue;
            }

            let curTotal = row.children[0].innerText;
            let totalMs = parseTimeToMs(curTotal) + parseTimeToMs(prevTotal);

            row.children[1].innerText = formatMs(totalMs)
        }
    }
    for (let i = mainTable.children.length - 1; i > 0; i--) {
        let curTotal = mainTable.children[i].children[1].innerText;
        if (curTotal.trim() != "") {
            totalTimeLabel.innerText = "Total Time: " + curTotal;
            return;
        }
    }
    totalTimeLabel.innerText = "Total Time: ";
}

function createRowOperations() {
    let operations = document.createElement("td");

    let newLeft = createRowOperation("<");
    let newRight = createRowOperation(">");
    let newRemove = createRowOperation("-");
    let newAdd = createRowOperation("+");
    let newRestart = createRowOperation("R");

    newLeft.addEventListener('click', (event) => {
        var i = 0;
        let row = event.currentTarget.parentElement.parentElement;
        var child = row;
        while ((child = child.previousSibling) != null) i++;
        if (i != 1) {
            addRowToMainTable(row.children[2].innerText, i - 1, row.children[0].innerText);
            row.remove();
            calculateTimes();
        }
    });
    newRight.addEventListener('click', (event) => {
        var i = 0;
        let row = event.currentTarget.parentElement.parentElement;
        var child = row;
        while ((child = child.previousSibling) != null) i++;
        addRowToMainTable(row.children[2].innerText, i + 2, row.children[0].innerText);
        row.remove();
        calculateTimes();
    });
    newRemove.addEventListener('click', (event) => {
        if (mainTable.children.length == 2) {
            addRowToMainTable("");
        }
        event.currentTarget.parentElement.parentElement.remove();
        calculateTimes();
    });
    newAdd.addEventListener('click', (event) => {
        var i = 0;
        var child = event.currentTarget.parentElement.parentElement;
        while ((child = child.previousSibling) != null) i++;
        addRowToMainTable("", i + 1);
        calculateTimes();
    });
    newRestart.addEventListener('click', (event) => {
        addRowToMainTable(event.currentTarget.parentElement.parentElement.children[2].innerText + " Restart");
        calculateTimes();
    });

    operations.appendChild(newLeft);
    operations.appendChild(newRight);
    operations.appendChild(newRemove);
    operations.appendChild(newAdd);
    operations.appendChild(newRestart);

    return operations;
}

function addRowToMainTable(level, index = -1, time = "") {
    let newRow = document.createElement("tr");
    let newData = document.createElement("td");
    let newData2 = document.createElement("td");
    let newData3 = document.createElement("td");
    let newDataNode3 = document.createTextNode(level);
    let newDataNode1 = document.createTextNode(time);
    newData3.appendChild(newDataNode3);
    newData.appendChild(newDataNode1);
    newData.setAttribute("contenteditable", "");
    newData3.setAttribute("contenteditable", "");

    newData.addEventListener('input', (event) => {
        calculateTimes();
    });

    newRow.appendChild(newData);
    newRow.appendChild(newData2);
    newRow.appendChild(newData3);

    let operations = createRowOperations();

    newRow.appendChild(operations);

    if (index == -1) {
        mainTable.appendChild(newRow);
    } else {
        mainTable.insertBefore(newRow, mainTable.children[index]);
    }
}

function clearMainTable() {
    document.getElementById("mainTable").innerHTML = "";
    let newRow = document.createElement("tr");
    let newHeader1 = document.createElement("th");
    let newHeader2 = document.createElement("th");
    let newHeader3 = document.createElement("th");
    let newHeaderNode1 = document.createTextNode("Time");
    let newHeaderNode2 = document.createTextNode("Total Time");
    let newHeaderNode3 = document.createTextNode("Level");
    newHeader1.appendChild(newHeaderNode1);
    newHeader2.appendChild(newHeaderNode2);
    newHeader3.appendChild(newHeaderNode3);
    newRow.appendChild(newHeader1);
    newRow.appendChild(newHeader2);
    newRow.appendChild(newHeader3);

    let newBlank = document.createElement("th");
    newRow.appendChild(newBlank);

    mainTable.appendChild(newRow);
}

function addLayer(layerNum, levelCount) {
    for (let i = 0; i < levelCount; i++) {
        addRowToMainTable(layerNum + "-" + (i + 1));
    }
}

function clearTable() {
    clearMainTable();
    addRowToMainTable("");
}

function setDefualtLevels() {
    clearMainTable();
    let run = readDropdown(runDropdown);
    if (run == "Fraud Full Game") {
        addLayer(0, 5);
        addLayer(1, 4);
        addLayer(2, 4);
        addLayer(3, 2);
        addLayer(4, 4);
        addLayer(5, 4);
        addLayer(6, 2);
        addLayer(7, 4);
        addLayer(8, 4);
        let offset = 0;
        if (runSubcategory.children[0].checked == true) {
            addRowToMainTable("0-S", 3);
            offset++;
        }
        if (runSubcategory.children[2].checked == true) {
            addRowToMainTable("1-S", 7 + offset);
            offset++;
        }
        if (runSubcategory.children[4].checked == true) {
            addRowToMainTable("2-S", 13 + offset);
            offset++;
        }
        if (runSubcategory.children[6].checked == true) {
            addRowToMainTable("4-S", 18 + offset);
            offset++;
        }
        if (runSubcategory.children[8].checked == true) {
            addRowToMainTable("5-S", 21 + offset);
            offset++;
        }
        if (runSubcategory.children[10].checked == true) {
            addRowToMainTable("7-S", 29 + offset);
            offset++;
        }
        return;
    }
    let runSubcategoryValue = readDropdown(document.getElementById("runSubcategoryDropdown"));
    if (run == "Layer") {
        if (runSubcategoryValue == "0: Prelude") addLayer(0, 5);
        if (runSubcategoryValue == "1: Limbo") addLayer(1, 4);
        if (runSubcategoryValue == "2: Lust") addLayer(2, 4);
        if (runSubcategoryValue == "3: Gluttony") addLayer(3, 2);
        if (runSubcategoryValue == "4: Greed") addLayer(4, 4);
        if (runSubcategoryValue == "5: Wrath") addLayer(5, 4);
        if (runSubcategoryValue == "6: Heresy") addLayer(6, 2);
        if (runSubcategoryValue == "7: Violence") addLayer(7, 4);
        if (runSubcategoryValue == "8: Fraud") addLayer(8, 4);
        return;
    }
    if (run == "Act") {
        if (runSubcategoryValue == "1: Infinite Hyperdeath") {
            addLayer(1, 4);
            addLayer(2, 4);
            addLayer(3, 2);
        }
        if (runSubcategoryValue == "2: Imperfect Hatred") {
            addLayer(4, 4);
            addLayer(5, 4);
            addLayer(6, 2);
        }
    }
}

const B62ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

function B62Encode(str) {
    let result = "";
    for (let i = 0; i < str.length; i++) {
        const code = str.charCodeAt(i);

        if (code > 255) {
            throw new Error(`Character '${str[i]}' exceeds 1-byte ASCII/Latin-1 range.`);
        }

        const first = B62ALPHABET[Math.floor(code / 62)];
        const second = B62ALPHABET[code % 62];

        result += first + second;
    }
    return result;
}

function B62Decode(encodedStr) {
    if (encodedStr.length % 2 !== 0) {
        throw new Error("Input string length must be a multiple of 2.");
    }

    const decodedValues = [];

    for (let i = 0; i < encodedStr.length; i += 2) {
        const firstChar = encodedStr[i];
        const secondChar = encodedStr[i + 1];

        const val1 = B62ALPHABET.indexOf(firstChar);
        const val2 = B62ALPHABET.indexOf(secondChar);

        if (val1 === -1 || val2 === -1) {
            throw new Error(`Invalid Base62 character found at index ${i}`);
        }

        const number = val1 * 62 + val2;
        decodedValues.push(number);
    }

    return String.fromCharCode(...decodedValues);
}

function saveURL() {
    let URL = "https://west8590.github.io/speedruncalc/?t=";
    for (let i = 1; i < mainTable.children.length; i++) {
        URL += B62Encode(mainTable.children[i].children[0].innerText) +
            "_" + B62Encode(mainTable.children[i].children[2].innerText);
        if (i != mainTable.children.length - 1) {
            URL += "_";
        }
    }

    if (saveInDisplayMode.checked) {
        URL += "&d=1";
    }

    copyBox.value = URL;
    copyBox.select();
}

copyBox.addEventListener("focus", () => {
    copyBox.select();
});

function turnOffAllPages() {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
}

function showPage(pageId) {
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }
}

function turnOnDisplayMode() {
    turnOffAllPages();
    showPage("tableing");
    showPage("displaying");
    for (const row of mainTable.children) {
        row.children[3].remove();
        row.children[0].removeAttribute("contenteditable");
        row.children[2].removeAttribute("contenteditable");
    }
}

function turnOffDisplayMode() {
    turnOffAllPages();
    showPage("tableing");
    showPage("editing");
    for (let i = 1; i < mainTable.children.length; i++) {
        let row = mainTable.children[i];
        row.children[0].setAttribute("contenteditable", "");
        row.children[2].setAttribute("contenteditable", "");
        let newOperations = createRowOperations();
        row.appendChild(newOperations);
    }
    let blankFix = document.createElement("th");
    mainTable.children[0].appendChild(blankFix);
}

function turnOnHelp() {
    turnOffAllPages();
    showPage("helping");
}

function turnOffHelp() {
    turnOffAllPages();
    showPage("tableing");
    showPage("editing");
}



const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const encodedTimes = urlParams.get('t');


runDropdown.addEventListener('change', function() {
    updateRunSubcategoryDropdown()
});

clearMainTable();

if (encodedTimes == null || encodedTimes == "") {
    addRowToMainTable("");
} else {
    const encodedTimeList = encodedTimes.split("_");
    let times = [];
    for (const encodedTime of encodedTimeList) {
        times.push(B62Decode(encodedTime));
    }
    for (let i = 0; i < times.length; i += 2) {
        addRowToMainTable(times[i + 1], -1, times[i]);
    }
}

calculateTimes();

if (urlParams.get('d') == "1") {
    turnOnDisplayMode();
}

updateRunSubcategoryDropdown();
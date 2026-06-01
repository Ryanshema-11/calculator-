function addToDisplay(value) {
    document.getElementById("display").value += value;
}

function calculate() {
    let answer = eval(document.getElementById("display").value);

    document.getElementById("display").value = answer;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}
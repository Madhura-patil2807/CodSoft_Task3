function appendValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function backspace() {
    let display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
}

function calculate() {
    let output = document.getElementById("display").value;
    try {
        document.getElementById("display").value = eval(output);
    } catch {
        document.getElementById("display").value = "Error";
    }
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}

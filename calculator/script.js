const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
let currentInput = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      currentInput = "";
      display.value = "";
    } else if (value === "⌫") {
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput;
    } else if (value === "=") {
      try {
        currentInput = currentInput
          .replace(/×/g, "*")
          .replace(/÷/g, "/")
          .replace(/−/g, "-");
        display.value = eval(currentInput);
        currentInput = display.value;
      } catch {
        display.value = "Error";
      }
    } else {
      currentInput += value;
      display.value = currentInput;
    }
  });
});

// Bonus: Keyboard support
document.addEventListener("keydown", (e) => {
  if (/[0-9+\-*/.]/.test(e.key)) {
    currentInput += e.key
      .replace("*", "×")
      .replace("/", "÷")
      .replace("-", "−");
    display.value = currentInput;
  } else if (e.key === "Enter") {
    try {
      currentInput = currentInput
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-");
      display.value = eval(currentInput);
      currentInput = display.value;
    } catch {
      display.value = "Error";
    }
  } else if (e.key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
  } else if (e.key.toLowerCase() === "c") {
    currentInput = "";
    display.value = "";
  }
});

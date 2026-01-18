javascript
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      display.textContent = "0";
    } 
    else if (value === "⌫") {
      display.textContent =
        display.textContent.length > 1
          ? display.textContent.slice(0, -1)
          : "0";
    } 
    else if (value === "=") {
      try {
        display.textContent = eval(display.textContent);
      } catch {
        display.textContent = "Error";
      }
    } 
    else {
      if (display.textContent === "0") {
        display.textContent = value;
      } else {
        display.textContent += value;
      }
    }
  });
});

// Keyboard Support
document.addEventListener("keydown", (e) => {
  if ("0123456789+-*/.".includes(e.key)) {
    display.textContent =
      display.textContent === "0" ? e.key : display.textContent + e.key;
  } else if (e.key === "Enter") {
    display.textContent = eval(display.textContent);
  } else if (e.key === "Backspace") {
    display.textContent =
      display.textContent.length > 1
        ? display.textContent.slice(0, -1)
        : "0";
  }
});
document.addEventListener("keydown", function(event) {
    if (event.key >= 0 && event.key <= 9 || "+-*/.".includes(event.key)) {
        appendValue(event.key);
    } else if (event.key === "Enter") {
        calculate();
    } else if (event.key === "Backspace") {
        display.value = display.value.slice(0, -1);
    } else if (event.key === "Escape") {
        clearDisplay();
    }
});
let expression = "";
let isDegree = true;
let cinematicRunning = false;

function append(value) {
    if (cinematicRunning) return;
    expression += value;
    document.getElementById("expression").innerText = expression;
}

function clearAll() {
    expression = "";
    document.getElementById("expression").innerText = "";
    document.getElementById("result").innerText = "0";
}

function deleteLast() {
    if (cinematicRunning) return;
    expression = expression.slice(0, -1);
    document.getElementById("expression").innerText = expression;
}

function toggleDegRad() {
    isDegree = !isDegree;
    document.getElementById("mode").innerText = isDegree ? "DEG" : "RAD";
}

function safeEval(exp) {
    return Function('"use strict";return (' + exp + ')')();
}

function evaluateExpression() {
    let exp = expression;

    exp = exp.replace(/pi/g, "Math.PI");
    exp = exp.replace(/e/g, "Math.E");
    exp = exp.replace(/sqrt\(/g, "Math.sqrt(");
    exp = exp.replace(/\^/g, "**");
    exp = exp.replace(/log\(/g, "Math.log10(");
    exp = exp.replace(/ln\(/g, "Math.log(");

    if (isDegree) {
        exp = exp.replace(/sin\(([^)]+)\)/g, "Math.sin(($1)*Math.PI/180)");
        exp = exp.replace(/cos\(([^)]+)\)/g, "Math.cos(($1)*Math.PI/180)");
        exp = exp.replace(/tan\(([^)]+)\)/g, "Math.tan(($1)*Math.PI/180)");
    } else {
        exp = exp.replace(/sin\(/g, "Math.sin(");
        exp = exp.replace(/cos\(/g, "Math.cos(");
        exp = exp.replace(/tan\(/g, "Math.tan(");
    }

    return safeEval(exp);
}

function startCinematic() {
    if (cinematicRunning) return;
    cinematicRunning = true;

    let resultElement = document.getElementById("result");
    let display = document.querySelector(".display");

    let coreMessages = [
        "🧠 Initializing ultra-smart calculation engine...",
        "🔍 Scanning brain for mathematical confidence...",
        "📊 Confidence level detected: 3%",
        "🧮 Borrowing brain cells from nearby students...",
        "📚 Pretending I studied this chapter...",
        "😎 Acting confident while panicking internally...",
        "🌍 Connecting to global knowledge systems...",
        "📡 Searching entire internet for answer...",
        "📞 Asking my girlfriend for confirmation...",
        "❌ Error 404: Girlfriend not found.",
        "💔 Emotional damage detected...",
        "🧃 Taking short juice break...",
        "🔁 Re-attempting calculation with bravery...",
        "📊 Verifying numbers aren't lying...",
        "🤔 Double checking because trust issues...",
        "🤖 Trying advanced calculator face expression...",
        "🙏 Switching to prayer mode...",
        "📨 Sending urgent request to higher powers...",
        "✨ Divine system processing request..."
    ];

    // Shuffle
    for (let i = coreMessages.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [coreMessages[i], coreMessages[j]] = [coreMessages[j], coreMessages[i]];
    }

    let finalMessages = [
        ...coreMessages,
        "🌤️ Heaven typing...",
        "⚡ Divine response received!"
    ];

    let index = 0;

    function showNext() {
        if (index < finalMessages.length) {
            resultElement.innerText = finalMessages[index];
            index++;
            setTimeout(showNext, 1500);
        } else {
            display.classList.add("divine-glow");

            setTimeout(() => {
                try {
                    let answer = evaluateExpression();
                    resultElement.innerText = "🌟 Final Answer: " + answer;
                } catch {
                    resultElement.innerText = "⚠️ Calculation confidence: 0%";
                }

                display.classList.remove("divine-glow");
                cinematicRunning = false;
            }, 1500);
        }
    }

    showNext();
}
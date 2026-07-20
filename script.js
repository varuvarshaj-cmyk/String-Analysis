function analyzeString(str) {
    let lower = str.toLowerCase();

    let countA = 0;
    for (let i = 0; i < str.length; i++) {
        if (str[i].toLowerCase() === "a") {
            countA++;
        }
    }

    return {
        length: str.length,
        lowercase: lower,
        uppercase: str.toUpperCase(),
        containsJavaScript: lower.includes("javascript"),
        countOfA: countA
    };
}

function displayResult() {
    let text = document.getElementById("text").value;

    let result = analyzeString(text);

    document.getElementById("result").textContent =
        JSON.stringify(result, null, 2);
}
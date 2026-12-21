"use strict";

// Email validation
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const emailInput = document.getElementById("email-input");
const emailResult = document.getElementById("email-result");

function setEmailResult(message, isValid) {
  emailResult.textContent = message;
  emailResult.className = `result-box ${isValid ? "success" : "error"}`;
}

function validateEmail() {
  const email = emailInput.value.trim();
  if (!email) {
    setEmailResult("Please enter an email address.", false);
    emailInput.focus();
    return;
  }
  if (emailPattern.test(email)) {
    setEmailResult(`Valid email address: ${email}`, true);
  } else {
    setEmailResult(`Invalid email address: ${email}`, false);
  }
}

document.getElementById("email-validate").addEventListener("click", validateEmail);
emailInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") validateEmail();
});
document.getElementById("email-clear").addEventListener("click", () => {
  emailInput.value = "";
  emailResult.textContent = "Enter an email address to begin.";
  emailResult.className = "result-box";
  emailInput.focus();
});

// Password validation uses separate regular expressions for each rule.
const passwordInput = document.getElementById("password-input");
const passwordRules = {
  length: { pattern: /^.{8,}$/s, element: document.querySelector('[data-rule="length"]') },
  uppercase: { pattern: /[A-Z]/, element: document.querySelector('[data-rule="uppercase"]') },
  lowercase: { pattern: /[a-z]/, element: document.querySelector('[data-rule="lowercase"]') },
  digit: { pattern: /\d/, element: document.querySelector('[data-rule="digit"]') },
  special: { pattern: /[^A-Za-z0-9\s]/, element: document.querySelector('[data-rule="special"]') }
};
const strengthBar = document.getElementById("strength-bar");
const strengthLabel = document.getElementById("strength-label");
const passwordResult = document.getElementById("password-result");

function validatePassword() {
  const password = passwordInput.value;
  let passedCount = 0;

  Object.values(passwordRules).forEach((rule) => {
    const passed = rule.pattern.test(password);
    rule.element.classList.toggle("passed", passed);
    rule.element.querySelector("span").textContent = passed ? "✓" : "○";
    if (passed) passedCount += 1;
  });

  let strength = "Weak";
  let strengthColor = "#fb7185";
  let strengthWidth = "20%";
  if (passedCount >= 3 && passedCount < 5) {
    strength = "Medium";
    strengthColor = "#fbbf24";
    strengthWidth = "65%";
  } else if (passedCount === 5) {
    strength = "Strong";
    strengthColor = "#34d399";
    strengthWidth = "100%";
  }

  strengthLabel.textContent = password ? strength : "Weak";
  strengthLabel.style.color = password ? strengthColor : "#fb7185";
  strengthBar.style.width = password ? strengthWidth : "0";
  strengthBar.style.background = password ? strengthColor : "#fb7185";

  if (!password) {
    passwordResult.textContent = "Start typing to check your password.";
    passwordResult.className = "result-box";
  } else if (passedCount === 5) {
    passwordResult.textContent = "All password requirements are met.";
    passwordResult.className = "result-box success";
  } else {
    passwordResult.textContent = `${5 - passedCount} requirement${5 - passedCount === 1 ? "" : "s"} still to meet.`;
    passwordResult.className = "result-box error";
  }
}

passwordInput.addEventListener("input", validatePassword);
document.getElementById("password-toggle").addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
  document.getElementById("password-toggle").setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
  document.getElementById("password-toggle").setAttribute("aria-pressed", String(isPassword));
});

// Safe text pattern matching
const patternText = document.getElementById("pattern-text");
const regexInput = document.getElementById("regex-input");
const regexFlags = document.getElementById("regex-flags");
const highlightOutput = document.getElementById("highlight-output");
const matchCount = document.getElementById("match-count");
const matchStatus = document.getElementById("match-status");
const matchList = document.getElementById("match-list");

function getMatchArray(text, regex) {
  const matches = [];
  if (!regex.global) regex = new RegExp(regex.source, `${regex.flags}g`);
  let match;
  while ((match = regex.exec(text)) !== null) {
    matches.push({ text: match[0], index: match.index });
    if (match[0] === "") regex.lastIndex++;
  }
  return matches;
}

function renderHighlightedText(text, matches) {
  highlightOutput.replaceChildren();
  let previousIndex = 0;
  matches.forEach((match) => {
    if (match.index < previousIndex) return;
    highlightOutput.append(document.createTextNode(text.slice(previousIndex, match.index)));
    const mark = document.createElement("mark");
    mark.textContent = match.text;
    highlightOutput.append(mark);
    previousIndex = match.index + match.text.length;
  });
  highlightOutput.append(document.createTextNode(text.slice(previousIndex)));
}

function runPatternMatch() {
  const text = patternText.value;
  const pattern = regexInput.value;
  const flags = regexFlags.value.trim();

  matchList.replaceChildren();
  if (!text) {
    matchCount.textContent = "0 matches";
    matchStatus.textContent = "Enter text to search";
    highlightOutput.textContent = "";
    return;
  }
  if (!pattern) {
    matchCount.textContent = "0 matches";
    matchStatus.textContent = "Enter a regular expression";
    highlightOutput.textContent = text;
    return;
  }
  try {
    const regex = new RegExp(pattern, flags);
    const matches = getMatchArray(text, regex);
    renderHighlightedText(text, matches);
    matchCount.textContent = `${matches.length} match${matches.length === 1 ? "" : "es"}`;
    matchStatus.textContent = matches.length ? "Matches highlighted below" : "No matches found";

    matches.slice(0, 50).forEach((match, index) => {
      const chip = document.createElement("span");
      chip.className = "match-chip";
      chip.textContent = `${index + 1}: ${match.text || "(empty)"}`;
      matchList.append(chip);
    });
  } catch (error) {
    matchCount.textContent = "Invalid regex";
    matchStatus.textContent = "Check the pattern or flags";
    highlightOutput.textContent = text;
    const message = document.createElement("span");
    message.className = "match-chip";
    message.textContent = error.message;
    matchList.append(message);
  }
}

document.getElementById("pattern-match").addEventListener("click", runPatternMatch);
patternText.addEventListener("input", () => {
  if (patternText.value && regexInput.value) runPatternMatch();
});
regexInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") runPatternMatch();
});

document.querySelectorAll(".preset").forEach((preset) => {
  preset.addEventListener("click", () => {
    document.querySelectorAll(".preset").forEach((item) => item.classList.remove("active"));
    preset.classList.add("active");
    regexInput.value = preset.dataset.pattern;
    regexFlags.value = preset.dataset.flags;
    document.getElementById("preset-description").textContent = `Preset meaning: ${preset.dataset.description}`;
    runPatternMatch();
  });
});

document.getElementById("pattern-clear").addEventListener("click", () => {
  patternText.value = "";
  regexInput.value = "";
  regexFlags.value = "g";
  highlightOutput.textContent = "";
  matchList.replaceChildren();
  matchCount.textContent = "0 matches";
  matchStatus.textContent = "Ready to search";
  document.getElementById("preset-description").textContent = "Choose a preset or enter a custom pattern.";
  patternText.focus();
});

// DFA implementation exactly matches the required transition table.
const dfaTransitions = {
  q0: { a: "q1", b: "q0" },
  q1: { a: "q1", b: "q2" },
  q2: { a: "q1", b: "q3" },
  q3: { a: "q1", b: "q0" }
};

function testDfa() {
  const input = document.getElementById("dfa-input").value.trim();
  const sequenceElement = document.getElementById("dfa-sequence");
  const resultElement = document.getElementById("dfa-result");

  document.querySelectorAll(".dfa-state").forEach((state) => state.classList.remove("active"));

  if (!input) {
    sequenceElement.textContent = "q0";
    resultElement.textContent = "Enter a string to test the DFA.";
    resultElement.className = "result-box";
    return;
  }
  if (!/^[ab]+$/.test(input)) {
    sequenceElement.textContent = "q0";
    resultElement.textContent = "Rejected: the string may contain only a and b.";
    resultElement.className = "result-box error";
    return;
  }

  let state = "q0";
  const sequence = ["q0"];
  for (const symbol of input) {
    state = dfaTransitions[state][symbol];
    sequence.push(state);
  }
  sequenceElement.textContent = sequence.join(" → ");

  if (state === "q3") {
    resultElement.textContent = `Accepted: "${input}" ends with abb and reaches the final state q3.`;
    resultElement.className = "result-box success";
  } else {
    resultElement.textContent = `Rejected: "${input}" does not end with abb.`;
    resultElement.className = "result-box error";
  }

  const finalState = document.querySelector(`.dfa-state[data-state="${state}"]`);
  if (finalState) finalState.classList.add("active");
}

document.getElementById("dfa-test").addEventListener("click", testDfa);
document.getElementById("dfa-input").addEventListener("keydown", (event) => {
  if (event.key === "Enter") testDfa();
});

// Mobile navigation
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.getElementById("nav-links");
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// Initialize visible pattern output
runPatternMatch();

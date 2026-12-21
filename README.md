# RegexLab – Regular Expressions and Their Applications

![Project](https://img.shields.io/badge/Project-Automata%20Theory-blue)
![Technology](https://img.shields.io/badge/Technology-HTML%20%7C%20CSS%20%7C%20JavaScript-orange)
![Status](https://img.shields.io/badge/Status-Completed-success)

**RegexLab** is an interactive web-based application developed to demonstrate the practical applications of Regular Expressions and their connection to Finite Automata.

The project provides practical tools for validating email addresses, checking password requirements, and identifying patterns in text. It also explains how regular expressions relate to regular languages, Nondeterministic Finite Automata (NFA), and Deterministic Finite Automata (DFA).

## Project Overview

Regular Expressions (Regex) are sequences of characters used to define search patterns. They are widely used in software development for input validation, searching, data extraction, and text processing.

This project demonstrates these concepts through an interactive website where users can experiment with regular expressions and understand their applications.

## Objectives

- Understand the fundamentals of Regular Expressions.
- Demonstrate email validation using regex patterns.
- Implement password validation based on predefined security requirements.
- Perform pattern matching on user-provided text.
- Understand the relationship between Regular Expressions and Finite Automata.
- Demonstrate DFA state transitions through an interactive example.

## Features

### 1. Email Validation
- Accepts an email address as input.
- Checks the email using a regular expression.
- Displays valid or invalid results.
- Explains the pattern used for validation.

### 2. Password Validation
Checks whether a password satisfies the following requirements:

- Minimum 8 characters.
- At least one uppercase letter.
- At least one lowercase letter.
- At least one digit.
- At least one special character.

Displays the validation results and password strength.

### 3. Text Pattern Matching
- Allows users to enter custom text.
- Accepts custom regular expression patterns.
- Finds matching occurrences.
- Highlights matching text.
- Displays the total number of matches.
- Includes sample patterns for experimentation.

### 4. Regular Expressions Learning Section
Explains common regex symbols, their meanings, and practical examples.

### 5. Connection to Finite Automata
Demonstrates the relationship between regular expressions and finite automata.

Includes an example:

**Regular Expression:** `(a|b)*abb`

This expression represents strings over the alphabet `{a,b}` that end with `abb`.

The website includes a DFA transition diagram and an interactive string tester to demonstrate accepted and rejected strings.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Validation and pattern matching |
| JavaScript RegExp | Regular expression processing |
| Git | Version control |
| GitHub | Source code hosting |
| GitHub Pages | Website deployment |

## Project Structure

```text
regular-expression-validator/
│
├── index.html       # Main website structure
├── style.css        # Website styling
├── script.js        # Application functionality
├── README.md        # Project documentation
└── .gitignore       # Git ignored files
```

## How to Run the Project Locally

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html`.
4. Run the website using the Live Server extension.
5. Explore the available validation and pattern-matching tools.

Alternatively, open `index.html` directly in a web browser.

## Sample Test Cases

### Email Validation

| Input | Expected Result |
|---|---|
| sam@gmail.com | Valid |
| student@vvce.ac.in | Valid |
| sam@gmail | Invalid |
| @gmail.com | Invalid |
| samgmail.com | Invalid |

### Password Validation

| Password | Expected Result |
|---|---|
| Sam@12345 | Valid |
| password | Invalid |
| SAMRUDH123 | Invalid |
| Samrudh@ | Invalid |

### DFA String Testing

Regular Expression: `(a|b)*abb`

| Input | Result |
|---|---|
| abb | Accepted |
| aabb | Accepted |
| babb | Accepted |
| ababb | Accepted |
| aba | Rejected |
| aab | Rejected |

## Connection Between Regular Expressions and Finite Automata

Regular Expressions and Finite Automata are closely related through the concept of regular languages.

Every regular expression describes a regular language, and every regular language can be recognized by an equivalent finite automaton.

A regular expression can be converted into an NFA, and an equivalent DFA can be constructed from that NFA.

This project demonstrates the concept using the expression `(a|b)*abb` and a DFA that accepts strings ending with `abb`.

## Applications of Regular Expressions

- Email and form validation.
- Password requirement checking.
- Searching and replacing text.
- Extracting information from documents.
- Log file analysis.
- Input validation in software applications.
- Pattern identification in large text files.

## Future Enhancements

- Advanced regular expression testing tools.
- Visual NFA construction.
- Step-by-step conversion of regular expressions into finite automata.
- More interactive DFA and NFA examples.
- Additional input validation features.

## Conclusion

RegexLab demonstrates how the theoretical concepts of Regular Expressions and Finite Automata can be applied to practical software applications.

Through email validation, password checking, text pattern matching, and interactive DFA simulation, the project provides an accessible way to understand the importance of regular languages in computer science.

## Author

**Samrudh B N**

Computer Science and Engineering  
Vidyavardhaka College of Engineering, Mysuru

**Subject:** Automata Theory

---

*Developed as an academic project to explore Regular Expressions and their applications.*
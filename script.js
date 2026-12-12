 // Taytum Carpenter - shared JavaScript for every page
// Each feature checks that its elements exist first,
// so this one file works on index.html, projects.html and about.html.

// Tells the CSS that JavaScript is working (turns on animations, the phone menu and flip cards).
// If this file ever fails to load, the page still shows all of its content.
document.documentElement.classList.add("js");

// True when the visitor asked their device for less motion
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ===== 1. DARK MODE (every page) =====
function setupTheme() {
  const toggle = document.querySelector(".theme-toggle");
  if (!toggle) return;
  const icon = toggle.querySelector(".theme-icon");

  function applyTheme(dark) {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    toggle.setAttribute("aria-pressed", String(dark));
    if (icon) icon.textContent = dark ? "☀️" : "🌙";
  }

  // Start with the visitor's device setting, unless they picked before
  let isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  try {
    const saved = localStorage.getItem("taytum-theme");
    if (saved) isDark = saved === "dark";
  } catch (error) {
    // Storage is not available: just use the default
  }
  applyTheme(isDark);

  toggle.addEventListener("click", function () {
    isDark = !isDark;
    applyTheme(isDark);
    try {
      localStorage.setItem("taytum-theme", isDark ? "dark" : "light");
    } catch (error) {
      // Storage is not available: the theme still changes for this visit
    }
  });
}

// ===== 2. PHONE MENU (every page) =====
function setupMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#primary-nav");
  if (!toggle || !nav) return;

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
  }

  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });
}

// ===== 3. HEADER SHADOW + BACK-TO-TOP BUTTON (every page) =====
function setupScrollHelpers() {
  const header = document.querySelector(".site-header");
  const topButton = document.querySelector("#to-top");

  function update() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 10);
    if (topButton) topButton.hidden = window.scrollY < 400;
  }

  window.addEventListener("scroll", update, { passive: true });
  update();

  if (topButton) {
    topButton.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      const main = document.querySelector("#main");
      if (main) main.focus({ preventScroll: true }); // keyboard users start again at the top
    });
  }
}

// ===== 4. SCROLL REVEAL (every page) =====
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (items.length === 0) return;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach(function (item) {
      item.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

  items.forEach(function (item) {
    observer.observe(item);
  });
}

// ===== 5. TYPING EFFECT (index.html) =====
function setupTyping() {
  const typed = document.querySelector(".typed");
  if (!typed || prefersReducedMotion) return;

  const roles = [
    "an IT student",
    "a future robotics engineer",
    "a web page builder",
    "a reader and writer"
  ];
  let roleIndex = 0;
  let text = roles[0];
  let deleting = true;

  function tick() {
    if (deleting) {
      text = text.slice(0, -1);
      typed.textContent = text;
      if (text.length === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(tick, 300);
        return;
      }
      setTimeout(tick, 45);
    } else {
      const role = roles[roleIndex];
      text = role.slice(0, text.length + 1);
      typed.textContent = text;
      if (text === role) {
        deleting = true;
        setTimeout(tick, 1800); // pause so people can read it
        return;
      }
      setTimeout(tick, 90);
    }
  }

  setTimeout(tick, 1800);
}

// ===== 6. BYTE THE ROBOT (index.html) =====
function setupByte() {
  const robot = document.querySelector("#byte");
  const bubble = document.querySelector("#byte-says");
  const factButton = document.querySelector("#byte-fact");
  if (!robot || !bubble || !factButton) return;

  const facts = [
    "Beep! The word “robot” comes from Karel Čapek's 1920 play R.U.R.",
    "Boop! Unimate, the first industrial robot, started working at General Motors in 1961.",
    "Beep! NASA's Perseverance rover landed on Mars on February 18, 2021.",
    "Bzzt! The Roomba robot vacuum first came out in 2002.",
    "Beep! In 1947, a real moth was found stuck in the Harvard Mark II computer: a true computer bug!",
    "Boop! Ada Lovelace published what is often called the first computer program in 1843.",
    "Beep! Isaac Asimov wrote the Three Laws of Robotics in his 1942 story “Runaround.”",
    "Bzzt! Sojourner became the first rover to drive on Mars in 1997."
  ];
  let lastFact = -1;
  let talkTimer;

  function talk() {
    robot.classList.add("is-talking");
    clearTimeout(talkTimer);
    talkTimer = setTimeout(function () {
      robot.classList.remove("is-talking");
    }, 1500);
  }

  factButton.addEventListener("click", function () {
    let index;
    do {
      index = Math.floor(Math.random() * facts.length);
    } while (index === lastFact); // never the same fact twice in a row
    lastFact = index;
    bubble.textContent = facts[index];
    talk();
  });

  const colors = { teal: "#315c54", purple: "#6b3fa0", yellow: "#d99a00" };
  const swatches = document.querySelectorAll(".swatch");

  swatches.forEach(function (swatch) {
    swatch.addEventListener("click", function () {
      robot.style.setProperty("--robot-color", colors[swatch.dataset.color]);
      swatches.forEach(function (other) {
        other.setAttribute("aria-pressed", String(other === swatch));
      });
      bubble.textContent = "Ooh, I love being " + swatch.textContent.trim().toLowerCase() + "!";
      talk();
    });
  });
}

// ===== 7. FLIP CARDS (projects.html) =====
function setupFlipCards() {
  document.querySelectorAll(".flip-card").forEach(function (card) {
    const front = card.querySelector(".flip-front");
    const back = card.querySelector(".flip-back");
    if (!front || !back) return;

    const frontButton = front.querySelector(".flip-btn");
    const backButton = back.querySelector(".flip-btn");

    // The hidden side can't be reached by keyboard or screen reader
    function setFlipped(flipped) {
      card.classList.toggle("is-flipped", flipped);
      front.inert = flipped;
      back.inert = !flipped;
      front.setAttribute("aria-hidden", String(flipped));
      back.setAttribute("aria-hidden", String(!flipped));
    }

    setFlipped(false);

    frontButton.addEventListener("click", function () {
      setFlipped(true);
      backButton.focus();
    });

    backButton.addEventListener("click", function () {
      setFlipped(false);
      frontButton.focus();
    });
  });
}

// ===== 8. ROBOT QUIZ (projects.html) =====
function setupQuiz() {
  const quiz = document.querySelector("#quiz");
  if (!quiz) return;

  const progress = document.querySelector("#quiz-progress");
  const questionText = document.querySelector("#quiz-question");
  const answersBox = document.querySelector("#quiz-answers");
  const feedback = document.querySelector("#quiz-feedback");
  const nextButton = document.querySelector("#quiz-next");

  const questions = [
    {
      question: "Where does the word “robot” come from?",
      answers: ["A 1980s video game", "A 1920 Czech play called R.U.R.", "A NASA report"],
      correct: 1,
      fact: "Writer Karel Čapek used the word “robot” in his 1920 play R.U.R."
    },
    {
      question: "What was the name of the first industrial robot?",
      answers: ["Unimate", "Roomba", "Atlas"],
      correct: 0,
      fact: "Unimate started working at a General Motors factory in 1961."
    },
    {
      question: "Who wrote what is often called the first computer program?",
      answers: ["Bill Gates", "Steve Jobs", "Ada Lovelace"],
      correct: 2,
      fact: "Ada Lovelace published it in 1843, more than 100 years before modern computers."
    },
    {
      question: "Which NASA rover landed on Mars in February 2021?",
      answers: ["Sojourner", "Perseverance", "Spirit"],
      correct: 1,
      fact: "Perseverance landed on February 18, 2021."
    },
    {
      question: "What does HTML stand for?",
      answers: ["High Tech Modern Language", "Home Tool Markup Language", "HyperText Markup Language"],
      correct: 2,
      fact: "HTML stands for HyperText Markup Language. Tim Berners-Lee created it for the World Wide Web."
    }
  ];

  let current = 0;
  let score = 0;
  let finished = false;

  function showQuestion() {
    const item = questions[current];
    finished = false;
    progress.textContent = "Question " + (current + 1) + " of " + questions.length;
    questionText.textContent = item.question;
    feedback.textContent = "";
    feedback.className = "quiz-feedback";
    nextButton.hidden = true;
    answersBox.innerHTML = "";

    item.answers.forEach(function (answer, index) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "quiz-answer";
      button.textContent = answer;
      button.addEventListener("click", function () {
        chooseAnswer(index, button);
      });
      answersBox.appendChild(button);
    });
  }

  function chooseAnswer(index, button) {
    const item = questions[current];
    const buttons = answersBox.querySelectorAll(".quiz-answer");

    buttons.forEach(function (b) {
      b.disabled = true;
    });

    const rightButton = buttons[item.correct];
    rightButton.classList.add("is-correct");
    rightButton.textContent = "✅ " + rightButton.textContent;

    if (index === item.correct) {
      score++;
      feedback.textContent = "Correct! " + item.fact;
      feedback.classList.add("is-correct");
    } else {
      button.classList.add("is-wrong");
      button.textContent = "❌ " + button.textContent;
      feedback.textContent = "Not quite. " + item.fact;
      feedback.classList.add("is-wrong");
    }

    nextButton.textContent = current === questions.length - 1 ? "See My Score" : "Next Question";
    nextButton.hidden = false;
    nextButton.focus();
  }

  function showScore() {
    finished = true;
    progress.textContent = "Quiz complete!";
    questionText.textContent = "You got " + score + " out of " + questions.length + " right!";
    answersBox.innerHTML = "";
    feedback.className = "quiz-feedback is-correct";

    if (score === questions.length) {
      feedback.textContent = "Perfect score! Byte is doing a happy robot dance.";
    } else if (score >= 3) {
      feedback.textContent = "Nice work! You know your tech.";
    } else {
      feedback.textContent = "Good try! Play again to beat your score.";
    }

    nextButton.textContent = "Play Again";
    nextButton.hidden = false;
    nextButton.focus();
  }

  nextButton.addEventListener("click", function () {
    if (finished) {
      current = 0;
      score = 0;
    } else {
      current++;
      if (current >= questions.length) {
        showScore();
        return;
      }
    }
    showQuestion();
    answersBox.querySelector(".quiz-answer").focus();
  });

  showQuestion();
}

// ===== 9. CONTACT FORM with validation, counter and confetti (about.html) =====
function launchConfetti() {
  if (prefersReducedMotion) return;

  const box = document.createElement("div");
  box.className = "confetti";
  box.setAttribute("aria-hidden", "true");
  const colors = ["#315c54", "#6b3fa0", "#f5c518", "#7fd1c0", "#c4a6ff"];

  for (let i = 0; i < 60; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.animationDuration = 2 + Math.random() * 1.5 + "s";
    piece.style.animationDelay = Math.random() * 0.5 + "s";
    box.appendChild(piece);
  }

  document.body.appendChild(box);
  setTimeout(function () {
    box.remove();
  }, 4500);
}

function setupContactForm() {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const messageInput = document.querySelector("#message");
  const counter = document.querySelector("#message-count");
  const status = document.querySelector("#form-status");
  const fields = [nameInput, emailInput, messageInput];
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const emptyMessages = {
    name: "Please enter your full name.",
    email: "Please enter your email address.",
    message: "Please write a message."
  };

  function getError(input) {
    const value = input.value.trim();
    if (value === "") return emptyMessages[input.id];
    if (input.type === "email" && !emailPattern.test(value)) {
      return "Please enter a valid email, like name@example.com.";
    }
    return "";
  }

  function showError(input, message) {
    const box = document.getElementById(input.id + "-error");
    box.textContent = "⚠️ " + message;
    box.hidden = false;
    input.setAttribute("aria-invalid", "true");
  }

  function clearError(input) {
    const box = document.getElementById(input.id + "-error");
    box.textContent = "";
    box.hidden = true;
    input.removeAttribute("aria-invalid");
  }

  function updateCounter() {
    const max = Number(messageInput.getAttribute("maxlength")) || 500;
    const count = messageInput.value.length;
    counter.textContent = count + " / " + max + " characters";
    counter.classList.toggle("near-limit", count >= max - 50);
  }

  messageInput.addEventListener("input", updateCounter);

  // Errors disappear as soon as the field is fixed
  fields.forEach(function (input) {
    input.addEventListener("input", function () {
      if (input.getAttribute("aria-invalid") === "true" && getError(input) === "") {
        clearError(input);
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let firstProblem = null;

    fields.forEach(function (input) {
      const message = getError(input);
      if (message) {
        showError(input, message);
        if (!firstProblem) firstProblem = input;
      } else {
        clearError(input);
      }
    });

    if (firstProblem) {
      status.textContent = "Please fix the fields marked in red.";
      status.className = "form-status is-error";
      firstProblem.focus();
      return;
    }

    const name = nameInput.value.trim();
    status.textContent = "Thanks, " + name + "! Your message is on its way. 🚀";
    status.className = "form-status is-success";
    form.reset();
    updateCounter();
    launchConfetti();
  });
}

// ===== START EVERYTHING =====
// Each feature runs on its own: if one has a problem, the others still work.
[
  setupTheme,
  setupReveal,
  setupMobileNav,
  setupScrollHelpers,
  setupTyping,
  setupByte,
  setupFlipCards,
  setupQuiz,
  setupContactForm
].forEach(function (setup) {
  try {
    setup();
  } catch (error) {
    console.error(setup.name + " did not start:", error);
  }
});

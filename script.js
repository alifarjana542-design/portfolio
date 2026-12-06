const developerName = "Nihal";
const currentStage = 2;
let completedLessons = 0;
const isReadyForJS = true;

completedLessons = 1;

console.log(`Welcome back, ${developerName}!`);
console.log(
  `Stage ${currentStage} - Lesson ${completedLessons} loaded. Ready: ${isReadyForJS}`,
);

// Lesson 2: Conditonals & Decision Making
const usernameInput = "Nihal";
const passwordInput = "Devpass123";
const wantsTips = true;

if (usernameInput.trim() === "") {
  console.log("Validaton failed: Name cannot be empty.");
} else if (passwordInput.length < 8) {
  console.log(
    "Validation failed: Password must be at least 8 characters long.",
  );
} else {
  console.log(`Account check passed for ${usernameInput}.`);
}

if (usernameInput && wantsTips) {
  console.log(`${usernameInput} is opted in for weekly coding tips.`);
} else {
  console.log("Weekly coding tips not enabled.");
}

//Lesson 3: Functions & Reusable Logic
function validateSignup(name, password) {
  const cleanName = name.trim();

  if (cleanName === "") {
    return `Validation failed: Name cannot be empty.`;
  }

  if (password.length < 8) {
    return `Validation failed: Password must be at least 8 characters long.`;
  }

  return `Account check passed for ${cleanName}.`;
}
console.log(validateSignup("Nihal", "Devpass123"));
console.log(validateSignup("  ", "Devpass123"));
console.log(validateSignup("Nihal", "1234"));

// Lesson 4: Loops & Arrays
const portfolioProjects = [
  "Personal Log",
  "Styled Portfolio",
  "AI Task Tracker",
];

console.log(`Total projects: ${portfolioProjects.length}`);

for (let i = 0; i < portfolioProjects.length; i++) {
  console.log(`Project ${i + 1}: ${portfolioProjects[i]}`);
}

const testUsers = [
  { name: "Nihal", pass: "devpass123" },
  { name: "   ", pass: "devpass123" },
  { name: "Nihal", pass: "1234" },
];

for (const user of testUsers) {
  console.log(validateSignup(user.name, user.pass));
}

// Lesson 5: Objects & Structured Data
const detailedProjects = [
  {
    title: "Personal Log",
    stack: ["HTML", "CSS"],
    completed: true,
  },
  {
    title: "Styled Portfolio",
    stack: ["HTML", "CSS", "JavaScript"],
    completed: true,
  },
  {
    title: "AI Task Tracker",
    stack: ["HTML", "CSS", "JavaScript"],
    completed: false,
  },
];

for (const item of detailedProjects) {
  const statusLabel = item.completed ? "Done" : "In Progress";
  console.log(
    `${item.title} [${statusLabel}] - Stack: ${item.stack.join(", ")}`,
  );
}

// Lesson 6: Array Methods (filter, map, find)
const completedProjects = detailedProjects.filter(
  (project) => project.completed === true,
);

const projectTitles = detailedProjects.map(
  (project) => `${project.title} (${project.stack.length} techs)`,
);

const nextProjectToFinish = detailedProjects.find(
  (project) => !project.completed,
);

console.log("Completed projects:", completedProjects);
console.log("Project labels:", projectTitles);
console.log("First incomplete project:", nextProjectToFinish);

// Lesson 7: DOM Manipulaton & Events
const nextProjectText = document.querySelector("#next-project-text");
const checkProjectBtn = document.querySelector("#check-project-btn");

checkProjectBtn.addEventListener("click", () => {
  if (nextProjectToFinish) {
    nextProjectText.textContent = `Next up: ${nextProjectToFinish.title} (${nextProjectToFinish.stack.join(", ")})`;
  } else {
    nextProjectText.textContent = "All projects completed!";
  }
});

// Lesson 8: Forms, Validation & Dynamic Rendering (stage 2 Capstone)
const signupForm = document.querySelector("#signup form");
const signupFeedback = document.querySelector("#signup-feedback");

signupForm.addEventListener("submit", (event) => {
  event.preventDefault(); // Stops the page from reloading

  const nameInput = document.querySelector("#username").value.trim();
  const emailInput = document.querySelector("#email").value.trim();
  const passInput = document.querySelector("#password").value.trim();

  if (!nameInput || !emailInput || passInput.length < 6) {
    signupFeedback.textContent =
      "Please entre your name, email, and a password (6+ chars).";
    signupFeedback.style.color = "crimson";
    return;
  }

  signupFeedback.textContent = `Welcome, ${nameInput}! Account ready for ${emailInput}.`;
  signupFeedback.style.color = "green";
  signupForm.reset();
});

// Dynamic Project Filter Rendering
const projectListEl = document.querySelector("#dynamic-project-list");

function renderProjects(list) {
  projectListEl.innerHTML = "";
  for (const proj of list) {
    const li = document.createElement("li");
    const status = proj.completed ? "Done" : "In Progress";
    li.textContent = `${proj.title} - [${status}] (${proj.stack.join(", ")})`;
    projectListEl.appendChild(li);
  }
}

// Render all projects on initial load
renderProjects(detailedProjects);

document.querySelector("#filter-all-btn").addEventListener("click", () => {
  renderProjects(detailedProjects);
});

document.querySelector("#filter-done-btn").addEventListener("click", () => {
  renderProjects(detailedProjects.filter((p) => p.completed));
});

document.querySelector("#filter-progress-btn").addEventListener("click", () => {
  renderProjects(detailedProjects.filter((p) => !p.completed));
});

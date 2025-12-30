// ----- FIRST-TIME SYSTEM HINT -----

document.addEventListener("DOMContentLoaded", () => {

  // ----- FIRST-TIME SYSTEM HINT -----
  const systemHint = document.getElementById("system-hint");

  if (systemHint) {
    if (!localStorage.getItem("eps_visited")) {
      systemHint.innerText = "Select a module to begin exploration";
      localStorage.setItem("eps_visited", "true");
    } else {
      systemHint.innerText = "System ready";
    }
  }

});




// ----- SYSTEM CONTENT DEFINITIONS -----

const contentMap = {
  thinking: `
    <h1>Thinking Engine</h1>
    <p class="hint">How I approach problems, learning, and curiosity.</p>

    <div class="cards">
      <div class="card">
        <h3>Problem-Solving Loop</h3>
        <p>
          I first try to solve problems independently. If stuck, I reach out to peers
          with relevant knowledge, and only then search online. This helps me build
          intuition before relying on external solutions.
        </p>
      </div>

      <div class="card">
        <h3>Learning New Technology</h3>
        <p>
          I try to understand concepts from first principles before implementation.
          If confusion persists, I ask questions and verify understanding using trusted resources.
        </p>
      </div>

      <div class="card">
        <h3>Why AI / ML Fascinates Me</h3>
        <p>
          The idea that machines can learn from data and adapt fascinates me.
          I’m curious about how far learning systems can be pushed and what new capabilities
          can emerge.
        </p>
      </div>
    </div>
  `,

  work: `
    <h1>Engineering Work</h1>
    <p class="hint">Projects viewed through decisions, constraints, and learnings.</p>

    <div class="cards">
      <div class="card">
        <h3>Soil Analysis & Classification</h3>
        <p>
          Focused on interpreting experimental data under real-world constraints.
          Learned how theoretical models behave differently when exposed to imperfect data.
        </p>
      </div>

      <div class="card">
        <h3>Concrete Mix Design</h3>
        <p>
          Explored how varying parameters affect strength and durability,
          reinforcing the importance of controlled experimentation.
        </p>
      </div>

      <div class="card">
        <h3>Structural Load Estimation</h3>
        <p>
          Combined manual reasoning with AutoCAD verification,
          highlighting the value of cross-checking automated outputs.
        </p>
      </div>
    </div>
  `,

  trajectory: `
    <h1>Trajectory Map</h1>
    <p class="hint">Where I started, where I am, and where I’m heading.</p>

    <div class="cards">
      <div class="card">
        <h3>Past</h3>
        <p>
          Built strong fundamentals through civil engineering coursework and practical labs.
        </p>
      </div>

      <div class="card">
        <h3>Present</h3>
        <p>
          Actively learning machine learning, data science, and software engineering concepts.
        </p>
      </div>

      <div class="card">
        <h3>Next</h3>
        <p>
          Aiming to deepen understanding of ML systems, applied AI, and scalable software.
        </p>
      </div>
    </div>
  `,

  signal: `
    <h1>Signal Interest</h1>
    <p class="hint">
      If you’re building meaningful systems and value growth-oriented engineers,
      I’d be glad to connect.
    </p>

    <div class="cards">
      <div class="card">
        <p>Email: vanshkumar.fds@gmail.com</p>
        <p>GitHub & LinkedIn available on request</p>
      </div>
    </div>
  `
};






// ----- SYSTEM STATE LOGIC -----

const moduleButtons = document.querySelectorAll(".module");
const panelContent = document.querySelector(".panel-content");

const moduleKeyMap = {
  "Thinking Engine": "thinking",
  "Engineering Work": "work",
  "Trajectory Map": "trajectory",
  "Signal Interest": "signal"
};

moduleButtons.forEach(button => {
  button.addEventListener("click", () => {

    // Update active state
    moduleButtons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");

    // Load content
    const key = moduleKeyMap[button.innerText];
    

    moduleButtons.forEach(button => {
  button.addEventListener("click", () => {

    // Update active state
    moduleButtons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");

    const key = moduleKeyMap[button.innerText];

    // Animate content out
    panelContent.classList.add("hidden");

    setTimeout(() => {
      // Swap content
      panelContent.innerHTML = contentMap[key];

      // Animate content in
      panelContent.classList.remove("hidden");
    }, 250); // matches CSS transition time

  });
});


  });
});




// ----- KEYBOARD NAVIGATION -----

document.addEventListener("keydown", (e) => {
  const keyMap = {
    "1": moduleButtons[0],
    "2": moduleButtons[1],
    "3": moduleButtons[2],
    "4": moduleButtons[3],
  };

  if (keyMap[e.key]) {
    keyMap[e.key].click();
  }
});





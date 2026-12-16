"use strict";

const activities = [
  {
    id: "st-1",
    title: "Syllabus & Assignment Triage",
    mode: "study",
    duration: 10,
    intensity: "light",
    tip: "List due dates for the next 7 days and star the top two priorities."
  },
  {
    id: "st-2",
    title: "Flashcard Rapid Recall",
    mode: "study",
    duration: 15,
    intensity: "light",
    tip: "Say definitions aloud before flipping each card to strengthen memory."
  },
  {
    id: "st-3",
    title: "Lecture Notes Clean-Up",
    mode: "study",
    duration: 15,
    intensity: "light",
    tip: "Highlight unclear concepts with a question mark to ask during office hours."
  },
  {
    id: "st-4",
    title: "Active Textbook Skim & Summary",
    mode: "study",
    duration: 20,
    intensity: "moderate",
    tip: "Read headings and bold terms first, then write a 3-sentence chapter summary."
  },
  {
    id: "st-5",
    title: "Practice Problem Set",
    mode: "study",
    duration: 25,
    intensity: "moderate",
    tip: "Attempt problems without looking at notes before checking worked solutions."
  },
  {
    id: "st-6",
    title: "Outline Essay or Lab Report",
    mode: "study",
    duration: 20,
    intensity: "moderate",
    tip: "Draft thesis and section topic sentences before worrying about word count."
  },
  {
    id: "st-7",
    title: "Timed Exam Simulation",
    mode: "study",
    duration: 30,
    intensity: "high",
    tip: "Silence phone notifications and treat this block like real exam conditions."
  },
  {
    id: "st-8",
    title: "Deep Coding / Proof Debugging",
    mode: "study",
    duration: 25,
    intensity: "high",
    tip: "Isolate one failing test case or equation and trace it line by line."
  },
  {
    id: "st-9",
    title: "Feynman Concept Teach-Back",
    mode: "study",
    duration: 15,
    intensity: "high",
    tip: "Explain a complex topic on blank paper in plain language without jargon."
  },

  {
    id: "wk-1",
    title: "Desk Posture & Mobility Reset",
    mode: "workout",
    duration: 10,
    intensity: "light",
    tip: "Focus on thoracic twists, hip flexor stretches, and slow nasal breathing."
  },
  {
    id: "wk-2",
    title: "Brisk Campus Walk",
    mode: "workout",
    duration: 15,
    intensity: "light",
    tip: "Keep shoulders relaxed and maintain a pace where talking takes slight effort."
  },
  {
    id: "wk-3",
    title: "Evening Yoga & Hamstring Flow",
    mode: "workout",
    duration: 20,
    intensity: "light",
    tip: "Hold each stretch for 4 to 5 slow breaths without forcing range of motion."
  },
  {
    id: "wk-4",
    title: "Bodyweight Strength Circuit",
    mode: "workout",
    duration: 20,
    intensity: "moderate",
    tip: "Rotate 40s squats, push-ups, and reverse lunges with 20s rest between moves."
  },
  {
    id: "wk-5",
    title: "Core Stability & Plank Ladder",
    mode: "workout",
    duration: 15,
    intensity: "moderate",
    tip: "Brace your ribs down and keep hips level during side planks and dead bugs."
  },
  {
    id: "wk-6",
    title: "Steady-State Jog or Cycling",
    mode: "workout",
    duration: 25,
    intensity: "moderate",
    tip: "Stay in Zone 2 cardio—conversational pace that builds endurance without burnout."
  },
  {
    id: "wk-7",
    title: "Tabata HIIT Conditioning",
    mode: "workout",
    duration: 20,
    intensity: "high",
    tip: "Work at 85–90% effort for 20 seconds, then rest completely for 10 seconds."
  },
  {
    id: "wk-8",
    title: "Kettlebell / Dumbbell Power Sets",
    mode: "workout",
    duration: 25,
    intensity: "high",
    tip: "Prioritize crisp form and explosive hip drive; rest 60 seconds between sets."
  },
  {
    id: "wk-9",
    title: "Sprint Intervals & Burpee Finisher",
    mode: "workout",
    duration: 15,
    intensity: "high",
    tip: "Include a 3-minute dynamic warm-up before your first all-out sprint."
  }
];

const sessionForm = document.getElementById("session-form");
const modeRadios = document.querySelectorAll('input[name="mode"]');
const durationInput = document.getElementById("duration-input");
const presetButtons = document.querySelectorAll(".preset-btn");
const intensitySelect = document.getElementById("intensity-select");
const shuffleBtn = document.getElementById("shuffle-btn");
const validationMessage = document.getElementById("validation-message");
const summaryStatus = document.getElementById("summary-status");
const totalMinutesDisplay = document.getElementById("total-minutes-display");
const progressFill = document.getElementById("progress-fill");
const completionReadout = document.getElementById("completion-readout");
const sessionList = document.getElementById("session-list");

let currentSessionItems = [];

function getSelectedMode() {
  const checkedRadio = document.querySelector('input[name="mode"]:checked');
  return checkedRadio ? checkedRadio.value : "study";
}

function syncThemeWithMode(mode) {
  if (mode === "workout") {
    document.body.classList.add("theme-workout");
  } else {
    document.body.classList.remove("theme-workout");
  }
}

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function updateCompletionTracker() {
  const totalCards = currentSessionItems.length;
  const checkedBoxes = sessionList.querySelectorAll(".card-checkbox:checked").length;
  const percent = totalCards > 0 ? Math.round((checkedBoxes / totalCards) * 100) : 0;

  progressFill.style.width = `${percent}%`;
  completionReadout.textContent = `${checkedBoxes} of ${totalCards} blocks completed (${percent}%)`;
}

function buildAndRenderSession(shouldShuffle = false) {
  const selectedMode = getSelectedMode();
  const targetMinutes = Number(durationInput.value);
  const selectedIntensity = intensitySelect.value;

  syncThemeWithMode(selectedMode);

  if (!durationInput.value.trim() || Number.isNaN(targetMinutes) || targetMinutes < 5) {
    validationMessage.textContent = "Please enter a valid target duration of at least 5 minutes.";
    validationMessage.hidden = false;
    durationInput.focus();
    return;
  }

  validationMessage.hidden = true;

  let usedFallbackMix = false;
  let candidateItems = activities.filter(
    (item) => item.mode === selectedMode && item.intensity === selectedIntensity
  );

  if (candidateItems.length === 0) {
    candidateItems = activities.filter((item) => item.mode === selectedMode);
    usedFallbackMix = true;
  }

  if (shouldShuffle) {
    candidateItems = shuffleArray(candidateItems);
  }

  const sessionItems = [];
  let runningTotal = 0;

  for (let i = 0; i < candidateItems.length; i++) {
    const item = candidateItems[i];
    if (runningTotal + item.duration <= targetMinutes) {
      sessionItems.push(item);
      runningTotal += item.duration;
    } else if (sessionItems.length === 0) {
      const shortestItem = [...candidateItems].sort((a, b) => a.duration - b.duration)[0];
      sessionItems.push(shortestItem);
      runningTotal += shortestItem.duration;
      break;
    }
  }

  if (runningTotal < targetMinutes) {
    const additionalPool = shuffleArray(
      activities.filter(
        (item) =>
          item.mode === selectedMode &&
          !sessionItems.some((existing) => existing.id === item.id)
      )
    );

    for (let i = 0; i < additionalPool.length; i++) {
      const extraItem = additionalPool[i];
      if (runningTotal + extraItem.duration <= targetMinutes) {
        sessionItems.push(extraItem);
        runningTotal += extraItem.duration;
        usedFallbackMix = true;
      }
    }
  }

  currentSessionItems = sessionItems;

  const totalMinutes = sessionItems.reduce((sum, item) => sum + item.duration, 0);

  renderSessionCards(sessionItems);
  updateSummaryBanner(totalMinutes, targetMinutes, selectedMode, selectedIntensity, usedFallbackMix);
  updateCompletionTracker();
}

function renderSessionCards(items) {
  sessionList.innerHTML = "";

  items.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "session-card";

    const checkboxId = `block-check-${item.id}-${index}`;

    card.innerHTML = `
      <div class="card-top">
        <label class="card-checkbox-label" for="${checkboxId}">
          <input type="checkbox" id="${checkboxId}" class="card-checkbox">
          <h3 class="card-title">${item.title}</h3>
        </label>
        <div class="card-meta">
          <span class="duration-badge">${item.duration} min</span>
          <span class="intensity-tag">${item.intensity}</span>
        </div>
      </div>
      <p class="card-tip"><strong>Tip:</strong> ${item.tip}</p>
    `;

    const checkbox = card.querySelector(".card-checkbox");
    checkbox.addEventListener("change", () => {
      card.classList.toggle("completed", checkbox.checked);
      updateCompletionTracker();
    });

    sessionList.appendChild(card);
  });
}

function updateSummaryBanner(totalMinutes, targetMinutes, mode, intensity, usedFallbackMix) {
  const modeLabel = mode === "study" ? "Study" : "Workout";
  totalMinutesDisplay.textContent = `${totalMinutes} / ${targetMinutes} min`;

  let statusText = "";

  if (totalMinutes > targetMinutes) {
    statusText = `Your ${targetMinutes}-minute window is tight, so we scheduled our shortest ${modeLabel.toLowerCase()} starter block (${totalMinutes} min).`;
  } else if (totalMinutes === targetMinutes) {
    statusText = `Exact fit! Built a ${totalMinutes}-minute ${intensity}-intensity ${modeLabel} session.`;
  } else {
    const buffer = targetMinutes - totalMinutes;
    statusText = `Built a ${totalMinutes}-minute ${modeLabel} plan with a ${buffer}-minute buffer inside your ${targetMinutes}-minute window.`;
  }

  if (usedFallbackMix) {
    statusText += " Included complementary intensity blocks to fill your time.";
  }

  summaryStatus.textContent = statusText;
}

sessionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  buildAndRenderSession(false);
});

shuffleBtn.addEventListener("click", () => {
  buildAndRenderSession(true);
});

modeRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    buildAndRenderSession(false);
  });
});

presetButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    presetButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    durationInput.value = btn.dataset.minutes;
    buildAndRenderSession(false);
  });
});

durationInput.addEventListener("input", () => {
  const currentVal = durationInput.value;
  presetButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.minutes === currentVal);
  });
});

buildAndRenderSession(false);
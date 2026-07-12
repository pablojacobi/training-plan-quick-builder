(function () {
  "use strict";

  var EXERCISES = {
    "full-gym": {
      squat: { name: "Barbell back squat", pattern: "squat" },
      deadlift: { name: "Barbell deadlift", pattern: "hinge" },
      bench: { name: "Barbell bench press", pattern: "push" },
      row: { name: "Barbell bent-over row", pattern: "pull" },
      ohp: { name: "Barbell overhead press", pattern: "push" },
      latPulldown: { name: "Lat pulldown", pattern: "pull" },
      legPress: { name: "Leg press", pattern: "squat" },
      legCurl: { name: "Lying leg curl", pattern: "hinge" },
      lunge: { name: "Barbell walking lunge", pattern: "squat" },
      cableFly: { name: "Cable chest fly", pattern: "push" },
      facePull: { name: "Cable face pull", pattern: "pull" },
      calfRaise: { name: "Standing calf raise machine", pattern: "core" },
      plank: { name: "Weighted plank", pattern: "core" },
      finisher: { name: "Assault bike sprint intervals", pattern: "finisher" }
    },
    dumbbells: {
      squat: { name: "Dumbbell goblet squat", pattern: "squat" },
      deadlift: { name: "Dumbbell Romanian deadlift", pattern: "hinge" },
      bench: { name: "Dumbbell bench press", pattern: "push" },
      row: { name: "Dumbbell one-arm row", pattern: "pull" },
      ohp: { name: "Dumbbell shoulder press", pattern: "push" },
      latPulldown: { name: "Dumbbell pullover", pattern: "pull" },
      legPress: { name: "Dumbbell step-up", pattern: "squat" },
      legCurl: { name: "Dumbbell stiff-leg deadlift", pattern: "hinge" },
      lunge: { name: "Dumbbell reverse lunge", pattern: "squat" },
      cableFly: { name: "Dumbbell floor fly", pattern: "push" },
      facePull: { name: "Dumbbell rear-delt fly", pattern: "pull" },
      calfRaise: { name: "Dumbbell standing calf raise", pattern: "core" },
      plank: { name: "Dumbbell weighted plank", pattern: "core" },
      finisher: { name: "Dumbbell burpee-to-press intervals", pattern: "finisher" }
    },
    bodyweight: {
      squat: { name: "Bodyweight squat", pattern: "squat" },
      deadlift: { name: "Single-leg glute bridge", pattern: "hinge" },
      bench: { name: "Push-up", pattern: "push" },
      row: { name: "Inverted row (table/bar)", pattern: "pull" },
      ohp: { name: "Pike push-up", pattern: "push" },
      latPulldown: { name: "Doorway band pull-down (or towel row)", pattern: "pull" },
      legPress: { name: "Jump squat", pattern: "squat" },
      legCurl: { name: "Nordic curl negative (or sliders)", pattern: "hinge" },
      lunge: { name: "Bodyweight reverse lunge", pattern: "squat" },
      cableFly: { name: "Wide push-up", pattern: "push" },
      facePull: { name: "Band pull-apart", pattern: "pull" },
      calfRaise: { name: "Single-leg calf raise", pattern: "core" },
      plank: { name: "Plank", pattern: "core" },
      finisher: { name: "Bodyweight burpee intervals", pattern: "finisher" }
    }
  };

  var GOAL_LABELS = {
    strength: "Strength",
    "muscle-gain": "Muscle gain",
    "fat-loss": "Fat loss",
    "general-fitness": "General fitness"
  };

  var EXPERIENCE_LABELS = {
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced"
  };

  var EQUIPMENT_LABELS = {
    "full-gym": "Full gym",
    dumbbells: "Dumbbells",
    bodyweight: "Bodyweight"
  };

  var DAY_TEMPLATES = {
    2: [
      { title: "Day 1", focus: "Full body", slots: ["squat", "bench", "row", "deadlift", "plank"] },
      { title: "Day 2", focus: "Full body", slots: ["deadlift", "ohp", "latPulldown", "lunge", "calfRaise"] }
    ],
    3: [
      { title: "Day 1", focus: "Full body", slots: ["squat", "bench", "row", "plank"] },
      { title: "Day 2", focus: "Upper body", slots: ["bench", "row", "ohp", "latPulldown", "facePull"] },
      { title: "Day 3", focus: "Lower body", slots: ["squat", "deadlift", "lunge", "legCurl", "calfRaise"] }
    ],
    4: [
      { title: "Day 1", focus: "Upper body", slots: ["bench", "row", "ohp", "latPulldown", "facePull"] },
      { title: "Day 2", focus: "Lower body", slots: ["squat", "deadlift", "lunge", "legCurl", "calfRaise"] },
      { title: "Day 3", focus: "Upper body", slots: ["ohp", "latPulldown", "cableFly", "facePull", "plank"] },
      { title: "Day 4", focus: "Lower body", slots: ["deadlift", "legPress", "lunge", "legCurl", "calfRaise"] }
    ],
    5: [
      { title: "Day 1", focus: "Upper body", slots: ["bench", "row", "ohp", "latPulldown", "facePull"] },
      { title: "Day 2", focus: "Lower body", slots: ["squat", "deadlift", "lunge", "legCurl", "calfRaise"] },
      { title: "Day 3", focus: "Push (chest, shoulders, triceps)", slots: ["bench", "ohp", "cableFly", "plank"] },
      { title: "Day 4", focus: "Pull (back, biceps)", slots: ["row", "latPulldown", "facePull", "deadlift"] },
      { title: "Day 5", focus: "Full body", slots: ["squat", "bench", "row", "lunge", "plank"] }
    ]
  };

  function getSetsReps(goal, experience) {
    var base = {
      strength: { sets: 4, reps: "3-5" },
      "muscle-gain": { sets: 4, reps: "8-12" },
      "fat-loss": { sets: 3, reps: "10-15" },
      "general-fitness": { sets: 3, reps: "8-12" }
    }[goal];

    var sets = base.sets;
    if (experience === "beginner") sets = Math.max(2, sets - 1);
    if (experience === "advanced") sets = sets + 1;

    return { sets: sets, reps: base.reps };
  }

  function getRest(goal) {
    return {
      strength: "2-3 minutes between sets",
      "muscle-gain": "60-90 seconds between sets",
      "fat-loss": "30-45 seconds between sets",
      "general-fitness": "60-75 seconds between sets"
    }[goal];
  }

  function getProgression(goal, experience) {
    var byGoal = {
      strength: "Add a small amount of weight once you complete all reps with solid form on every set.",
      "muscle-gain": "Add 1-2 reps each session; once you hit the top of the rep range, increase the weight slightly.",
      "fat-loss": "Keep rest periods short and aim to complete the circuit faster or with less rest over time.",
      "general-fitness": "Focus on consistent form; increase reps or weight slightly once the session feels easy."
    };
    var byExperience = {
      beginner: " Prioritize learning correct movement patterns before adding load.",
      intermediate: " Track your numbers and aim for gradual, steady increases week to week.",
      advanced: " Consider periodizing intensity across the week to manage fatigue."
    };
    return byGoal[goal] + byExperience[experience];
  }

  function trimSlotsForDuration(slots, duration) {
    if (duration === "30") return slots.slice(0, 4);
    if (duration === "45") return slots.slice(0, 5);
    return slots.slice(0, 5);
  }

  function buildDay(template, formValues, exerciseSet) {
    var slots = trimSlotsForDuration(template.slots, formValues.duration);
    var setsReps = getSetsReps(formValues.goal, formValues.experience);
    var rest = getRest(formValues.goal);
    var progression = getProgression(formValues.goal, formValues.experience);

    var exercises = slots.map(function (slotKey) {
      var exercise = exerciseSet[slotKey];
      return {
        name: exercise.name,
        sets: setsReps.sets,
        reps: setsReps.reps
      };
    });

    var addFinisher = formValues.goal === "fat-loss" && formValues.duration !== "30";
    if (addFinisher) {
      exercises.push({
        name: exerciseSet.finisher.name,
        sets: 1,
        reps: "8-10 minutes, alternating 20s work / 40s rest"
      });
    }

    return {
      title: template.title,
      focus: template.focus,
      exercises: exercises,
      rest: rest,
      progression: progression
    };
  }

  function buildPlan(formValues) {
    var template = DAY_TEMPLATES[formValues.days];
    var exerciseSet = EXERCISES[formValues.equipment];
    return template.map(function (dayTemplate) {
      return buildDay(dayTemplate, formValues, exerciseSet);
    });
  }

  function renderPlan(formValues, plan) {
    var output = document.getElementById("plan-output");
    output.innerHTML = "";

    var summary = document.createElement("div");
    summary.className = "plan-summary";
    summary.innerHTML =
      "<div>" +
      "<h2>Your weekly plan</h2>" +
      "<p class=\"meta\">" +
      GOAL_LABELS[formValues.goal] +
      " &middot; " +
      EXPERIENCE_LABELS[formValues.experience] +
      " &middot; " +
      formValues.days +
      " days/week &middot; " +
      EQUIPMENT_LABELS[formValues.equipment] +
      " &middot; " +
      formValues.duration +
      " min sessions" +
      "</p>" +
      "</div>";
    output.appendChild(summary);

    var copyRow = document.createElement("div");
    copyRow.className = "copy-row";
    var copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn btn-secondary";
    copyBtn.textContent = "Copy plan";
    copyRow.appendChild(copyBtn);
    var copyFeedback = document.createElement("span");
    copyFeedback.className = "copy-feedback";
    copyFeedback.setAttribute("role", "status");
    copyRow.appendChild(copyFeedback);
    output.appendChild(copyRow);

    var dayGrid = document.createElement("div");
    dayGrid.className = "day-grid";

    plan.forEach(function (day) {
      var card = document.createElement("article");
      card.className = "card day-card";

      var heading = document.createElement("h3");
      heading.textContent = day.title;
      card.appendChild(heading);

      var focus = document.createElement("p");
      focus.className = "day-focus";
      focus.textContent = day.focus;
      card.appendChild(focus);

      var list = document.createElement("ul");
      list.className = "exercise-list";
      day.exercises.forEach(function (exercise) {
        var li = document.createElement("li");
        var nameEl = document.createElement("span");
        nameEl.className = "exercise-name";
        nameEl.textContent = exercise.name;
        var detailEl = document.createElement("span");
        detailEl.className = "exercise-detail";
        detailEl.textContent = exercise.sets + " sets x " + exercise.reps + " reps";
        li.appendChild(nameEl);
        li.appendChild(detailEl);
        list.appendChild(li);
      });
      card.appendChild(list);

      var rest = document.createElement("p");
      rest.className = "rest-line";
      rest.textContent = "Rest: " + day.rest;
      card.appendChild(rest);

      var progression = document.createElement("p");
      progression.className = "progression";
      progression.innerHTML = "<strong>Progression:</strong> " + day.progression;
      card.appendChild(progression);

      dayGrid.appendChild(card);
    });

    output.appendChild(dayGrid);

    copyBtn.addEventListener("click", function () {
      var text = planToText(formValues, plan);
      copyTextToClipboard(text).then(function () {
        copyFeedback.textContent = "Copied!";
        setTimeout(function () {
          copyFeedback.textContent = "";
        }, 2000);
      }).catch(function () {
        copyFeedback.textContent = "Copy failed — please copy manually.";
      });
    });

    output.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function planToText(formValues, plan) {
    var lines = [];
    lines.push("Training Plan Quick Builder");
    lines.push(
      GOAL_LABELS[formValues.goal] +
        " | " +
        EXPERIENCE_LABELS[formValues.experience] +
        " | " +
        formValues.days +
        " days/week | " +
        EQUIPMENT_LABELS[formValues.equipment] +
        " | " +
        formValues.duration +
        " min sessions"
    );
    lines.push("");

    plan.forEach(function (day) {
      lines.push(day.title + " - " + day.focus);
      day.exercises.forEach(function (exercise) {
        lines.push("  - " + exercise.name + ": " + exercise.sets + " sets x " + exercise.reps + " reps");
      });
      lines.push("  Rest: " + day.rest);
      lines.push("  Progression: " + day.progression);
      lines.push("");
    });

    lines.push("Disclaimer: General fitness guidance only, not medical advice.");
    return lines.join("\n");
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        var successful = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (successful) resolve(); else reject(new Error("copy command failed"));
      } catch (err) {
        reject(err);
      }
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    var form = event.target;
    var formValues = {
      goal: form.goal.value,
      experience: form.experience.value,
      days: form.days.value,
      equipment: form.equipment.value,
      duration: form.duration.value
    };
    var plan = buildPlan(formValues);
    renderPlan(formValues, plan);
  }

  document.getElementById("plan-form").addEventListener("submit", handleSubmit);
})();

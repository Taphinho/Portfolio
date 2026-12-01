const lab = document.querySelector(".console");

if (lab) {
  const cases = {
    routine: {
      action: "tâche de maintenance",
      expected: "observe",
      explanation: "Ce scénario de contrôle ne contient pas d’ouverture de shell. Le journal reste disponible pour l’analyse."
    },
    privileged: {
      action: "ouverture d’un shell",
      expected: "alert",
      explanation: "L’ouverture d’un shell avec root comme compte cible correspond à la règle. Le contexte reste à vérifier avant de conclure à un incident."
    }
  };

  const action = lab.querySelector("#event-action");
  const controls = lab.querySelector("#lab-controls");
  const result = lab.querySelector("#lab-verdict");
  const eventOptions = lab.querySelector(".case-picker");
  const selectedCase = () => cases[lab.querySelector("[name=event]:checked").value];

  eventOptions.addEventListener("change", () => {
    action.textContent = selectedCase().action;
    result.textContent = "Choisis le sort de cet événement.";
    delete result.dataset.verdict;
  });

  controls.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-verdict]");
    if (!button) return;

    const currentCase = selectedCase();
    const matches = button.dataset.verdict === currentCase.expected;
    const expected = currentCase.expected === "alert" ? "Alerte attendue." : "Collecte seule attendue.";
    const prefix = matches ? "Correct. " : "À revoir. ";

    result.textContent = prefix + expected + " " + currentCase.explanation;
    result.dataset.verdict = matches ? "correct" : "review";
  });

  eventOptions.classList.add("interactive");
  controls.classList.add("interactive");
  result.classList.add("interactive");
}

const printButton = document.querySelector("#print-cv");

if (printButton) {
  printButton.addEventListener("click", () => window.print());
  printButton.hidden = false;
}

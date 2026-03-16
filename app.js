const defaults = {
  topic: "The future of clean energy startups",
  guest: "Maya Brooks",
  audience: "Founders, operators, and investors",
  goal: "Extract lessons for scaling a mission-driven company",
  tone: "Insightful + Strategic",
  length: 60,
};

const el = (id) => document.getElementById(id);

const researchList = el("research");
const directorList = el("director");
const producerList = el("producer");
const executiveList = el("executive");
const questionsList = el("questions");
const anglesList = el("angles");
const results = el("results");

const makeItems = (node, items) => {
  node.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    node.appendChild(li);
  });
};

const splitTopic = (topic) =>
  topic
    .split(/\s+/)
    .map((word) => word.replace(/[^a-zA-Z0-9-]/g, ""))
    .filter((word) => word.length > 4)
    .slice(0, 4);

function generateBrief(input) {
  const keywords = splitTopic(input.topic);
  const [k1 = "market", k2 = "strategy", k3 = "execution", k4 = "future"] = keywords;

  return {
    research: [
      `Top-line landscape: define the current state of ${input.topic} and the 3 biggest shifts in the last 18 months.`,
      `Guest intelligence: map ${input.guest}'s career timeline, strongest public takes, and potential blind spots.`,
      `Audience relevance: connect each major trend to ${input.audience}.`,
      `Proof points: gather stats, stories, and examples around ${k1}, ${k2}, and ${k3}.`,
      `Debate prep: list contrarian viewpoints and where the guest may disagree.`
    ],
    director: [
      `Opening beat: establish why ${input.topic} matters right now in under 90 seconds.`,
      `Act I (context): move from macro framing to ${input.guest}'s lived experience.`,
      `Act II (friction): explore the toughest trade-offs around ${k2} and ${k3}.`,
      `Act III (resolution): extract practical frameworks listeners can apply immediately.`,
      `Closing beat: end on a forward-looking prediction tied to ${k4}.`
    ],
    producer: [
      `0-5 min: warm open, guest intro, and episode promise in a ${input.tone} style.`,
      `5-20 min: foundational context and myths to clear before tactical discussion.`,
      `20-40 min: deep dive on execution stories, failed experiments, and learned pivots.`,
      `40-${input.length - 10} min: audience-centric tactics and playbooks.`,
      `${input.length - 10}-${input.length} min: rapid-fire questions and final advice.`
    ],
    executive: [
      `Core thesis: this episode should deliver clarity + confidence around ${input.goal.toLowerCase()}.`,
      `Headline angle: "What experts get wrong about ${input.topic}."`,
      `Clippable moments: identify 4 quote-worthy insights for social distribution.`,
      `Monetization fit: align talking points to sponsor categories relevant to ${input.audience}.`,
      `Success metric: listeners should leave with at least 3 specific actions they can execute this week.`
    ],
    questions: [
      `What is one assumption about ${input.topic} that smart people consistently get wrong?`,
      `Can you walk us through a moment where your strategy around ${k1} had to change fast?`,
      `Where do you see the biggest mismatch between hype and reality in ${k2}?`,
      `What was your most expensive mistake, and what did it teach you about ${k3}?`,
      `If our listeners have 30 days to improve, what would your step-by-step game plan be?`,
      `Which metrics do you trust most when signals around ${k4} are noisy?`,
      `How would you challenge a founder who says this space is already too crowded?`,
      `What does winning look like over the next 3 years, and what should people ignore?`
    ],
    angles: [
      `${input.topic}: what changed in the past year and what still hasn't changed at all.`,
      `The operator's lens: the hidden systems behind sustained execution quality.`,
      `Talent and leadership: building teams that can handle uncertainty without burning out.`,
      `Capital efficiency vs. growth speed: choosing the right trade-off for the current cycle.`,
      `The near future: scenarios most people underestimate and how to prepare now.`
    ]
  };
}

function readInput() {
  return {
    topic: el("topic").value.trim() || defaults.topic,
    guest: el("guest").value.trim() || defaults.guest,
    audience: el("audience").value.trim() || defaults.audience,
    goal: el("goal").value.trim() || defaults.goal,
    tone: el("tone").value,
    length: Number(el("length").value) || defaults.length,
  };
}

el("generate").addEventListener("click", () => {
  const data = generateBrief(readInput());
  makeItems(researchList, data.research);
  makeItems(directorList, data.director);
  makeItems(producerList, data.producer);
  makeItems(executiveList, data.executive);
  makeItems(questionsList, data.questions);
  makeItems(anglesList, data.angles);
  results.classList.remove("hidden");
  results.scrollIntoView({ behavior: "smooth", block: "start" });
});

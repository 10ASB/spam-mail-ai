// Browser-side multinomial Naive Bayes with Laplace smoothing.
const examples = {
spam: ["Win money now claim your free prize","Claim your cash reward today","Click here for a free gift","Congratulations you won a lottery prize","Limited time offer buy now","Get rich fast with this exclusive offer","Free vacation claim your reward","You won cash click to claim"],
ham: ["Meeting at five today","Please review the attached document","Project meeting tomorrow morning","Can you send the assignment today","Please review the project report","Dinner plans for tomorrow","The class schedule has changed","Please send the meeting notes"]
};
const tokenize = text => text.toLowerCase().match(/[a-z0-9]+/g) || [];
const vocabulary = new Set();
const models = {};
for (const [label, messages] of Object.entries(examples)) {
  const counts = new Map();
  let total = 0;
  for (const message of messages) for (const token of tokenize(message)) {
    vocabulary.add(token);
    counts.set(token, (counts.get(token) || 0) + 1);
    total++;
  }
  models[label] = {counts, total};
}
function predict(text) {
  const tokens = tokenize(text).filter(token => vocabulary.has(token));
  if (!tokens.length) return "Inconclusive — no recognized words";
  const score = label => tokens.reduce((sum, token) => sum + Math.log(((models[label].counts.get(token) || 0) + 1) / (models[label].total + vocabulary.size)), Math.log(0.5));
  const difference = score("spam") - score("ham");
  if (Math.abs(difference) < 0.1) return "Inconclusive";
  return difference > 0 ? "Likely spam" : "Likely legitimate";
}
const email = document.getElementById("email");
const result = document.getElementById("result");

email.addEventListener("input", () => {
  result.textContent = "";
});

document.getElementById("form").addEventListener("submit", event => {
  event.preventDefault();
  result.textContent = email.value.trim() ? predict(email.value) : "Enter an email to analyze";
});

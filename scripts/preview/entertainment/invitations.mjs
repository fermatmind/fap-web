import { randomUUID } from "node:crypto";
// Loopback transport only. Never forward to a live API or send the creator's key to players.
const sessions = new Map();
export function challenge(id, lang) {
  const c = sessions.get(id);
  return c && c.lang === lang && c.expires > Date.now() ? c : null;
}
export async function invite(r, send, lang, bank, tools) {
  let body = "";
  for await (const chunk of r) {
    body += chunk;
    if (body.length > 4096) return send("Too large", "text/plain", 413);
  }
  const { id, size, answers } = JSON.parse(body);
  for (const [key, c] of sessions)
    if (c.expires < Date.now()) sessions.delete(key);
  const reply = (x) => send(JSON.stringify(x), "application/json");
  if (!id && tools.LENGTHS.includes(size)) {
    if (sessions.size >= 100) return send("Full", "text/plain", 429);
    const owner = randomUUID();
    const questions = tools.selectQuestions(bank, size);
    sessions.set(owner, { questions, lang, expires: Date.now() + 3600000 });
    return reply({ owner, questions });
  }
  const c = challenge(id, lang);
  if (
    !c ||
    !Array.isArray(answers) ||
    answers.length !== c.questions.length ||
    !answers.every((a) => a === "0" || a === "1")
  )
    return send("Invalid", "text/plain", 400);
  if (!c.answers) {
    const key = randomUUID();
    sessions.delete(id);
    sessions.set(key, { ...c, answers });
    return reply({ invite: key });
  }
  const correct = answers.filter((v, i) => v === c.answers[i]).length;
  return reply({
    correct,
    percent: Math.round((100 * correct) / answers.length),
  });
}

const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

app.use(express.json({ limit: "20kb" }));
app.use(express.static(ROOT));

function readKnowledge() {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, "knowledge.json"), "utf8")); }
  catch (err) { return []; }
}
function makeReply(message) {
  const text = String(message || "").toLowerCase().trim();
  if (!text) return "Please type a message.";
  const greetings = ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"];
  if (greetings.some(word => text === word || text.startsWith(word + " "))) {
    return "Hello! 👋 Great to see you. What would you like to talk about?";
  }
  if (text.includes("your name")) return "I'm Nova, your local website bot.";
  if (text.includes("wallpaper")) return "Choose one of the six animated wallpapers in the Live Wallpapers panel. 🌌";
  if (text.includes("help")) return "I answer using knowledge.json. Add keywords and answers to teach me new things.";
  if (text.includes("thank")) return "You're welcome! 😊";
  if (text.includes("bye")) return "See you later! Come back anytime. 👋";
  for (const item of readKnowledge()) {
    const keywords = (item.keywords || []).map(k => String(k).toLowerCase());
    if (keywords.some(k => text.includes(k))) return item.answer;
  }
  return "I don't know that one yet. Add the question's keywords and an answer to knowledge.json to teach me.";
}
app.post("/api/chat", (req, res) => {
  const message = req.body && req.body.message;
  if (typeof message !== "string" || message.length > 500) {
    return res.status(400).json({ error: "Message must be text up to 500 characters." });
  }
  res.json({ reply: makeReply(message) });
});
app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.listen(PORT, "0.0.0.0", () => console.log(`Nova Bot running at http://localhost:${PORT}`));

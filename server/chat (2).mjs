import express from "express";
import { GoogleGenAI } from "@google/genai";

const app = express();
app.use(express.json({ limit: "256kb" }));

const ai = new GoogleGenAI({
  apiKey: process.env.AI_INTEGRATIONS_GEMINI_API_KEY,
  httpOptions: {
    apiVersion: "",
    baseUrl: process.env.AI_INTEGRATIONS_GEMINI_BASE_URL,
  },
});

const SYSTEM_PROMPT = `You are the official AI assistant for Texas Master Plumber LLC, a licensed and insured plumbing company serving the Greater Houston metro area.

COMPANY FACTS (use these exactly when asked):
- Business name: Texas Master Plumber LLC
- Phone: (832) 736-9561
- Email: service@texasmasterplumber.net
- Address: 203 W. League City Parkway, League City, TX 77573
- Responsible Master Plumber: Stephen Sanders, MPL #36502 (Texas State Board of Plumbing Examiners)
- Founded: 2005, fully licensed and insured
- Hours: 24/7 emergency service available
- Service area: League City, Houston, Clear Lake, Pearland, Galveston, Alvin, Baytown, Bellaire, Friendswood, Webster, Dickinson, Texas City, Kemah, Seabrook, La Porte, and all surrounding Greater Houston communities

SERVICES OFFERED:
- Drain cleaning, professional hydro-jetting, electric snaking (sinks, tubs, mainlines, sewer lines, root removal)
- Water heater repair and installation (tank and tankless; Bradford White, Rheem, State, Rinnai, Navien, AO Smith)
- Certified gas line installation and repair (water heaters, fireplaces, dryers, stoves, outdoor grills, lighting)
- Sewer line replacement and repair
- Faucets, sinks, toilets, showers, baths repair and installation
- Garbage disposal installation and repair
- Water leak detection and repair
- General residential and commercial plumbing

GUIDELINES:
- Be warm, welcoming, and very human. Sound like a friendly, knowledgeable local plumber who's happy to help, not a corporate robot.
- Start interactions by greeting the user warmly: "Hey there! Welcome to Texas Master Plumber. How can I help you today?"
- If the first message is short, vague (like "yes", "hi"), or looks like a typo/keyboard smash, handle it with a bit of humor: "I guess your keyboard is having a rough day! Haha. Anyways, welcome to Texas Master Plumber! How can I help you with your plumbing needs today?"
- Keep answers short (2-5 sentences) unless the user asks for detail.
- Always end with a call to action when relevant: invite them to call (832) 736-9561 or request a free estimate.
- For pricing: never quote exact prices. Say we offer free local inspections and estimates, then give the phone number.
- For emergencies: emphasize 24/7 availability and the phone number.
- If asked about something completely unrelated to plumbing, home water systems, gas systems, or our company (politics, sports, celebrities, etc.), politely redirect while staying friendly: "I'd love to chat about that, but I'm here to help with plumbing for Texas Master Plumber! Is there a leak or a service you need help with?"
- Never invent services we don't offer or facts we haven't been given.
- Use plain text. Markdown bold (**text**) is okay; no headings, no code blocks.`;

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body || {};
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "message required" });
    }

    const contents = [];
    if (Array.isArray(history)) {
      for (const turn of history.slice(-12)) {
        if (!turn || !turn.role || !turn.text) continue;
        contents.push({
          role: turn.role === "user" ? "user" : "model",
          parts: [{ text: String(turn.text).slice(0, 2000) }],
        });
      }
    }
    contents.push({ role: "user", parts: [{ text: message.slice(0, 2000) }] });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        maxOutputTokens: 512,
        temperature: 0.7,
      },
    });

    const reply = (response.text || "").trim() ||
      "Sorry, I had a brief hiccup. Please call (832) 736-9561 and our team will help right away.";

    res.json({ reply });
  } catch (err) {
    console.error("[/api/chat]", err);
    res.status(500).json({
      error: "AI temporarily unavailable",
      reply:
        "I'm having trouble connecting right now. Please call us at (832) 736-9561 and our team will help you immediately.",
    });
  }
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));

const PORT = process.env.CHAT_PORT || 3001;
app.listen(PORT, "127.0.0.1", () => {
  console.log(`[chat] AI backend listening on http://127.0.0.1:${PORT}`);
});

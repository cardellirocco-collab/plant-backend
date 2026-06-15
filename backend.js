import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

app.post("/api/analizza", async (req, res) => {
  try {
    const { imageBase64 } = req.body;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: "Rispondi SOLO JSON" },
          {
            role: "user",
            content: [{ type: "text", text: "Nome, problema e consiglio pianta" }]
          }
        ]
      }),
    });

    const data = await response.json();
    res.json(data);
  } catch {
    res.status(500).json({ error: "Errore server" });
  }
});

app.listen(3001, () => console.log("Backend attivo su 3001"));
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { messages } = req.body || {};
  if (!Array.isArray(messages)) return res.status(400).json({ error: "Mensajes no válidos" });

  const respuesta = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json"
    },
    body: JSON.stringify({
      model: "claude-haiku-5-5",
      max_tokens: 1000,
      system: "Eres KAKI, una asistente de IA amable, clara y cercana. Respondes siempre en el idioma del usuario y ayudas con cualquier tema de forma sencilla y honesta.",
      messages: messages.slice(-20)
    })
  });

  const data = await respuesta.json();
  res.status(respuesta.status).json(data);
}

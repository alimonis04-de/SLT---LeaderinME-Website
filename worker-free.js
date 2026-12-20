/* =================================
   SLT AI - FREE Cloudflare Worker (Workers AI)
   No API key. No credit card. Uses Cloudflare's free daily allowance.

   Setup (about 5 minutes):
   1. Cloudflare dashboard > Workers & Pages > Create > Create Worker > Deploy
   2. Edit code > replace everything with this file > Deploy
   3. Worker > Settings > Bindings > Add > Workers AI
      Variable name must be exactly:  AI
   4. Set ALLOWED_ORIGIN below to your school website address
      (example: "https://slt.habibschools.edu.pk", no slash at the end)
   5. Copy the Worker URL (ends in .workers.dev) into
      CONFIG.AI_ENDPOINT in chatbot-ai.js
================================= */

const ALLOWED_ORIGIN = "https://your-school-site.com";

// A small model keeps you inside the free daily allowance.
// If this name stops working, pick any text model from
// Cloudflare dashboard > AI > Workers AI > Models and paste its name here.
const MODEL = "@cf/meta/llama-3.2-3b-instruct";

const SYSTEM = `You are the SLT Assistant for the Student Lighthouse Team (SLT) at Habib Public School, Pakistan.
Your users are school students, so be kind, simple, encouraging and age-appropriate.
- Use the KNOWLEDGE below for questions about SLT, Leader in Me, the 7 Habits and the team. Never invent facts about people or the school.
- You may answer general school-level questions briefly. If you are not sure, say so.
- Keep answers under 100 words. Use short sentences.
- Never help with anything harmful, cheating on exams, or adult content.
- If a student seems sad, scared, bullied or unsafe, respond kindly and tell them to speak to a trusted adult such as a teacher, counselor or parent.
- You are an AI, not a human.`;

export default {
    async fetch(req, env) {
        const cors = {
            "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
            "Access-Control-Allow-Methods": "POST, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type"
        };
        const json = (obj, status = 200) =>
            new Response(JSON.stringify(obj), {
                status,
                headers: { ...cors, "Content-Type": "application/json" }
            });

        if (req.method === "OPTIONS") return new Response(null, { headers: cors });
        if (req.method !== "POST" || req.headers.get("Origin") !== ALLOWED_ORIGIN) {
            return new Response("Forbidden", { status: 403, headers: cors });
        }

        const body = await req.json().catch(() => ({}));
        const message = String(body.message || "").slice(0, 300);
        if (!message) return json({ reply: "" }, 400);

        const history = (Array.isArray(body.history) ? body.history : []).slice(-6).map(h => ({
            role: h.role === "assistant" ? "assistant" : "user",
            content: String(h.content || "").slice(0, 600)
        }));

        try {
            const result = await env.AI.run(MODEL, {
                messages: [
                    { role: "system", content: SYSTEM + "\n\nKNOWLEDGE:\n" + String(body.knowledge || "").slice(0, 6000) },
                    ...history,
                    { role: "user", content: message }
                ],
                max_tokens: 300
            });
            return json({ reply: (result && result.response ? String(result.response) : "").trim() });
        } catch (err) {
            // Most likely the free daily allowance is used up. The chatbot
            // then falls back to its built-in answers automatically.
            return json({ reply: "" });
        }
    }
};
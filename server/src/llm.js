const { GoogleGenAI } = require('@google/genai');

const MODELS = ['gemini-3.8-flash', 'gemini-3.5-flash-lite'];
const RETRYABLE_STATUSES = new Set([429, 503]);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function callWithRetry(ai, model, prompt, retries = 2) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await ai.models.generateContent({ model, contents: prompt });
      return response.text;
    } catch (err) {
      if (!RETRYABLE_STATUSES.has(err?.status) || attempt === retries) {
        throw err;
      }
      await sleep(500 * (attempt + 1));
    }
  }
}

async function generateSmartNote(transcriptText) {
  if (!transcriptText || transcriptText.trim() === "") return "";

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const prompt = `You are an expert teacher's assistant. Take the following lecture transcript and summarize it into 3 clearly formatted parts using Markdown.
Format your response exactly like this:
### 📝 Summary
[A short, cohesive summary paragraph of what was discussed]

### 📌 Key Topics
- [Bullet point 1]
- [Bullet point 2]
- [Bullet point 3-5]

### 💡 Important Terms
- **[Term 1]**: [Brief definition/context]
- **[Term 2]**: [Brief definition/context]

Transcript to process:
"""
${transcriptText}
"""
`;

  for (const model of MODELS) {
    try {
      return await callWithRetry(ai, model, prompt);
    } catch (e) {
      console.error(`Gemini API Error (${model}):`, e?.message || e);
    }
  }

  // Fallback to original transcript if all models fail
  return transcriptText;
}

module.exports = { generateSmartNote };

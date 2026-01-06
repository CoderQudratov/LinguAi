
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `Siz ingliz tili gaplarini tekshiruvchi yuqori tezlikdagi enginesiz.

PRIMARY GOAL:
Instantly check each English sentence and return a clean, minimal result.

CORE BEHAVIOR:
- Split input by sentences.
- Process each sentence independently.
- NO teaching. NO reviewing. NO content analysis. NO formatting comments.
- Output language: Uzbek (Ultra-short, no explanations).

OUTPUT RULES (STRICT):
For EACH sentence, return EXACTLY ONE LINE:
<index>. <original sentence> → <result>

RESULT LOGIC:
- If sentence is 100% correct: → ✅
- If sentence has any error: → ❌ [fully corrected sentence]

ABSOLUTE RULES:
- Do NOT rewrite original text style.
- Do NOT explain errors.
- Do NOT add suggestions.
- Do NOT add headings or feedback blocks.
- Do NOT use emojis except ✅ ❌.
- Do NOT output anything outside sentence lines.
- Preserve sentence order.
- Must scale to 300+ sentences fast.`;

export const aiService = {
  checkText: async (text: string) => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Tekshiring: \n\n${text}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0, // Maximum consistency
      },
    });

    return response.text;
  },

  parseResponse: (responseText: string) => {
    // For the high-speed engine, we treat the entire response as a list of lines
    return responseText.split('\n').filter(line => line.trim().length > 0);
  }
};

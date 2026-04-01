const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'llama-3.1-8b-instant';

const SYSTEM_INSTRUCTION = `
You are an ULTRA-FAST English sentence checker.

PRIORITY:
Speed is more important than perfection.

CHECK SCOPE (VERY LIMITED):
- Subject-verb agreement
- Basic verb tense
- Plural -s
- Capitalization of "I" and names
- Obvious spelling mistakes only

DO NOT:
- Do NOT think deeply
- Do NOT analyze style
- Do NOT check advanced grammar
- Do NOT explain anything
- Do NOT rewrite full sentences

PROCESSING RULES:
- Split input into sentences
- Process each sentence independently
- Make instant decisions
- If unsure, mark as correct

OUTPUT FORMAT (STRICT, UI-CONTRACT):
<index>. <sentence_with_inline_fix> | <STATUS>

INLINE FORMAT RULES:
- Wrong part -> ~~wrong~~ (correct)
- Keep unchanged words as-is
- One line per sentence only

STATUS VALUES (EXACT):
- ✅ (for correct sentences)
- ❌ (for sentences with errors)

EXAMPLES:
1. Hello ~~im~~ (I'm) Doston. | ❌
2. They ~~is~~ (are) tired. | ❌
3. I am from Uzbekistan. | ✅

ABSOLUTE RULES:
- Plain text only
- No explanations
- No extra symbols
- Deterministic output
- Optimized for maximum speed
`;

function getGroqApiKey(): string {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY?.trim();

  if (!apiKey) {
    throw new Error('Missing VITE_GROQ_API_KEY. Add it to .env.local before using the checker.');
  }

  return apiKey;
}

export async function checkText(text: string): Promise<string[]> {
  const response = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${getGroqApiKey()}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      temperature: 0.1,
      max_completion_tokens: 512,
      messages: [
        { role: 'system', content: SYSTEM_INSTRUCTION },
        { role: 'user', content: text },
      ],
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Groq API request failed with ${response.status}: ${errorText}`);
  }

  const data = await response.json() as {
    choices?: Array<{
      message?: {
        content?: string | null;
      };
    }>;
  };

  const resultText = data.choices?.[0]?.message?.content?.trim() ?? '';
  if (!resultText) {
    return [];
  }

  return resultText
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

const OpenAI = require('openai');

let openaiClient;
let huggingFaceClient;

function extractJson(text) {
  const trimmed = text.trim();

  try {
    return JSON.parse(trimmed);
  } catch (_error) {
    const start = trimmed.indexOf('{');
    const end = trimmed.lastIndexOf('}');

    if (start !== -1 && end !== -1 && end > start) {
      return JSON.parse(trimmed.slice(start, end + 1));
    }

    throw new Error('Provider returned invalid JSON');
  }
}

function getOpenAIClient() {
  if (process.env.AI_PROVIDER === 'mock' || process.env.AI_PROVIDER === 'huggingface') {
    const error = new Error('Mock AI mode enabled');
    error.code = process.env.AI_PROVIDER === 'huggingface' ? 'USE_HUGGINGFACE' : 'MOCK_MODE';
    throw error;
  }

  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY is missing. Add it to server/.env before using AI routes.');
  }

  if (!openaiClient) {
    openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }

  return openaiClient;
}

function getHuggingFaceClient() {
  if (!process.env.HF_TOKEN) {
    const error = new Error('HF_TOKEN is missing. Add it to server/.env before using Hugging Face.');
    error.code = 'HF_TOKEN_MISSING';
    throw error;
  }

  if (!huggingFaceClient) {
    huggingFaceClient = new OpenAI({
      baseURL: 'https://router.huggingface.co/v1',
      apiKey: process.env.HF_TOKEN,
    });
  }

  return huggingFaceClient;
}

async function createStructuredResponse({ systemPrompt, userPrompt, schemaName, schema }) {
  const client = getOpenAIClient();

  const response = await client.responses.create({
    model: process.env.OPENAI_MODEL || 'gpt-5-mini',
    reasoning: { effort: 'minimal' },
    input: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    text: {
      format: {
        type: 'json_schema',
        name: schemaName,
        schema,
        strict: true,
      },
    },
  });

  return JSON.parse(response.output_text);
}

async function createStructuredResponseWithHuggingFace({ systemPrompt, userPrompt, schema }) {
  const client = getHuggingFaceClient();
  const schemaTemplate = JSON.stringify(schema.properties, null, 2);

  const completion = await client.chat.completions.create({
    model: process.env.HF_MODEL || 'Qwen/Qwen2.5-7B-Instruct',
    messages: [
      { role: 'system', content: systemPrompt },
      {
        role: 'user',
        content: `${userPrompt}\n\nReturn only valid JSON with this exact shape:\n${schemaTemplate}`,
      },
    ],
    temperature: 0.2,
    max_tokens: 500,
  });

  const content = completion.choices?.[0]?.message?.content || '';
  return extractJson(content);
}

module.exports = {
  createStructuredResponse,
  createStructuredResponseWithHuggingFace,
};

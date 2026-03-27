const asyncHandler = require('../utils/asyncHandler');
const {
  createStructuredResponse,
  createStructuredResponseWithHuggingFace,
} = require('../services/aiService');
const {
  buildDictionaryFallback,
  buildExplanationFallback,
} = require('../services/mockAiService');
const { lookupFreeDictionary, isSingleWord } = require('../services/freeDictionaryService');

const explanationSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    title: { type: 'string' },
    response: { type: 'string' },
    bullets: {
      type: 'array',
      items: { type: 'string' },
    },
  },
  required: ['title', 'response', 'bullets'],
};

const dictionarySchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    englishMeaning: { type: 'string' },
    hindiMeaning: { type: 'string' },
    simpleExplanation: { type: 'string' },
    exampleSentence: { type: 'string' },
  },
  required: ['englishMeaning', 'hindiMeaning', 'simpleExplanation', 'exampleSentence'],
};

const explainSelection = asyncHandler(async (req, res) => {
  const { selectedText, intent = 'explain', question = '' } = req.body;

  if (!selectedText || !selectedText.trim()) {
    const error = new Error('Selected text is required');
    error.statusCode = 400;
    throw error;
  }

  const safeText = selectedText.trim().slice(0, 5000);

  let taskInstruction =
    'Explain the selected text in simple language for a reader who wants clarity fast.';

  if (intent === 'summary') {
    taskInstruction =
      'Summarize the selected text in simple language and list the main ideas briefly.';
  }

  if (intent === 'question') {
    taskInstruction = `Answer the user question about the selected text. User question: ${question || 'Explain this selection.'}`;
  }

  let result;

  try {
    const payload = {
      systemPrompt:
        'You are an AI reading assistant inside a PDF reader. Use only the selected text and do not invent missing context.',
      userPrompt: `${taskInstruction}\n\nSelected text:\n"""${safeText}"""`,
      schemaName: 'pdf_reader_explanation',
      schema: explanationSchema,
    };

    result =
      process.env.AI_PROVIDER === 'huggingface'
        ? await createStructuredResponseWithHuggingFace(payload)
        : await createStructuredResponse(payload);
  } catch (error) {
    const shouldFallback =
      process.env.AI_FALLBACK_MODE === 'mock' ||
      error.code === 'MOCK_MODE' ||
      error.code === 'USE_HUGGINGFACE' ||
      error.status === 429 ||
      error.statusCode === 429;

    if (!shouldFallback) {
      if (process.env.HF_TOKEN) {
        result = await createStructuredResponseWithHuggingFace({
          systemPrompt:
            'You are an AI reading assistant inside a PDF reader. Use only the selected text and do not invent missing context.',
          userPrompt: `${taskInstruction}\n\nSelected text:\n"""${safeText}"""`,
          schema: explanationSchema,
        });
      } else {
        throw error;
      }
    } else {
      result = buildExplanationFallback(safeText, intent, question);
    }
  }

  res.json({
    success: true,
    intent,
    data: result,
  });
});

const translateSelection = asyncHandler(async (req, res) => {
  const { selectedText } = req.body;

  if (!selectedText || !selectedText.trim()) {
    const error = new Error('Selected text is required');
    error.statusCode = 400;
    throw error;
  }

  const safeText = selectedText.trim().slice(0, 1500);

  let result;

  try {
    if (process.env.DICTIONARY_PROVIDER === 'free' && isSingleWord(safeText)) {
      result = await lookupFreeDictionary(safeText);
    } else {
      const payload = {
        systemPrompt:
          'You are a bilingual dictionary assistant for a PDF reader. Return compact, clear meanings in English and Hindi with a simple explanation and one example sentence.',
        userPrompt: `Selected text:\n"""${safeText}"""`,
        schemaName: 'pdf_reader_dictionary',
        schema: dictionarySchema,
      };

      result =
        process.env.AI_PROVIDER === 'huggingface'
          ? await createStructuredResponseWithHuggingFace(payload)
          : await createStructuredResponse(payload);
    }
  } catch (error) {
    try {
      if (isSingleWord(safeText)) {
        result = await lookupFreeDictionary(safeText);
      } else if (process.env.HF_TOKEN) {
        result = await createStructuredResponseWithHuggingFace({
          systemPrompt:
            'You are a bilingual dictionary assistant for a PDF reader. Return compact, clear meanings in English and Hindi with a simple explanation and one example sentence.',
          userPrompt: `Selected text:\n"""${safeText}"""`,
          schema: dictionarySchema,
        });
      } else {
        throw error;
      }
    } catch (_fallbackError) {
      result = buildDictionaryFallback(safeText);
    }
  }

  res.json({
    success: true,
    data: result,
  });
});

module.exports = {
  explainSelection,
  translateSelection,
};

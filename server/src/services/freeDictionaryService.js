function normalizeWord(input) {
  return input.trim().replace(/^[^\p{L}\p{N}-]+|[^\p{L}\p{N}-]+$/gu, '');
}

function isSingleWord(input) {
  return normalizeWord(input).split(/\s+/).filter(Boolean).length === 1;
}

async function lookupFreeDictionary(selectedText) {
  const word = normalizeWord(selectedText);

  if (!word || !isSingleWord(word)) {
    const error = new Error('Free dictionary lookup supports only single words');
    error.code = 'NOT_SINGLE_WORD';
    throw error;
  }

  const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);

  if (!response.ok) {
    const error = new Error(`Free dictionary lookup failed with status ${response.status}`);
    error.status = response.status;
    error.code = 'FREE_DICTIONARY_FAILED';
    throw error;
  }

  const data = await response.json();
  const firstEntry = Array.isArray(data) ? data[0] : null;
  const firstMeaning = firstEntry?.meanings?.[0];
  const firstDefinition = firstMeaning?.definitions?.[0];

  if (!firstDefinition?.definition) {
    const error = new Error('Free dictionary returned no usable definition');
    error.code = 'FREE_DICTIONARY_EMPTY';
    throw error;
  }

  return {
    englishMeaning: firstDefinition.definition,
    hindiMeaning: `${word} ka exact Hindi arth provider se available nahin tha. Yeh English definition par based fallback hai.`,
    simpleExplanation: `The word "${word}" usually means: ${firstDefinition.definition}`,
    exampleSentence:
      firstDefinition.example ||
      `Example: "${word}" appears in the selected text and refers to the concept described above.`,
  };
}

module.exports = {
  lookupFreeDictionary,
  isSingleWord,
};

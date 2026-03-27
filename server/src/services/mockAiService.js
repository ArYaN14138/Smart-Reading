function buildDictionaryFallback(selectedText) {
  const cleanedText = selectedText.trim();
  const normalized = cleanedText.replace(/[^\w\s-]/g, '');
  const isSingleWord = normalized.split(/\s+/).filter(Boolean).length === 1;

  if (isSingleWord) {
    return {
      englishMeaning: `${cleanedText} is a term from the selected text. Use this as a temporary local meaning until a live AI provider is enabled.`,
      hindiMeaning: `${cleanedText} ka arth context ke hisaab se samajhna hoga. Yeh abhi temporary fallback response hai.`,
      simpleExplanation: `This word appears important in the current selection. The app is using fallback mode, so this is a simplified placeholder explanation.`,
      exampleSentence: `In this document, "${cleanedText}" is being discussed as an important concept.`,
    };
  }

  return {
    englishMeaning: 'This selected sentence or phrase is being interpreted using local fallback mode.',
    hindiMeaning: 'Yeh selected line abhi fallback mode ke through samjhayi ja rahi hai.',
    simpleExplanation:
      'The app could not use OpenAI right now, so it is returning a local explanation based only on the selected text.',
    exampleSentence: `Example: The selected passage says, "${cleanedText.slice(0, 80)}${cleanedText.length > 80 ? '...' : ''}"`,
  };
}

function buildExplanationFallback(selectedText, intent, question = '') {
  const shortText = selectedText.trim().slice(0, 600);

  if (intent === 'summary') {
    return {
      title: 'Fallback Summary',
      response:
        'OpenAI is unavailable right now, so this is a local fallback summary based only on the selected text.',
      bullets: [
        `The selected passage discusses: ${shortText.slice(0, 140)}${shortText.length > 140 ? '...' : ''}`,
        'Use this temporary summary for UI development and interaction testing.',
        'Switch back to OpenAI later for richer, more accurate explanations.',
      ],
    };
  }

  if (intent === 'question') {
    return {
      title: 'Fallback Answer',
      response:
        'This is a local fallback answer because the AI provider is unavailable. It does not infer beyond the selected text.',
      bullets: [
        `Question: ${question || 'Explain this selection.'}`,
        `Selected text: ${shortText.slice(0, 140)}${shortText.length > 140 ? '...' : ''}`,
        'Reconnect OpenAI later for a higher-quality answer.',
      ],
    };
  }

  return {
    title: 'Fallback Explanation',
    response:
      'This explanation is generated in local fallback mode so you can continue frontend development without OpenAI quota.',
    bullets: [
      `Selected text starts with: ${shortText.slice(0, 140)}${shortText.length > 140 ? '...' : ''}`,
      'The passage likely contains an important concept or explanation that the reader selected.',
      'Use this response as temporary UI data while quota or billing is unavailable.',
    ],
  };
}

module.exports = {
  buildDictionaryFallback,
  buildExplanationFallback,
};

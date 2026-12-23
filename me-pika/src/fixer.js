// The logic. No browser code here, so it can be tested with plain Node.
(function (root) {
  const isNode = typeof module !== 'undefined' && module.exports;
  const { SAFE, LIKELY, UNCLEAR } = isNode ? require('./words.js') : root.MePikaWords;

  // Links, emails, @names and #tags are matched first so we never touch them.
  const TOKEN = /(?:https?:\/\/|www\.)\S+|[\w.+-]+@[\w-]+\.[\w.-]+|[@#][\p{L}\p{N}_.]+|\p{L}+/gu;

  function strip(word) {
    return word.replace(/ë/g, 'e').replace(/Ë/g, 'E').replace(/ç/g, 'c').replace(/Ç/g, 'C');
  }

  const safeMap = new Map(SAFE.map((word) => [strip(word), word]));
  const maybeMap = new Map([
    ...Object.entries(LIKELY).map(([key, options]) => [key, { options, likely: true }]),
    ...Object.entries(UNCLEAR).map(([key, options]) => [key, { options, likely: false }]),
  ]);

  // Give `word` the same upper/lower case as what the user typed.
  function matchCase(typed, word) {
    if (typed.length > 1 && typed === typed.toUpperCase()) return word.toUpperCase();
    if (typed[0] !== typed[0].toLowerCase()) return word[0].toUpperCase() + word.slice(1);
    return word;
  }

  // Split text into parts:
  //   { type: 'text',  text }                          unchanged
  //   { type: 'fixed', text, original }                replaced automatically
  //   { type: 'maybe', text, options, likely }         the user has to decide
  function analyze(input) {
    const text = input.normalize('NFC');
    const parts = [];
    let end = 0;

    const addText = (value) => {
      if (!value) return;
      const last = parts[parts.length - 1];
      if (last && last.type === 'text') last.text += value;
      else parts.push({ type: 'text', text: value });
    };

    for (const match of text.matchAll(TOKEN)) {
      const typed = match[0];
      addText(text.slice(end, match.index));
      end = match.index + typed.length;

      const lower = typed.toLowerCase();
      const key = strip(lower);
      const nextIsApostrophe = /['’]/.test(text[end] || '');

      let fixed = null;
      if (lower === 'c' && nextIsApostrophe) fixed = typed === 'C' ? 'Ç' : 'ç'; // c'kemi
      else if (safeMap.has(key)) fixed = matchCase(typed, safeMap.get(key));

      if (fixed && fixed !== typed) {
        parts.push({ type: 'fixed', text: fixed, original: typed });
      } else if (!fixed && maybeMap.has(lower)) {
        const { options, likely } = maybeMap.get(lower);
        parts.push({
          type: 'maybe',
          text: typed,
          options: options.map((option) => matchCase(typed, option)),
          likely,
        });
      } else {
        addText(typed);
      }
    }
    addText(text.slice(end));
    return parts;
  }

  // Shortcut: only the automatic fixes, as a plain string.
  function fix(input) {
    return analyze(input).map((part) => part.text).join('');
  }

  const api = { analyze, fix, strip };
  if (isNode) module.exports = api;
  else root.MePika = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);

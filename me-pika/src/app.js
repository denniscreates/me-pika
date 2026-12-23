// Connects the page to the logic in fixer.js.
(function () {
  const input = document.getElementById('input');
  const output = document.getElementById('output');
  const status = document.getElementById('status');
  const acceptButton = document.getElementById('accept');
  const copyButton = document.getElementById('copy');

  let parts = [];

  function render() {
    output.replaceChildren(...parts.map((part, index) => {
      if (part.type === 'text') return document.createTextNode(part.text);

      if (part.type === 'fixed') {
        const mark = document.createElement('mark');
        mark.textContent = part.text; // textContent, never innerHTML: pasted HTML stays text
        mark.title = `Ishte: ${part.original}`;
        return mark;
      }

      const button = document.createElement('button');
      button.type = 'button';
      button.className = part.choice ? 'maybe chosen' : 'maybe';
      button.textContent = currentText(part);
      button.title = `Kliko për: ${[part.text, ...part.options].join(' / ')}`;
      button.addEventListener('click', () => {
        part.choice = ((part.choice || 0) + 1) % (part.options.length + 1);
        render();
        output.querySelector(`[data-index="${index}"]`).focus();
      });
      button.dataset.index = index;
      return button;
    }));

    const fixed = parts.filter((part) => part.type === 'fixed').length;
    const open = parts.filter((part) => part.type === 'maybe' && !part.choice);
    status.textContent = parts.length
      ? `Të rregulluara: ${fixed} · Për t’i kontrolluar: ${open.length}`
      : 'Teksti nuk del nga shfletuesi yt.';
    acceptButton.disabled = !open.some((part) => part.likely);
    copyButton.disabled = parts.length === 0;
  }

  // choice 0 = as typed, 1 = first suggestion, 2 = second suggestion...
  function currentText(part) {
    return part.choice ? part.options[part.choice - 1] : part.text;
  }

  input.addEventListener('input', () => {
    parts = window.MePika.analyze(input.value);
    render();
  });

  acceptButton.addEventListener('click', () => {
    for (const part of parts) if (part.likely && !part.choice) part.choice = 1;
    render();
  });

  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(parts.map(currentText).join(''));
      copyButton.textContent = 'U kopjua';
    } catch {
      copyButton.textContent = 'S’u kopjua, përdor Ctrl+C';
    }
    setTimeout(() => { copyButton.textContent = 'Kopjo'; }, 1500);
  });

  render();
})();

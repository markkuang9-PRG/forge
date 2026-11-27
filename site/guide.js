const copy = document.getElementById('copy-starter');
const prompt = document.getElementById('starter-text');
const status = document.getElementById('copy-status');

copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(prompt.textContent);
    status.textContent = 'Prompt copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(prompt);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Prompt selected. Use your device’s copy command.';
  }
});

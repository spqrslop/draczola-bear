// Simple copy-to-clipboard for code blocks
// Copied from: https://picostitch.com/blog/2025/05/allow2copy/
document.querySelectorAll('pre code').forEach($el =>
  $el.addEventListener('click', async ($el) => {
    const $node = $el.target;
    if ($node.closest('.source-path')) return;
    const source = $node.querySelector(':scope > .source-path');
    const content = source
      ? Array.from($node.childNodes, node => node === source ? '' : node.textContent).join('')
      : $node.textContent;
    try {
      await navigator.clipboard.writeText(content);
    } catch (error) {
      console.error(error.message);
    }
    $node.parentNode.classList.add('copied');
    setTimeout(($n => () => $n.classList.remove('copied'))($node.parentNode), 1000);
  })
);
// Compatibility for the saved review URL. Only pass the plan, never a price or an order credential.
(() => {
  const plans = document.querySelector('fieldset');
  const summary = document.getElementById('chosen');
  const next = document.querySelector('.summary button');
  function render() {
    const item = plans.querySelector('input:checked').closest('label');
    summary.querySelector('strong').textContent = item.querySelector('strong').textContent;
    summary.querySelector('b').textContent = item.querySelector('b').textContent + ' USD';
  }
  plans.addEventListener('change', render);
  window.addEventListener('pageshow', render);
  render();
  next.addEventListener('click', () => {
    const product = plans.querySelector('input:checked').value;
    if (!['monthly','halfyear','yearly','lifetime'].includes(product)) return;
    location.assign('https://activate.noiselog.tingweistudio.com/paypal/?lang=en&plan=' + product);
  });
  next.disabled = false;
})();

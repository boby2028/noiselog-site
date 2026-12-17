// Public review only. The price is for display and is never submitted as an order.
(() => {
  const plans = document.querySelector('fieldset');
  const summary = document.getElementById('chosen');
  function render() {
    const item = plans.querySelector('input:checked').closest('label');
    summary.querySelector('strong').textContent = item.querySelector('strong').textContent;
    summary.querySelector('b').textContent = item.querySelector('b').textContent + ' CNY';
  }
  plans.addEventListener('change', render);
  window.addEventListener('pageshow', render);
  render();
})();

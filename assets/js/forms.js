(function(){
  const forms = document.querySelectorAll('[data-demo-form]');

  forms.forEach(form => {
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const status = form.querySelector('[data-form-status]');
      const data = Object.fromEntries(new FormData(form).entries());
      const storageKey = form.getAttribute('data-storage-key') || 'pnationalg_last_inquiry';
      const successMessage = form.getAttribute('data-success-message') || 'Thank you. Your inquiry has been captured locally in this site demo. Connect your CRM or form handler before going live.';
      try {
        localStorage.setItem(storageKey, JSON.stringify({ ...data, submittedAt: new Date().toISOString() }));
      } catch (err) {}
      if (status) {
        status.hidden = false;
        status.textContent = successMessage;
      }
      form.reset();
      if (form.hasAttribute('data-scroll-on-submit')) {
        status?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
})();

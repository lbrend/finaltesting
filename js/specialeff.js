document.querySelectorAll('.details-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const details = btn.nextElementSibling;
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', !expanded);
    if (expanded) {
      details.hidden = true;
    } else {
      details.hidden = false;
    }
  });
  // Keyboard accessibility – open on Enter or Space
  btn.addEventListener('keydown', function(e) {
    if (e.key === "Enter" || e.key === " "){
      btn.click();
    }
  });
});
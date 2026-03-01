/**
 * SEAD Academic Lab — shared scripts
 */
(function() {
  'use strict';
  var path = window.location.pathname || '';
  var page = path.split('/').pop() || 'index.html';
  if (!page) page = 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function(link) {
    var href = link.getAttribute('href') || '';
    if (href === page || (page === '' && href === 'index.html')) {
      link.setAttribute('aria-current', 'page');
      link.style.fontWeight = '600';
      link.style.color = 'var(--accent-primary)';
    }
  });
})();

(function () {
  'use strict';

  // Current year in footer
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Smooth scroll for anchor links (respects prefers-reduced-motion)
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    var targetId = link.getAttribute('href');
    if (targetId === '#') return;
    link.addEventListener('click', function (e) {
      var target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    });
  });

  // Skill tags: click to toggle active state (for engagement)
  document.querySelectorAll('.skill-tag').forEach(function (tag) {
    tag.setAttribute('tabindex', '0');
    tag.addEventListener('click', function () {
      this.classList.toggle('active');
    });
    tag.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.classList.toggle('active');
      }
    });
  });

  // Download PDF: trigger print dialog (user can "Save as PDF")
  var pdfBtn = document.getElementById('pdf-btn');
  if (pdfBtn) {
    pdfBtn.addEventListener('click', function () {
      window.print();
    });
  }

  // Optional: subtle header background on scroll
  var header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });
  }
})();

function toggleSection(headerEl) {
  headerEl.classList.toggle('open');
  var pages = headerEl.nextElementSibling;
  if (pages) pages.classList.toggle('open');
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('collapsed');
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
  if (e.key === '\\' || e.key === 'b') {
    toggleSidebar();
  }
});

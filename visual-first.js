(() => {
  const byId = id => document.getElementById(id);
  const advanced = byId('advancedSheet');

  document.querySelectorAll('[data-sheet]').forEach(button => {
    button.addEventListener('click', () => {
      if (button.dataset.section) byId(button.dataset.section).open = true;
      const sheet = byId(button.dataset.sheet);
      sheet.showModal();
      sheet.scrollTop = 0;
    });
  });

  document.querySelectorAll('[data-click]').forEach(button => {
    button.addEventListener('click', () => byId(button.dataset.click).click());
  });

  const practice = byId('uxPractice34');
  const returnToEdit = byId('returnToEdit');
  practice.addEventListener('click', () => {
    advanced.close();
    returnToEdit.hidden = false;
    returnToEdit.focus();
  });
  returnToEdit.addEventListener('click', () => {
    returnToEdit.hidden = true;
    document.querySelector('.team-tools button').focus();
  });

  const group = byId('group33');
  group.setAttribute('aria-pressed', 'false');
  group.addEventListener('click', () => {
    group.setAttribute('aria-pressed', String(group.textContent.endsWith('開')));
  });

  const file = byId('file');
  file.addEventListener('change', () => {
    if (file.files.length && byId('shareSheet').open) byId('shareSheet').close();
  });
})();

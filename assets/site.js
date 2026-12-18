const originalTitle = document.title;
function resumeTitle() {
  if (!document.querySelector('[data-print]')) return;
  document.title = document.body.classList.contains('photonics')
    ? 'Reza_Dayhool_Photonics_Resume_2026'
    : 'Reza_Dayhool_Cybersecurity_Resume_2026';
}
window.addEventListener('beforeprint', resumeTitle);
window.addEventListener('afterprint', () => { document.title = originalTitle; });
document.querySelectorAll('[data-print]').forEach(button => {
  button.addEventListener('click', () => { resumeTitle(); window.print(); });
});

const languageButton = document.querySelector('[data-language-toggle]');
if (languageButton) {
  const panels = document.querySelectorAll('[data-language-panel]');
  const heading = document.querySelector('[data-title-fa]');
  const summary = document.querySelector('[data-summary-fa]');
  const description = document.querySelector('meta[name="description"]');

  function setArticleLanguage(language) {
    const isPersian = language === 'fa';
    document.documentElement.lang = language;
    document.documentElement.dir = isPersian ? 'rtl' : 'ltr';
    document.body.dir = isPersian ? 'rtl' : 'ltr';
    panels.forEach(panel => { panel.hidden = panel.dataset.languagePanel !== language; });
    if (heading) heading.textContent = isPersian ? heading.dataset.titleFa : heading.dataset.titleEn;
    if (summary) {
      summary.textContent = isPersian ? summary.dataset.summaryFa : summary.dataset.summaryEn;
      if (description) description.content = summary.textContent;
    }
    languageButton.textContent = isPersian ? 'English' : 'فارسی';
    languageButton.setAttribute('aria-label', isPersian ? 'Read this article in English' : 'این مقاله را به فارسی بخوانید');
    document.title = (heading ? heading.textContent : document.title.split(' | ')[0]) + ' | RDTECH';
  }

  languageButton.addEventListener('click', () => {
    setArticleLanguage(document.documentElement.lang === 'fa' ? 'en' : 'fa');
  });
  setArticleLanguage(document.documentElement.lang === 'en' ? 'en' : 'fa');
}

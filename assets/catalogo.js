const search = document.querySelector('#resource-search');
const query = document.querySelector('#resource-query');
const status = document.querySelector('#resource-count');
const categories = [...document.querySelectorAll('#resources section')].map(section => ({
  section,
  menuLink: document.querySelector(`.catalog-tools nav a[href="#${section.id}"]`),
  entries: [...section.querySelectorAll('li')].map(item => ({
    item,
    text: normalize(item.textContent + ' ' + section.querySelector('h2').textContent),
  })),
}));

function normalize(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}

function filterResources() {
  const terms = normalize(query.value).trim().split(/\s+/).filter(Boolean);
  let count = 0;

  for (const { section, menuLink, entries } of categories) {
    for (const { item, text } of entries) {
      item.hidden = !terms.every(term => text.includes(term));
      count += Number(!item.hidden);
    }
    section.hidden = entries.every(({ item }) => item.hidden);
    menuLink.hidden = section.hidden;
  }

  status.hidden = terms.length === 0;
  status.textContent = count === 0 ? 'No se encontraron recursos.' :
    count === 1 ? '1 recurso encontrado.' : `${count} recursos encontrados.`;
}

query.addEventListener('input', filterResources);
document.querySelector('#resource-clear').addEventListener('click', () => {
  query.value = '';
  filterResources();
  query.focus();
});
document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.target.closest('input, textarea, select, [contenteditable]')) {
    event.preventDefault();
    query.focus();
  }
});
search.hidden = false;
filterResources();

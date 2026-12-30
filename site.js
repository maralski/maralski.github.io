// Filter, search and sort for the Selected Work list.
// The list itself is plain HTML in index.html, newest first, and works without this file.
{
  const list = document.getElementById('work-list');
  const controls = document.getElementById('work-controls');
  const pills = [...controls.querySelectorAll('button')];
  const search = document.getElementById('work-search');
  const sort = document.getElementById('work-sort');
  const count = document.getElementById('work-count');
  const empty = document.getElementById('work-empty');

  const rows = [...list.children].map((element) => ({
    element,
    topics: element.dataset.topics.split(' '),
    text: element.textContent.toLowerCase(),
  }));

  let topic = 'all';

  function filter() {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const { element, topics, text } of rows) {
      const match =
        (topic === 'all' || topics.includes(topic)) && words.every((word) => text.includes(word));
      element.hidden = !match;
      if (match) shown += 1;
    }
    count.textContent = `Showing ${shown} of ${rows.length}`;
    empty.hidden = shown > 0;
  }

  function order() {
    const elements = rows.map(({ element }) => element);
    list.append(...(sort.value === 'oldest' ? elements.reverse() : elements));
  }

  for (const pill of pills) {
    pill.addEventListener('click', () => {
      topic = pill.dataset.topic;
      for (const other of pills) other.setAttribute('aria-pressed', String(other === pill));
      filter();
    });
  }
  search.addEventListener('input', filter);
  sort.addEventListener('change', order);

  controls.hidden = false;
  count.hidden = false;
  order();
  filter();
}

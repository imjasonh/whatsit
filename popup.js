async function run() {
  const loading = document.getElementById('loading');
  const error = document.getElementById('error');
  const empty = document.getElementById('empty');
  const results = document.getElementById('results');

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) throw new Error('No active tab');

    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['content.js'],
    });

    loading.style.display = 'none';

    if (!result || result.length === 0) {
      empty.style.display = 'block';
      return;
    }

    // Group by category
    const grouped = {};
    for (const item of result) {
      if (!grouped[item.category]) grouped[item.category] = [];
      grouped[item.category].push(item);
    }

    results.style.display = 'block';
    for (const [category, items] of Object.entries(grouped)) {
      const section = document.createElement('div');
      section.className = 'category';

      const heading = document.createElement('div');
      heading.className = 'category-name';
      heading.textContent = category;
      section.appendChild(heading);

      for (const item of items) {
        const row = document.createElement('div');
        row.className = 'item';

        const name = document.createElement('span');
        name.className = 'item-name';
        name.textContent = item.name;
        row.appendChild(name);

        if (item.detail) {
          const detail = document.createElement('span');
          detail.className = 'item-detail';
          detail.textContent = item.detail;
          detail.title = item.detail;
          row.appendChild(detail);
        }

        section.appendChild(row);
      }

      results.appendChild(section);
    }
  } catch (e) {
    loading.style.display = 'none';
    error.style.display = 'block';
    error.textContent = 'Could not scan this page. ' + e.message;
  }
}

run();

(() => {
  'use strict';

  const articles = [
    { title: 'OpenAI adds reusable skills to enterprise agents', publisher: 'TechCrunch', time: '24 min ago', topic: 'AI & LLM', summary: 'A new agent framework lets enterprise teams package workflows, policies, and tools into reusable skills.', tone: 'lavender' },
    { title: 'GitHub brings continuous code review to pull requests', publisher: 'The Verge', time: '51 min ago', topic: 'Developer tools', summary: 'The update adds persistent AI review context across commits and clearer handoffs for engineering teams.', tone: 'mint' },
    { title: 'Stripe expands local payment coverage across 18 markets', publisher: 'Stripe News', time: '1 hr ago', topic: 'SaaS & business', summary: 'The payments platform is broadening regional methods for businesses selling across borders.', tone: 'blue' },
    { title: 'Microsoft tightens identity controls for cloud workloads', publisher: 'Microsoft Security', time: '2 hrs ago', topic: 'Security', summary: 'New conditional access policies aim to reduce token abuse and unmanaged service identities.', tone: 'rose' },
    { title: 'Linear launches native incident response workflows', publisher: 'Linear', time: '3 hrs ago', topic: 'Developer tools', summary: 'Product teams can now coordinate incidents, postmortems, and follow-up tasks from a shared workspace.', tone: 'amber' },
    { title: 'Anthropic publishes new agent safety benchmarks', publisher: 'Anthropic', time: '4 hrs ago', topic: 'AI & LLM', summary: 'The benchmark evaluates tool use, instruction following, and resistance to prompt injection.', tone: 'lavender' },
    { title: 'Snowflake introduces smaller warehouse configurations', publisher: 'InfoQ', time: '5 hrs ago', topic: 'Data & cloud', summary: 'The change gives smaller teams more granular cost control for bursty analytics workloads.', tone: 'blue' }
  ];
  const sources = [
    { name: 'TechCrunch', state: 'Healthy', time: '10:02', icon: 'TC' },
    { name: 'The Verge', state: 'Healthy', time: '10:01', icon: 'TV' },
    { name: 'Microsoft Security', state: 'Healthy', time: '09:58', icon: 'MS' },
    { name: 'Developer news', state: 'Delayed', time: '09:41', icon: 'DN' }
  ];
  const $ = (selector) => document.querySelector(selector);

  function renderArticles(topic = 'All') {
    const visible = topic === 'All' ? articles : articles.filter((article) => article.topic === topic);
    $('#articleList').innerHTML = visible.map((article) => `
      <article class="article-row" tabindex="0">
        <div class="publisher-mark ${article.tone}">${article.publisher.split(/\s+/).map((word) => word[0]).join('').slice(0, 2)}</div>
        <div class="article-main"><div class="article-meta"><span>${article.publisher}</span><i></i><span>${article.time}</span><span class="topic-pill">${article.topic}</span></div><h3>${article.title}</h3><p>${article.summary}</p></div>
        <button class="article-open" aria-label="Open ${article.title}">↗</button>
      </article>`).join('');
  }

  function renderSources() {
    $('#sourceHealth').innerHTML = sources.map((source) => `<div class="source-row"><div class="source-mark">${source.icon}</div><div class="source-name"><strong>${source.name}</strong><span>${source.time} UTC</span></div><span class="source-state ${source.state.toLowerCase()}">${source.state}</span></div>`).join('');
  }

  function setView(view) {
    const titles = { briefing: 'Briefing', articles: 'All articles', sources: 'Sources', runs: 'Run history' };
    $('#breadcrumbTitle').textContent = titles[view];
    document.querySelectorAll('.nav-item').forEach((item) => item.classList.toggle('active', item.dataset.view === view));
    if (view === 'briefing') {
      $('#briefingView').hidden = false;
      $('#secondaryView').hidden = true;
      return;
    }
    $('#briefingView').hidden = true;
    $('#secondaryView').hidden = false;
    if (view === 'articles') renderArticlesView();
    if (view === 'sources') renderSourcesView();
    if (view === 'runs') renderRunsView();
  }

  function renderArticlesView() {
    $('#secondaryView').innerHTML = `<div class="page-heading"><div><div class="eyebrow">ARTICLE INDEX</div><h1>All articles</h1><p>Searchable metadata for the last 24 hours.</p></div></div><article class="panel table-panel"><div class="table-heading"><span>Story</span><span>Publisher</span><span>Published</span><span>Topic</span></div>${articles.map((article) => `<div class="table-row"><strong>${article.title}</strong><span>${article.publisher}</span><span>${article.time}</span><span class="topic-pill">${article.topic}</span></div>`).join('')}</article>`;
  }

  function renderSourcesView() {
    $('#secondaryView').innerHTML = `<div class="page-heading"><div><div class="eyebrow">SOURCE CONFIGURATION</div><h1>Sources</h1><p>Manage the feeds included in each collection run.</p></div><button class="primary-button" id="addSourceButton"><span>＋</span> Add source</button></div><article class="panel source-table">${sources.map((source) => `<div class="manage-source-row"><div class="source-mark">${source.icon}</div><div><strong>${source.name}</strong><small>RSS / Atom feed</small></div><span class="source-state ${source.state.toLowerCase()}">${source.state}</span><button class="row-menu">···</button></div>`).join('')}<div class="manage-source-row"><div class="source-mark">HT</div><div><strong>Hacker News</strong><small>Feed unavailable</small></div><span class="source-state delayed">Needs setup</span><button class="row-menu">···</button></div></article>`;
  }

  function renderRunsView() {
    const runs = [['Succeeded', '10:02 UTC', '18 accepted', '0 rejected'], ['Succeeded', '08:02 UTC', '14 accepted', '2 rejected'], ['Partial', '06:02 UTC', '16 accepted', '3 rejected'], ['Succeeded', '04:02 UTC', '11 accepted', '1 rejected']];
    $('#secondaryView').innerHTML = `<div class="page-heading"><div><div class="eyebrow">COLLECTION HISTORY</div><h1>Run history</h1><p>Latest scheduled and manual collection attempts.</p></div></div><article class="panel table-panel"><div class="table-heading run-heading"><span>Status</span><span>Started</span><span>Articles</span><span>Rejected</span></div>${runs.map((run) => `<div class="table-row run-row"><strong class="run-status ${run[0].toLowerCase()}">${run[0]}</strong><span>${run[1]}</span><span>${run[2]}</span><span>${run[3]}</span></div>`).join('')}</article>`;
  }

  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2600);
  }

  document.querySelectorAll('.nav-item').forEach((item) => item.addEventListener('click', () => setView(item.dataset.view)));
  document.querySelectorAll('.filter-button').forEach((button) => button.addEventListener('click', () => {
    document.querySelectorAll('.filter-button').forEach((item) => item.classList.toggle('active', item === button));
    renderArticles(button.dataset.topic);
  }));
  $('#runButton').addEventListener('click', (event) => {
    const button = event.currentTarget;
    button.disabled = true;
    button.innerHTML = '<span class="run-symbol spinning">↻</span> Collecting…';
    window.setTimeout(() => {
      button.disabled = false;
      button.innerHTML = '<span class="run-symbol">✓</span> Collection complete';
      $('#lastRun').textContent = 'Just now';
      showToast('Collection completed · 18 articles found');
      window.setTimeout(() => { button.innerHTML = '<span class="run-symbol">↻</span> Run collection'; }, 2200);
    }, 1100);
  });
  $('#themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark');
    $('#themeToggle').textContent = document.body.classList.contains('dark') ? '☀' : '☾';
  });
  $('#manageSources').addEventListener('click', () => setView('sources'));

  $('#briefingDate').textContent = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).toUpperCase();
  renderArticles();
  renderSources();
})();

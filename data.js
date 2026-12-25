/* Loads the editable content from content/*.json (edited through Pages CMS), then pages.js renders it.
   Needs a web server: use Live Server, not a double-clicked file. */
window.PANTAY_READY = (async () => {
  const get = async (name, fallback) => {
    try {
      const r = await fetch('content/' + name + '.json', { cache: 'no-cache' });
      if (!r.ok) throw new Error(r.status);
      return await r.json();
    } catch (e) { console.error('Could not load content/' + name + '.json', e); return fallback; }
  };
  const slug = s => String(s || '').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'item';
  const seen = new Set();
  const unique = id => { let out = id, n = 2; while (seen.has(out)) out = id + '-' + n++; seen.add(out); return out; };

  const [stories, insights, news, pages, projects, site] = await Promise.all([
    get('stories', []), get('insights', []), get('news', []), get('project-pages', []), get('projects', []), get('site', {})
  ]);

  window.PANTAY_ARTICLES = [['highlights', stories], ['insights', insights], ['news', news], ['projects', pages]]
    .flatMap(([cat, list]) => list.map(a => ({ ...a, cat, id: unique(a.id || slug(a.title)) })));
  window.PANTAY_PROJECT_LIST = projects.map(p => ({ ...p, slug: p.slug || slug(p.label || p.name) }));
  window.PANTAY_PROJECTS = Object.fromEntries(window.PANTAY_PROJECT_LIST.map(p => [p.slug, p]));
  window.PANTAY_MAP = { volunteers: site.volunteers || [], orgs: site.orgs || [] };
  window.PANTAY_YOUTUBE_CHANNEL = site.youtubeChannel || '';
  window.PANTAY_HOME_VIDEO_ID = site.homeVideoId || '';
})();
(() => {
  'use strict';
  const repo = 'nemesis122/NemeSIS-Pulse';
  const fallback = document.querySelector('[data-windows-zip]').href;
  const buttons = document.querySelectorAll('[data-windows-zip]');
  const tag = document.getElementById('release-tag');

  // Only use a published Windows app package from this repository.
  function windowsZip(release) {
    if (release.draft || release.prerelease || !release.tag_name || !Array.isArray(release.assets)) return null;
    const prefix = 'https://github.com/' + repo + '/releases/download/' + encodeURIComponent(release.tag_name) + '/';
    const packages = release.assets.filter(a =>
      a.state === 'uploaded' && a.size > 0 &&
      /^NemeSIS-Pulse(?:-v?\d+(?:\.\d+){1,3})?-Windows-x64\.zip$/i.test(a.name) &&
      a.browser_download_url === prefix + a.name);
    const version = release.tag_name.replace(/^v/i, '');
    const expected = 'NemeSIS-Pulse-' + version + '-Windows-x64.zip';
    return packages.find(a => a.name === expected) ||
      packages.find(a => a.name === 'NemeSIS-Pulse-Windows-x64.zip') ||
      (packages.length === 1 ? packages[0] : null);
  }

  let pending, lastCheck = 0;
  async function lookup() {
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 5000);
    try {
      const response = await fetch('https://api.github.com/repos/' + repo + '/releases/latest', {
        signal: abort.signal, credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-cache'
      });
      if (!response.ok) return;
      const release = await response.json();
      const asset = windowsZip(release);
      if (!asset) return;
      tag.textContent = ' ' + release.tag_name;
      for (const button of buttons) {
        button.href = asset.browser_download_url;
        button.title = asset.name;
      }
    } catch {
      // If GitHub is unavailable or rate-limited, keep the direct download for the version on this page.
    } finally {
      clearTimeout(timer);
    }
  }
  function refresh() {
    if (pending || Date.now() - lastCheck < 300000) return;
    lastCheck = Date.now();
    tag.textContent = ' v1.6.0';
    for (const button of buttons) {
      button.href = fallback;
      button.removeAttribute('title');
    }
    pending = lookup().finally(() => { pending = null; });
  }
  for (const button of buttons) {
    button.addEventListener('click', async event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      refresh();
      if (!pending) return;
      event.preventDefault();
      await pending;
      location.assign(button.href);
    });
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  refresh();
})();

// Meridian Statistics — router and app bootstrap. Hash routes only:
//   #/                       home (country picker)
//   #/compare?c=USA,CHN&i=gdp  side-by-side comparison
//   #/rankings?i=gdp&sort=value&dir=desc  world rankings
//   #/country/USA            country profile
//   #/sources                sources & methods
// No network requests: every view renders from the local dataset.
import { compareView, homeView, profileView, rankingsView, sourcesView } from './views.js';
import { countryByCode } from './data.js';

const app = document.getElementById('app');

function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  return { segments, query: new URLSearchParams(queryPart || '') };
}

function render() {
  const { segments, query } = parseHash();
  let html;
  let title = 'Meridian Statistics';
  if (segments.length === 0) {
    html = homeView(query);
  } else if (segments[0] === 'compare') {
    html = compareView(query);
    title = 'Compare countries · Meridian Statistics';
  } else if (segments[0] === 'rankings') {
    html = rankingsView(query);
    title = 'World rankings · Meridian Statistics';
  } else if (segments[0] === 'country' && segments[1]) {
    html = profileView(segments[1].toUpperCase());
    const c = countryByCode(segments[1].toUpperCase());
    title = c ? `${c.name} · Meridian Statistics` : title;
  } else if (segments[0] === 'sources') {
    html = sourcesView();
    title = 'Sources & methods · Meridian Statistics';
  } else {
    html = homeView(query);
  }
  app.innerHTML = html;
  document.title = title;
  window.scrollTo(0, 0);
  wireControls(query);
}

function currentCompareCodes() {
  return [...document.querySelectorAll('input[data-action="pick"]:checked')].map((el) => el.dataset.code);
}

function goCompare(codes, indicator) {
  const qs = new URLSearchParams({ c: codes.join(','), i: indicator || 'gdp' });
  window.location.hash = `#/compare?${qs.toString()}`;
}

function wireControls(query) {
  // Home search: live-filter as you type, and Search button navigates.
  const q = document.getElementById('q');
  if (q) {
    q.addEventListener('input', () => {
      const qs = new URLSearchParams();
      if (q.value.trim()) qs.set('q', q.value.trim());
      const next = `#/${qs.toString() ? `?${qs.toString()}` : ''}`;
      history.replaceState(null, '', next);
      render();
      const again = document.getElementById('q');
      if (again) {
        again.focus();
        again.setSelectionRange(again.value.length, again.value.length);
      }
    });
    const btn = document.querySelector('[data-action="search"]');
    if (btn) btn.addEventListener('click', () => q.dispatchEvent(new Event('input')));
  }
  // Compare checkboxes: keep 2-4 countries, re-render on change.
  document.querySelectorAll('input[data-action="pick"]').forEach((box) => {
    box.addEventListener('change', () => {
      let codes = currentCompareCodes();
      if (codes.length < 2) {
        box.checked = true;
        return;
      }
      if (codes.length > 4) {
        box.checked = false;
        codes = currentCompareCodes();
      }
      goCompare(codes, query.get('i') || 'gdp');
    });
  });
}

window.addEventListener('hashchange', render);
render();
window.__shotReady = true;

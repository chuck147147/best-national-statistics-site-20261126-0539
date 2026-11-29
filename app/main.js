// Atlas of Nations — router and page furniture.
// Hash routes:
//   #/               overview
//   #/countries      searchable, sortable table of every country
//   #/country/<code> one country's profile
//   #/compare        side-by-side comparison
//   #/about          about & sources
//
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { byCode } from './data.js';
import { renderAbout, renderCompare, renderCountries, renderCountry, renderMissing, renderOverview } from './views.js';

const app = document.getElementById('app');
const navLinks = document.querySelectorAll('nav a[data-nav]');

function setNav(route) {
  navLinks.forEach((a) => {
    a.classList.toggle('nav-on', a.getAttribute('data-nav') === route);
  });
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const countryMatch = hash.match(/^#\/country\/([a-z]{2})/);

  if (countryMatch) {
    const c = byCode(countryMatch[1]);
    document.title = c ? `${c.name} | Atlas of Nations` : 'Country not found | Atlas of Nations';
    setNav('countries');
    renderCountry(app, countryMatch[1]);
  } else if (hash.startsWith('#/countries')) {
    document.title = 'Countries | Atlas of Nations';
    setNav('countries');
    renderCountries(app);
  } else if (hash.startsWith('#/compare')) {
    document.title = 'Compare | Atlas of Nations';
    setNav('compare');
    renderCompare(app);
  } else if (hash.startsWith('#/about')) {
    document.title = 'About & Sources | Atlas of Nations';
    setNav('about');
    renderAbout(app);
  } else if (hash === '#/' || hash === '#') {
    document.title = 'Atlas of Nations — the world in numbers';
    setNav('overview');
    renderOverview(app);
  } else {
    document.title = 'Not found | Atlas of Nations';
    setNav('');
    renderMissing(app);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();

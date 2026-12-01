const tabs = [...document.querySelectorAll('[data-style]')];
const panels = [...document.querySelectorAll('[data-panel]')];

function activateStyle(style, moveFocus = false) {
  const activeTab = tabs.find((tab) => tab.dataset.style === style) || tabs[0];
  tabs.forEach((tab) => {
    const active = tab === activeTab;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  panels.forEach((panel) => {
    const active = panel.dataset.panel === activeTab.dataset.style;
    panel.classList.toggle('is-active', active);
    panel.hidden = !active;
  });
  if (moveFocus) activeTab.focus();
  history.replaceState(null, '', `#${activeTab.dataset.style}`);
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateStyle(tab.dataset.style));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let target = index;
    if (event.key === 'ArrowLeft') target = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'ArrowRight') target = (index + 1) % tabs.length;
    if (event.key === 'Home') target = 0;
    if (event.key === 'End') target = tabs.length - 1;
    activateStyle(tabs[target].dataset.style, true);
  });
});

const initialStyle = location.hash.slice(1);
if (tabs.some((tab) => tab.dataset.style === initialStyle)) activateStyle(initialStyle);

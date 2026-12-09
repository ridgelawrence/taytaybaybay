// Shared by every coming-soon option: the pull chain (light / dark) and the review switcher.

// The pull chain. No stored value means "follow the system"; a pull stores the opposite of what you see,
// and pulling back to what the system already says clears it again.
const meta = document.querySelector('meta[name="color-scheme"]');
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => meta.content === 'dark' || (meta.content !== 'light' && systemDark.matches);

const chain = document.body.appendChild(document.createElement('button'));
chain.className = 'chain';
chain.innerHTML = '<i><i><i><i><i><i><b></b></i></i></i></i></i></i>';
const label = () => chain.setAttribute('aria-label', isDark() ? 'Turn the lights on' : 'Turn the lights off');
label();
systemDark.addEventListener('change', label);

function setScheme(value) { // 'light', 'dark' or null for system
  const apply = () => { meta.content = value ?? 'light dark'; label(); };
  document.startViewTransition ? document.startViewTransition(apply) : apply();
}
addEventListener('storage', (e) => e.key === 'color-scheme' && setScheme(e.newValue));

const swing = () => chain.classList.add('swing');
chain.addEventListener('pointerenter', swing);
chain.addEventListener('animationend', (e) => e.target === chain.querySelector('b').parentNode && chain.classList.remove('swing'));
chain.addEventListener('click', () => {
  const target = isDark() ? 'light' : 'dark';
  const value = target === (systemDark.matches ? 'dark' : 'light') ? null : target;
  try { value ? localStorage.setItem('color-scheme', value) : localStorage.removeItem('color-scheme'); } catch {}
  chain.classList.add('pulled');
  setTimeout(() => { chain.classList.remove('pulled'); setScheme(value); swing(); }, 170);
});

document.querySelector('.copy').textContent = `© ${new Date().getFullYear()} taylor murphy`;


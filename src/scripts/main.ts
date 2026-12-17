/**
 * The only client-side JavaScript on the site:
 *  1. the day / night shift toggle,
 *  2. a gentle fade-in as sections scroll into view,
 *  3. the "play replay" button on project media,
 *  4. a note for whoever opens the dev tools.
 */

// 1. Theme toggle ---------------------------------------------------------
const root = document.documentElement;
const darkQuery = matchMedia('(prefers-color-scheme: dark)');

function setTheme(theme: 'day' | 'night', persist: boolean) {
  root.dataset.theme = theme;
  if (persist) {
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* private mode: the choice just won't be remembered */
    }
  }
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]')) {
    const night = theme === 'night';
    button.setAttribute('aria-pressed', String(night));
  }
}

for (const button of document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]')) {
  button.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'night' ? 'day' : 'night', true);
  });
}
setTheme(root.dataset.theme === 'night' ? 'night' : 'day', false);

// Follow the system setting live, unless the visitor picked a side.
darkQuery.addEventListener('change', (event) => {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem('theme');
  } catch {
    /* ignore */
  }
  if (!saved) setTheme(event.matches ? 'night' : 'day', false);
});

// 2. Scroll reveal --------------------------------------------------------
const revealed = document.querySelectorAll<HTMLElement>('[data-reveal]');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  revealed.forEach((el) => observer.observe(el));
} else {
  revealed.forEach((el) => el.classList.add('is-visible'));
}

// 3. Media replay: swap the still for the animation only when asked -------
for (const button of document.querySelectorAll<HTMLButtonElement>('[data-play]')) {
  button.addEventListener('click', () => {
    const figure = button.closest('figure');
    const img = figure?.querySelector<HTMLImageElement>('img');
    if (!figure || !img) return;
    const playing = figure.classList.toggle('is-playing');
    img.src = playing ? button.dataset.play! : button.dataset.poster!;
    button.setAttribute('aria-pressed', String(playing));
    button.querySelector('[data-label]')!.textContent = playing ? 'Stop replay' : 'Play replay';
  });
}

// 4. For the curious -------------------------------------------------------
console.log(
  '%cYou found the back office.',
  'font: 600 15px Georgia, serif; color: #a3452b',
);
console.log(
  'The night shift keeps the lamps low and the logs honest.\n' +
    'Nothing is hidden here except a few unpaid hours of sleep.\n' +
    'The source is open: https://github.com/bslleen/lina-portfolio  — L.',
);

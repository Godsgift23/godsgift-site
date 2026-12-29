// Enables the collapsible menu only when JavaScript is running
document.documentElement.classList.add('js');

const toggle = document.querySelector('.toggle');
const menu = document.querySelector('.menu');

const setMenu = (open) => {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
};

toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); toggle.focus(); }
});

document.querySelector('#year').textContent = new Date().getFullYear();

// Contact form: Formspree if set up, otherwise open the visitor's email app
const form = document.querySelector('.form');
const status = form.querySelector('.status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(form);

  if (form.action.includes('YOUR_FORM_ID')) {
    const subject = encodeURIComponent(`Website message from ${data.get('name')}`);
    const body = encodeURIComponent(`${data.get('message')}\n\nReply to: ${data.get('email')}`);
    window.location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${body}`;
    status.textContent = 'Opening your email app. Press send there to finish.';
    return;
  }

  status.textContent = 'Sending…';
  try {
    const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error();
    form.reset();
    status.textContent = 'Message sent. Thank you!';
  } catch {
    status.textContent = 'Message not sent. Please try again.';
  }
});

(() => {
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    }));
  }

  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (form && feedback) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) {
        feedback.textContent = 'Please complete all fields with valid information.';
        feedback.classList.add('error');
        return;
      }
      const data = new FormData(form);
      const name = String(data.get('name')).trim();
      const email = String(data.get('email')).trim();
      const subject = String(data.get('subject')).trim();
      const message = String(data.get('message')).trim();
      if (name.length < 2 || subject.length < 3 || message.length < 10 ||
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.textContent = 'Please check your name, email, subject and message.';
        feedback.classList.add('error');
        return;
      }
      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailto = `mailto:rj2006ha@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      feedback.classList.remove('error');
      feedback.textContent = 'Opening your email application. The message will only be sent after you review and send it there.';
      window.location.href = mailto;
    });
  }
})();
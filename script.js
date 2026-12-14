const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }));
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const form = document.getElementById('enquiry-form');
const status = document.getElementById('form-status');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = encodeURIComponent('Project enquiry — Sodium Design');
    const body = encodeURIComponent(
      'Hello Sodium Design,\n\n' +
      'Name: ' + data.get('name') + '\n' +
      'Email: ' + data.get('email') + '\n' +
      'Service: ' + data.get('service') + '\n\n' +
      'Project details:\n' + (data.get('brief') || 'Not provided') + '\n\n' +
      'Sent from the Sodium Design website.'
    );
    if (status) status.textContent = 'Your email app should open with the enquiry ready to send.';
    window.location.href = 'mailto:vishalatulsingh123@gmail.com?subject=' + subject + '&body=' + body;
  });
}
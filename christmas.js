(function () {
  if (document.body.classList.contains('christmas-theme')) return;

  document.body.classList.add('christmas-theme');

  const banner = document.createElement('div');
  banner.className = 'christmas-banner';
  banner.setAttribute('aria-label', 'Décor des fêtes');
  banner.innerHTML = '<span aria-hidden="true">✦</span> Joyeuses fêtes de fin d’année <span aria-hidden="true">✦</span>';

  const header = document.querySelector('header');
  if (header) {
    header.insertAdjacentElement('beforebegin', banner);
  } else {
    document.body.insertBefore(banner, document.body.firstChild);
  }
})();

(() => {
  const config = window.PIA_CONFIG || {};
  const english = document.documentElement.lang.toLowerCase().startsWith('en');
  const email = config.email || 'contato@piasensorial.com';
  const orderHandle = String(config.instagram || 'piasensorial').trim().replace(/^@/, '');
  const directHandle = /^[A-Za-z0-9._]{1,30}$/.test(orderHandle) ? orderHandle : 'piasensorial';
  const linkFor = () => `https://ig.me/m/${directHandle}`;
  document.querySelectorAll('[data-contact]').forEach(a => a.href = linkFor());
  document.querySelectorAll('[data-product]').forEach(a => a.href = linkFor(a.dataset.product));
  const address = document.querySelector('.email');
  address.textContent = email;
  address.href = `mailto:${email}`;
  document.getElementById('ano').textContent = new Date().getFullYear();
  const photoDialog = document.getElementById('foto-ampliada');
  if (photoDialog && typeof photoDialog.showModal === 'function') {
    document.querySelectorAll('.product-photo img').forEach(img => {
      const button = document.createElement('button');
      button.className = 'photo-zoom';
      button.type = 'button';
      const name = img.closest('article').querySelector('h3').textContent;
      button.setAttribute('aria-label', english ? `Enlarge ${name} photo` : `Ampliar foto do ${name}`);
      img.replaceWith(button);
      button.appendChild(img);
      button.addEventListener('click', () => {
        const large = photoDialog.querySelector('img');
        large.src = img.src;
        large.alt = img.alt;
        photoDialog.showModal();
      });
    });
    photoDialog.querySelector('button').addEventListener('click', () => photoDialog.close());
    photoDialog.addEventListener('click', e => { if (e.target === photoDialog) photoDialog.close(); });
  }
  const handle = String(config.instagram || '').trim().replace(/^@/, '');
  if (/^[A-Za-z0-9._]{1,30}$/.test(handle)) {
    document.querySelectorAll('[data-instagram]').forEach(a => {
      a.href = `https://www.instagram.com/${handle}/`;
      a.textContent = english ? `Follow @${handle}` : `Acompanhe @${handle}`;
      a.hidden = false;
    });
  }
  const video = document.getElementById('brand-video');
  const placeholder = document.getElementById('video-placeholder');
  if (config.videoSrc) {
    video.src = config.videoSrc;
    video.hidden = false;
    placeholder.hidden = true;
    video.addEventListener('error', () => {
      video.hidden = true;
      placeholder.hidden = false;
      placeholder.querySelector('span').textContent = english ? 'The video is currently unavailable.' : 'O vídeo não está disponível neste momento.';
    });
  } else if (config.videoEmbed) {
    try {
      const url = new URL(config.videoEmbed);
      const hosts = ['www.youtube-nocookie.com', 'www.youtube.com', 'player.vimeo.com'];
      if (url.protocol !== 'https:' || !hosts.includes(url.hostname)) return;
      const container = document.getElementById('embed-video');
      const frame = document.createElement('iframe');
      frame.src = url.href;
      frame.title = english ? 'Introducing Piá Sensorial' : 'Apresentação da Piá Sensorial';
      frame.loading = 'lazy';
      frame.allow = 'encrypted-media; fullscreen; picture-in-picture';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      container.appendChild(frame);
      container.hidden = false;
      placeholder.hidden = true;
    } catch { /* Mantém o espaço de vídeo sem player quebrado. */ }
  }
})();

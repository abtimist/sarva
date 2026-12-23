// Sarva: opening screen and presentation mode (teacher display only)
(() => {
  const words = [['Hello','English'],['नमस्ते','हिन्दी'],['வணக்கம்','தமிழ்'],['ನಮಸ್ಕಾರ','ಕನ್ನಡ'],['నమస్కారం','తెలుగు'],['നമസ്കാരം','മലയാളം']];

  let seen = false;
  try { seen = sessionStorage.getItem('sarvaIntro'); } catch (e) {}
  if (!seen) {
    const intro = document.createElement('div');
    intro.id = 'intro';
    intro.innerHTML = '<div id="intro-word" aria-hidden="true"></div><div id="intro-lang"></div><h1>Sarva</h1><p>One teacher’s voice, in every student’s language.</p><button type="button">Enter classroom</button>';
    document.body.appendChild(intro);
    const word = intro.querySelector('#intro-word');
    let i = 0;
    const next = () => {
      const [text, lang] = words[i++ % words.length];
      word.textContent = text;
      intro.querySelector('#intro-lang').textContent = lang;
      word.classList.remove('in');
      void word.offsetWidth; // restart the animation
      word.classList.add('in');
    };
    next();
    const timer = setInterval(next, 1600);
    const button = intro.querySelector('button');
    button.focus();
    button.onclick = () => {
      clearInterval(timer);
      try { sessionStorage.setItem('sarvaIntro', '1'); } catch (e) {}
      intro.classList.add('gone');
      setTimeout(() => intro.remove(), 600);
    };
  }

  const btn = document.createElement('button');
  btn.id = 'present-btn';
  btn.type = 'button';
  const set = on => {
    document.body.classList.toggle('present', on);
    btn.textContent = on ? 'Exit presentation' : 'Present';
    setTimeout(() => window.dispatchEvent(new Event('resize')), 200);
  };
  const toggle = () => {
    const on = !document.body.classList.contains('present');
    set(on);
    if (on) document.documentElement.requestFullscreen?.().catch(() => {});
    else if (document.fullscreenElement) document.exitFullscreen();
  };
  btn.onclick = toggle;
  set(false);
  document.getElementById('controls').appendChild(btn);
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) set(false); });
  document.addEventListener('keydown', e => {
    if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest('input, textarea')) toggle();
  });
})();

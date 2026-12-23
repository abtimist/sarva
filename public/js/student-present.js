// Sarva: student welcome screen and full-screen reading view
(() => {
  let seen = false;
  try { seen = sessionStorage.getItem('sarvaStudentIntro'); } catch (e) {}
  if (!seen) {
    const intro = document.createElement('div');
    intro.id = 'intro';
    intro.innerHTML = '<div id="intro-word" aria-hidden="true"></div><h1>Welcome to Sarva</h1><p>Choose the language you want to read in.</p><div id="intro-langs"></div>';
    document.body.appendChild(intro);

    const words = ['Hello', 'नमस्ते', 'வணக்கம்', 'ನಮಸ್ಕಾರ', 'నమస్కారం', 'നമസ്കാരം'];
    const word = intro.querySelector('#intro-word');
    let i = 0;
    const next = () => {
      word.textContent = words[i++ % words.length];
      word.classList.remove('in');
      void word.offsetWidth; // restart the animation
      word.classList.add('in');
    };
    next();
    const timer = setInterval(next, 1600);

    document.querySelectorAll('#lang-picker .lang-btn').forEach(source => {
      const choice = document.createElement('button');
      choice.type = 'button';
      choice.textContent = source.textContent;
      if (source.classList.contains('active')) choice.className = 'chosen';
      choice.onclick = () => {
        source.click();
        clearInterval(timer);
        try { sessionStorage.setItem('sarvaStudentIntro', '1'); } catch (e) {}
        intro.classList.add('gone');
        setTimeout(() => intro.remove(), 600);
      };
      intro.querySelector('#intro-langs').appendChild(choice);
    });
  }

  const btn = document.createElement('button');
  btn.id = 'full-btn';
  btn.type = 'button';
  const set = on => {
    document.body.classList.toggle('reading', on);
    btn.textContent = on ? 'Exit full screen' : 'Full screen';
  };
  btn.onclick = () => {
    const on = !document.body.classList.contains('reading');
    set(on);
    // Some phones have no full-screen support; the reading view still applies
    if (on) document.documentElement.requestFullscreen?.()?.catch(() => {});
    else if (document.fullscreenElement) document.exitFullscreen();
  };
  set(false);
  document.body.appendChild(btn);
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) set(false); });
})();

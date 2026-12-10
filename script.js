(() => {
  const $ = s => document.querySelector(s);
  const screens = [...document.querySelectorAll('.screen')];
  const dots = $('#dots'), fx = $('#fx'), song = $('#song');
  let cur = 0, blown = false, party = null;

  // background stars & hearts
  const bg = $('#bg');
  for (let i = 0; i < 45; i++) {
    const s = document.createElement('i'); s.className = 'tw';
    s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*3}s`;
    bg.appendChild(s);
  }
  const bits = ['💜','✨','⭐','💗','🤍'];
  setInterval(() => {
    const e = document.createElement('span'); e.className = 'fl-el';
    e.textContent = bits[Math.floor(Math.random()*bits.length)];
    e.style.cssText = `left:${Math.random()*100}%;font-size:${12+Math.random()*18}px;animation-duration:${9+Math.random()*8}s`;
    bg.appendChild(e); setTimeout(() => e.remove(), 17000);
  }, 900);

  // nav
  screens.forEach((s, i) => { const d = document.createElement('i'); d.title = s.dataset.title; d.onclick = () => go(i); dots.appendChild(d); });
  function go(n) {
    cur = Math.max(0, Math.min(screens.length - 1, n));
    screens.forEach((s, i) => s.classList.toggle('on', i === cur));
    [...dots.children].forEach((d, i) => d.classList.toggle('on', i === cur));
    $('#back').disabled = cur === 0; $('#next').disabled = cur === screens.length - 1;
    if (cur !== screens.length - 1) stopParty(); else if (blown) startParty();
  }
  $('#back').onclick = () => go(cur - 1);
  $('#next').onclick = () => go(cur + 1);
  addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); });
  let sx = null;
  addEventListener('touchstart', e => sx = e.touches[0].clientX, {passive:true});
  addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 70) go(cur + (dx < 0 ? 1 : -1)); sx = null; });

  // music
  function setMusic(on) { document.body.classList.toggle('playing', on); $('#mlabel').textContent = on ? 'Pause song' : 'Play song'; }
  function playSong() { song.play().then(() => setMusic(true)).catch(() => setMusic(false)); }
  $('#music').onclick = () => song.paused ? playSong() : (song.pause(), setMusic(false));
  $('#open').onclick = () => { playSong(); go(1); };

  // photo placeholders
  document.querySelectorAll('.ph img').forEach(img => {
    const fail = () => img.parentNode.classList.add('missing');
    img.addEventListener('error', fail);
    if (img.complete && !img.naturalWidth) fail();
  });

  // letter
  $('#openLetter').onclick = e => {
    e.target.classList.add('hide'); $('#env').classList.add('open');
    setTimeout(() => $('#env').classList.add('gone'), 1100);
    setTimeout(() => { $('#lt').classList.add('hide'); $('#letter').classList.add('show'); }, 1500);
  };

  // cake
  const colors = ['#ff9ad5','#c9b6ff','#ffe29a','#9be7ff','#b6ffcf','#fff'];
  const wishes = ['Smile always','Dream big','Success','Stay blessed','Shine on','Happy Birthday','Be confident','Joy'];
  const rnd = (a, b) => a + Math.random() * (b - a);
  function balloon() {
    const b = document.createElement('div'); b.className = 'b';
    b.textContent = wishes[Math.floor(Math.random()*wishes.length)];
    b.style.cssText = `left:${rnd(2,90)}%;background:${colors[Math.floor(Math.random()*5)]};--d:${rnd(8,13)}s;--x:${rnd(-40,40)}px;--r:${rnd(-12,12)}deg`;
    fx.appendChild(b); setTimeout(() => b.remove(), 13500);
  }
  function floaty() {
    const e = document.createElement('span'); e.className = 'e';
    e.textContent = ['💜','⭐','✨','💖','🎉'][Math.floor(Math.random()*5)];
    e.style.cssText = `left:${rnd(2,95)}%;--d:${rnd(6,10)}s;--x:0;--r:0deg`;
    fx.appendChild(e); setTimeout(() => e.remove(), 10500);
  }
  function confetti(n) {
    for (let i = 0; i < n; i++) {
      const c = document.createElement('i'); c.className = 'cf';
      c.style.cssText = `left:${rnd(0,100)}%;background:${colors[Math.floor(Math.random()*6)]};--d:${rnd(3,6)}s;--x:${rnd(-80,80)}px;animation-delay:${rnd(0,1.5)}s`;
      fx.appendChild(c); setTimeout(() => c.remove(), 8000);
    }
  }
  function startParty() {
    if (party) return;
    party = setInterval(() => { balloon(); floaty(); if (Math.random() < .3) confetti(14); }, 650);
  }
  function stopParty() { clearInterval(party); party = null; fx.innerHTML = ''; }
  $('#blow').onclick = e => {
    if (blown) return; blown = true;
    $('#cake').classList.add('out'); e.target.classList.add('hide');
    setTimeout(() => {
      $('#ct').classList.add('hide'); $('#final').classList.add('show');
      confetti(120); for (let i = 0; i < 6; i++) setTimeout(balloon, i * 250); startParty();
    }, 1000);
  };

  go(0);
})();

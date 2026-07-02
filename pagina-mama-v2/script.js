/* =============== CONFIGURA AQUÍ =============== */
  const PASSWORD = "Feliz dia mami"; // <-- cambia esto por la contraseña que quieras (no distingue mayúsculas)

  const LETTER_PARAGRAPHS = [
    "Mamita hermosa, hoy quiero aprovechar este momento para decirte lo mucho que te amo y lo agradecido que estoy por todo lo que has hecho por mí. No hay palabras suficientes para expresar la gratitud que siento por tener una madre tan increíble como tú.",
    "Hay sentimientos que son tan grandes que las palabras se quedan cortas, pero hoy quería abrir mi corazón e intentar decirte, aunque sea un poquito, todo lo que significas para mí.",
    "Gracias por cada noche en la que sacrificaste tu descanso para cuidar de mí, por cada abrazo que me dio fuerzas cuando más lo necesitaba, por cada consejo, por cada sonrisa y por estar a mi lado incluso cuando yo no encontraba la manera de pedir ayuda. Gracias por quererme en mis mejores momentos, pero sobre todo por hacerlo también en aquellos días en los que ni yo mismo sabía cómo estar bien.",
    "Quiero que sepas que cada paso que doy lleva un pedacito de ti. Todo lo bueno que hay en mí tiene algo de tu amor, de tu paciencia y de todo lo que has hecho por verme feliz. Eres mi refugio, mi ejemplo y el regalo más hermoso que la vida me pudo dar.",
    "Hoy quiero que sientas todo mi amor y mi gratitud, aunque sé que no hay palabras suficientes para expresar lo que siento. Gracias por ser mi mamá, mi amiga y mi guía. Te amo con todo mi corazón.",
    "En esta fecha tan especial solo quiero recordarte cuánto te amo y lo inmensamente agradecido que estoy por tenerte como mi mamá. No existe distancia, tiempo ni circunstancia que pueda cambiar el amor tan profundo que siento por ti.",
    "Feliz día, mami. Te amo con todo mi corazón, hoy, siempre y para toda la vida. ❤️"
    
  ];

  const QUOTES = [
    "Mami, hay días en que solo quiero llamarte para contarte cualquier cosa, y sigues siendo la primera persona en la que pienso.",
    "No sé en qué momento dejé de notar todo lo que hacías por mí en silencio, pero hoy sí lo veo, y no tengo cómo agradecerte.",
    "Cada vez que como algo rico me acuerdo de tu comida, y cada vez que necesito un abrazo, sigo pensando en el tuyo.",
    "Fuiste tú la que estuvo ahí cuando nadie más estaba, la que aguantó mis peores días sin soltarme nunca.",
    "A veces no te digo cuánto admiro todo lo que has logrado y la fuerza que tienes, pero lo pienso todo el tiempo.",
    "Contigo aprendí lo que es el amor de verdad, ese que no se cansa ni se rinde.",
    "Ojalá algún día pueda devolverte, aunque sea un poquito, de todo lo que me has dado sin pedir nada a cambio.",
    "Eres mi persona favorita en este mundo, mami, y eso nunca va a cambiar.",
    "Pase lo que pase, siempre vas a tener un lugar seguro en mí, tal como tú siempre lo fuiste para mí.",
    "Gracias por cada 'todo va a estar bien' que me dijiste, aunque tú también estuvieras asustada."
  ];

  /* =============== CARTA =============== */
  const letterEl = document.getElementById('letter-text');
  LETTER_PARAGRAPHS.forEach(paragraph=>{
    const p = document.createElement('p');
    p.textContent = paragraph;
    letterEl.appendChild(p);
  });

  /* =============== PÉTALOS DE FONDO =============== */
  const petalEmojis = ["🌸","🌷","💮","🌺","♡"];
  const petalsContainer = document.getElementById('petals');
  for(let i=0;i<18;i++){
    const p = document.createElement('div');
    p.className = 'petal';
    p.textContent = petalEmojis[Math.floor(Math.random()*petalEmojis.length)];
    p.style.left = Math.random()*100 + 'vw';
    p.style.animationDuration = (10 + Math.random()*10) + 's';
    p.style.animationDelay = (Math.random()*10) + 's';
    p.style.fontSize = (14 + Math.random()*14) + 'px';
    petalsContainer.appendChild(p);
  }

  /* =============== RENDER FRASES =============== */
  const quotesWrap = document.getElementById('quotes-wrap');
  QUOTES.forEach(q=>{
    const card = document.createElement('div');
    card.className = 'quote-card';
    card.innerHTML = `<div class="quote-text">${q}</div>`;
    quotesWrap.appendChild(card);
  });

  /* =============== MÚSICA =============== */
  const music = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-toggle');
  let musicPlaying = false;

  function playMusic(){
    music.play().then(()=>{
      musicPlaying = true;
      musicBtn.classList.add('playing');
      musicBtn.textContent = '🎵';
    }).catch(()=>{ /* el navegador bloqueó el autoplay, se necesita un clic */ });
  }

  musicBtn.addEventListener('click', ()=>{
    if(musicPlaying){
      music.pause();
      musicPlaying = false;
      musicBtn.classList.remove('playing');
      musicBtn.textContent = '🔇';
    } else {
      playMusic();
    }
  });

  /* Los navegadores no permiten reproducir sonido automáticamente sin que
     la persona toque la pantalla primero (es una regla de seguridad de
     Chrome, Safari, etc). Por eso la música arranca apenas ella hace el
     primer clic, toque o tecla en la página, aunque sea para escribir la
     contraseña — así se siente como si sonara "desde que aparece". */
  function startMusicOnFirstInteraction(){
    if(!musicPlaying) playMusic();
    document.removeEventListener('click', startMusicOnFirstInteraction);
    document.removeEventListener('keydown', startMusicOnFirstInteraction);
    document.removeEventListener('touchstart', startMusicOnFirstInteraction);
  }
  document.addEventListener('click', startMusicOnFirstInteraction);
  document.addEventListener('keydown', startMusicOnFirstInteraction);
  document.addEventListener('touchstart', startMusicOnFirstInteraction);

  /* =============== CONTRASEÑA =============== */
  const gate = document.getElementById('gate');
  const gateCard = document.getElementById('gate-card');
  const pwInput = document.getElementById('pw-input');
  const pwBtn = document.getElementById('pw-btn');
  const pwError = document.getElementById('pw-error');
  const reveal = document.getElementById('reveal');
  const continueBtn = document.getElementById('continue-btn');
  const main = document.getElementById('main');

  function tryUnlock(){
    const val = pwInput.value.trim().toUpperCase();
    if(val === PASSWORD.toUpperCase() && val.length > 0){
      gate.classList.remove('active');
      reveal.classList.add('active');
      playMusic();
      launchConfetti(document.body, 40);
    } else {
      pwError.textContent = "Esa no es la contraseña correcta, inténtalo de nuevo 💗";
      gateCard.classList.remove('shake');
      void gateCard.offsetWidth;
      gateCard.classList.add('shake');
    }
  }

  pwBtn.addEventListener('click', tryUnlock);
  pwInput.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') tryUnlock(); });

  continueBtn.addEventListener('click', ()=>{
    reveal.classList.remove('active');
    main.classList.add('active');
    window.scrollTo(0,0);
  });

  /* =============== BOTÓN SORPRESA =============== */
  const surpriseBtn = document.getElementById('surprise-btn');
  const surpriseResult = document.getElementById('surprise-result');
  const surpriseZone = document.getElementById('surprise-zone');

  surpriseBtn.addEventListener('click', ()=>{
    surpriseResult.classList.add('active');
    surpriseBtn.style.display = 'none';
    launchConfetti(surpriseZone, 50);
  });

  /* =============== CONFETI =============== */
  function launchConfetti(container, amount){
    const colors = ['#B3324D','#C9922E','#F3C6C6','#E9C989','#fff'];
    for(let i=0;i<amount;i++){
      const c = document.createElement('div');
      c.className = 'confetti-piece';
      c.style.left = Math.random()*100 + '%';
      c.style.background = colors[Math.floor(Math.random()*colors.length)];
      c.style.animationDelay = (Math.random()*0.6) + 's';
      c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      container.appendChild(c);
      setTimeout(()=>c.remove(), 3600);
    }
  }

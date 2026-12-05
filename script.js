/*
  SAM QUEST - Personaliza aquí tus sorpresas.
  Cambia ADVENT_YEAR si quieres usar otro diciembre.
  Los archivos multimedia se guardan dentro de la carpeta assets.
*/
const ADVENT_YEAR = new Date().getFullYear();
const STORAGE_KEY = `samQuestCompleted-${ADVENT_YEAR}`;

const surprises = [
  { type:"letter", icon:"💌", label:"Carta", title:"El inicio de nuestra aventura", text:"Giyu, hoy comienza esta pequeña aventura que preparé para ti. Quiero que cada día encuentres un motivo para sonreír y recuerdes cuánto te amo. Gracias por ser parte de mi historia. Esta es solo la primera de 24 sorpresas. 🤎" },
  { type:"photo", icon:"📸", label:"Recuerdo", title:"Un recuerdo que guardo", text:"Esta foto me recuerda lo bonito que es compartir momentos contigo. Cambia la imagen de ejemplo por una fotografía nuestra.", image:"assets/photos/foto_1.jpg" },
  { type:"memory", icon:"🧠", label:"Memoria", title:"Misión de memoria: encuentra las parejas", text:"Encuentra las 4 parejas para desbloquear esta misión. ¡Concéntrate, Sam! 💗" },
  { type:"coupon", icon:"🎟️", label:"Cupón", title:"Cupón desbloqueado", coupon:"VALE POR UNA CITA", text:"Una cita planeada por mí. Tú solo debes elegir tu mejor outfit y disfrutar." },
  { type:"music", icon:"🎵", label:"Canción", title:"THE DRIVER", artist:"Måneskin", album:"RUSH! (ARE U COMING?)", year:"2023", cover:"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/bc/15/2f/bc152fe9-c3dc-9321-d284-c08d0be7ae4f/196871505987.jpg/1000x1000bb.jpg", text:"Esta canción forma parte de nuestra banda sonora. Escúchala con calma: la preparé especialmente para ti. ♥", audio:"assets/music/cancion_1.m4a", lyrics:"Hot like summer\nGive me eyes, then twist the knife\nPut me under your spell, then hide the crime\nBare your soul 'til it's naked\nBite my lip 'til you break it\nSteal my heart, get it wasted\nDon't do it slow\nIf you gonna set fire to the night\nBaby, let me be the lighter\nIf you're already high and you wanna fly\nI'll be the hit that takes you higher\nIf you wanna love when you touch the sky\nYou can be my midnight rider\nIf there's nowhere to go when you wanna go wild\nI wanna be the driver\nMake me helpless\nTie me down and use your rope\nMade of velvet\nThen turn the lights down low\nBare your soul 'til it's naked\nBite my lip 'til you break it\nSteal my heart, get it wasted\nDon't do it slow\nIf you gonna set fire to the night\nBaby, let me be the lighter\nIf you're already high and you wanna fly\nI'll be the hit that takes you higher\nIf you wanna love when you touch the sky\nYou can be my midnight rider\nIf there's nowhere to go when you wanna go wild\nI wanna be the driver\nIf you're gonna set fire to the night\nBaby, let me be the lighter\nIf you're already high and you wanna fly\nI'll be the hit that takes you higher\nIf you wanna love when you touch the sky\nYou can be my midnight rider\nIf there's nowhere to go when you wanna go wild\nI wanna be the driver" },
  { type:"letter", icon:"💗", label:"Mensaje", title:"5 cosas que amo de ti", text:"1. Tu forma de hacerme reír.\n2. La manera en que me miras.\n3. Tus abrazos.\n4. Tu compañía incluso en los días difíciles.\n5. Que seas tú, así de especial." },
  { type:"photo", icon:"🌟", label:"Foto", title:"Mi persona favorita", text:"Una imagen vale más que mil palabras. Aquí va otra de nuestras aventuras.", image:"assets/photos/foto_2.jpg" },
  { type:"coupon", icon:"🍿", label:"Cupón", title:"Noche de película", coupon:"VALE POR UNA NOCHE DE CINE", text:"Película elegida por ti, snacks ricos y abrazos ilimitados." },
  { type:"guess", icon:"🔢", label:"Adivina", title:"Adivina el número secreto", text:"Estoy pensando en un número del 1 al 20. Tienes 5 intentos para descubrirlo. ¡Buena suerte!" },
  { type:"letter", icon:"🫶", label:"Carta", title:"Cuando tengas un día difícil", text:"Si hoy no fue tu mejor día, quiero recordarte que no tienes que poder con todo siempre. Estoy orgullosa de ti, creo en ti y aquí tienes un abrazo enorme, aunque sea a través de esta pantalla." },
  { type:"video", icon:"🎬", label:"Video", title:"Un pedacito de nosotros", text:"Preparé este video para que puedas volver a ver algunos momentos especiales.", video:"assets/videos/video_1.mp4" },
  { type:"coupon", icon:"💆", label:"Cupón", title:"Pausa y mimos", coupon:"VALE POR UN MASAJE Y MIMOS", text:"Canjeable por un masaje relajante y todo el cariño del mundo." },
  { type:"photo", icon:"🖼️", label:"Recuerdo", title:"Un instante especial", text:"Este momento merece estar en nuestro pequeño museo de recuerdos.", image:"assets/photos/foto_3.jpg" },
  { type:"music", icon:"🎵", label:"Canción", title:"FIAMORE", artist:"Lit Killah", album:"FIAMORE", year:"2025", cover:"https://static.qobuz.com/images/covers/3a/au/oxfl0mddqau3a_600.jpg", text:"Esta canción forma parte de nuestra banda sonora. Escúchala con calma: la preparé especialmente para ti. ♥", audio:"assets/music/cancion_2.m4a", lyrics:"Te ves tan linda durmiendo\nNo quiero irme de tu lado\nQuiero acercarme a tu oído y decirte que te amo\nMe encantaría que sea eterno\nQuiero tenerte de frente\nQuiero que seas lo primero que veo al despertar\nTú-uh-uh, uh-uh-uh, uh, uh\nUh-uh-uh, uh-uh-uh, uh, uh\nUh-uh-uh, uh-uh-uh, uh-uh\nUh-uh-uh, uh, uh-uh, uh\nA veces el trabajo te tiene tan ocupada\nQue el último beso que nos dimo fue a las apurada'\nY aun así hiciste que arranque con más gana'\nTenía un par de días malo' y me cambiaste la semana\nYa que para mí es difícil dar cariño en público\nTe escribí esta canción para que sepas que lo único\nQue me hace mejorar es todo lo que me enseñaste\nCalma mi ansiedad tan solo poder escucharte\nVi mi futuro en tus ojos cuando te conocí\nSabés que pelearía con cualquiera si fuera por ti\nCon tu calor me derretí\nCambiaste de color los días que creía que eran grises\nQue lo sientes, me gusta que seas tan diferente\nQue todavía te rías de los mismos chistes de siempre\n¿Qué sientes? Sé que tus ojos no mienten\nTe diría más cosas, pero no quiero que te despiertes\nPorque tú te ves tan linda durmiendo\nNo quiero irme de tu lado\nQuiero acercarme a tu oído y decirte que te amo\nMe encantaría que sea eterno\nQuiero tenerte de frente\nQuiero que seas lo primero que veo al despertar\nTú-uh-uh, uh-uh-uh, uh, uh\nUh-uh-uh, uh-uh-uh, uh, uh\nUh-uh-uh, uh-uh-uh, uh, uh\nUh-uh-uh, uh, uh-uh, uh\nTú-uh-uh, uh-uh-uh, uh, uh\nUh-uh-uh, uh-uh-uh, uh, uh\nUh-uh-uh, uh-uh-uh, uh, uh\nUh-uh-uh, uh, uh-uh, uh" },
  { type:"rps", icon:"✊", label:"Piedra, papel o tijera", title:"Duelo gamer: piedra, papel o tijera", text:"¡Desafía a la computadora! Consigue 3 victorias para ganar esta misión. 💗" },
  { type:"letter", icon:"✨", label:"Mensaje", title:"Admiro mucho de ti...", text:"Admiro tu manera de seguir adelante, tus ideas, tu esencia y todas esas pequeñas cosas que te hacen ser Sam. Nunca olvides lo valioso que eres." },
  { type:"coupon", icon:"🍳", label:"Cupón", title:"Comida especial", coupon:"VALE PARA PREPARAR LO QUE DESEES JUNTOS", text:"Un alimento preparado con amor para mejorar un día." },
  { type:"photo", icon:"📷", label:"Foto", title:"Otro recuerdo para guardar", text:"Porque cualquier día contigo puede convertirse en uno de mis favoritos.", image:"assets/photos/foto_4.jpg" },
  { type:"game", icon:"🧩", label:"Reto", title:"Reto de pareja", question:"Elige nuestra próxima aventura:", answers:["Una cita sorpresa","Una tarde de juegos","Una escapada juntos"], correct:-1, success:"¡Todas son respuestas ganadoras! Tenemos que hacerlas realidad." },
  { type:"video", icon:"📹", label:"Video", title:"Un mensaje para ti", text:"Este espacio es para un video grabado especialmente para Sam.", video:"assets/videos/video_2.mp4" },
  { type:"letter", icon:"🤎", label:"Carta", title:"Mi lugar favorito", text:"No importa tanto el lugar, sino con quién lo comparto. Contigo, hasta los momentos más sencillos se vuelven especiales. Gracias por ser mi lugar bonito." },
  { type:"coupon", icon:"🌙", label:"Cupón", title:"Una cita bajo las estrellas", coupon:"VALE POR UNA CITA NOCTURNA", text:"Una salida para conversar, mirar el cielo y disfrutar de estar juntos." },
  { type:"music", icon:"🎵", label:"Canción", title:"90s", artist:"Trueno y Maria Becerra", album:"TURR4ZO", year:"2026", cover:"https://www.turr4zo.com/dist/img/Resortes.png", text:"Esta canción forma parte de nuestra banda sonora. Escúchala con calma: la preparé especialmente para ti. ♥", audio:"assets/music/cancion_3.m4a", lyrics:"Me encantaría a mí volver atrás\nComo en los tiempo' 'e los 90\nPa' nada más, solamente pa' poder bailarte a ti, -i\nEn Buenos Aires, pero en realidad ya no hay nadie aquí, -í\nMami, no sé qué tenés vos, bailas así\nAy, ¿por qué?\nDecime por qué escucho tu voz (uh)\nTe llevó el viento pa' otra parte\nPero hoy voy a ir a buscarte, vos prepárate bien\nEstate ready pa' escaparte\nSi no te dejas, voy a tener que robarte\nYo no voy a rogarte, si soy una arrogante\nQuiero llevarte para la época de ante'\nLas cámaras aparte y se robaba sin guante'\nMe encanta que se lleve el mundo por delante\nAvisale a tu planeta que ahora tiene un visitante, girl\nVoy en un instante, girl\nDame un instante de este mundo tan distante, girl, ja\nMe pide amor, 'tonces lo va a tener\nGuacha, te di mi corazón\nTe llevó el viento pa' otra parte\nPero hoy voy a ir a buscarte, vos prepárate bien\nEstate ready pa' escaparte\nSi no te dejas, voy a tener que robarte\nYo no voy a rogarte si soy una arrogante\nTe pienso una vez má'\nQuiero volver atrás\nDespierta con ella in the morning\nMe piensas pa' ponerte horny (¿Y entonces?)\nSi hace rato que nos conocemo' (uh, uh)\n¿Por qué hoy no nos desconocemo'? (Uh, uh)\nTus ojitos me lo están pidiendo (uh, uh)\nDame un tour privado de ese cuerpo (uh) (mai, mai, mai, mai)\nTe llevó el viento pa' otra parte\nPero hoy voy a ir a buscarte, vos prepárate bien\nEstate ready pa' escaparte\nSi no te dejas, voy a tener que robarte (ey)\nYo no voy a rogarte si soy una arrogante\nComo en los tiempo' 'e los 90\nPa' nada más, solamente pa' poder bailarte a ti, -i\nEn Buenos Aires, pero en realidad ya no hay nadie aquí\nUh, decime por qué\nEscucho tu voz\nAunque no estás ahí\n(Como en los tiempo' 'e los 90)\n(Uh, uh)\n(Guacha, te di mi corazón)" },
  { type:"letter", icon:"🎁", label:"GRAN FINAL", title:"Mi regalo más bonito eres tú", text:"¡Llegaste al último nivel, Sam! 🤎\n\nPreparé estas 24 sorpresas para recordarte lo mucho que significas para mí. No hay videojuego que supere todas las aventuras que todavía nos esperan. Gracias por cada risa, cada abrazo y cada recuerdo.\n\nMi deseo es seguir desbloqueando muchos niveles contigo. Te quiero muchísimo.\n\n¡FELIZ NAVIDAD, MI AMOR! 🤎" }
];

const grid = document.getElementById("calendarGrid");
const modal = document.getElementById("modalBackdrop");
const completed = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
let activeDay = null;
const musicTracks = surprises.filter(item => item.type === "music");
let currentTrackIndex = -1;
const spotifyAudio = document.getElementById("spotifyAudio");
function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  return `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;
}
function updateMusicUI() {
  const play = document.getElementById("spotifyPlay");
  const current = document.getElementById("spotifyCurrent");
  const duration = document.getElementById("spotifyDuration");
  const seek = document.getElementById("spotifySeek");
  if (play) {
    play.textContent = spotifyAudio.paused ? "▶" : "Ⅱ";
    play.setAttribute("aria-label", spotifyAudio.paused ? "Reproducir" : "Pausar");
  }
  if (current) current.textContent = formatTime(spotifyAudio.currentTime);
  if (duration) duration.textContent = formatTime(spotifyAudio.duration);
  if (seek && Number.isFinite(spotifyAudio.duration) && spotifyAudio.duration > 0) {
    seek.value = spotifyAudio.currentTime / spotifyAudio.duration * 100;
  }
  const disc = document.querySelector(".vinyl-disc");
  if (disc) disc.classList.toggle("is-playing", !spotifyAudio.paused);
}
function updateSpotifyTrack(index, autoplay = true) {
  if (!musicTracks.length) return;
  currentTrackIndex = (index + musicTracks.length) % musicTracks.length;
  const track = musicTracks[currentTrackIndex];
  spotifyAudio.pause();
  spotifyAudio.src = track.audio;
  spotifyAudio.load();
  const title = document.getElementById("musicTrackTitle");
  const artist = document.getElementById("musicTrackArtist");
  const lyrics = document.getElementById("musicLyricsText");
  if (title) title.textContent = track.title;
  if (artist) artist.textContent = track.artist || "Artista";
  const cover = document.getElementById("musicCoverImage");
  if (cover) { cover.src = track.cover || ""; cover.alt = `Carátula de ${track.title} - ${track.artist || "Artista"}`; }
  if (lyrics) lyrics.textContent = track.lyrics?.trim() || "Letra no disponible.";
  updateMusicUI();
  if (autoplay) spotifyAudio.play().catch(() => showToast("No se pudo reproducir. Revisa que el archivo de audio exista."));
}
function renderMusicPlayer(item) {
  const content = document.getElementById("modalContent");
  content.innerHTML = `
    <p>${escapeHTML(item.text)}</p>
    <div class="music-player-modal">
      <div class="album-stage" aria-label="Carátula y disco de vinilo">
        <div class="vinyl-disc"><div class="vinyl-label">♥<small>SAM QUEST</small></div></div>
        <div class="album-cover"><img id="musicCoverImage" src="${escapeHTML(item.cover || "")}" alt="Carátula de ${escapeHTML(item.title)} - ${escapeHTML(item.artist || "Artista")}" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.opacity='1'"><div class="album-cover-fallback"><span>♥</span><strong>${escapeHTML(item.title)}</strong><b>${escapeHTML(item.artist || "Artista")}</b><small>${escapeHTML(item.album || "OUR SOUNDTRACK")} · ${escapeHTML(item.year || "")}</small></div></div>
      </div>
      <div class="music-track-heading"><span>NOW PLAYING · DEDICATED TO YOU</span><strong id="musicTrackTitle">${escapeHTML(item.title)}</strong><small id="musicTrackArtist">${escapeHTML(item.artist || "Artista")}</small><small>${escapeHTML(item.album || "")} · ${escapeHTML(item.year || "")} · Para Sam ♥</small></div>
      <div class="music-controls">
        <button id="spotifyPrev" type="button" aria-label="Canción anterior">⏮</button>
        <button class="spotify-play" id="spotifyPlay" type="button" aria-label="Reproducir">▶</button>
        <button id="spotifyNext" type="button" aria-label="Siguiente canción">⏭</button>
      </div>
      <div class="music-timeline"><span id="spotifyCurrent">0:00</span><input id="spotifySeek" type="range" min="0" max="100" value="0" aria-label="Progreso de la canción"><span id="spotifyDuration">0:00</span></div>
      <label class="music-volume">VOLUMEN <input id="spotifyVolume" type="range" min="0" max="1" step="0.01" value="0.8" aria-label="Volumen"></label>
      <button class="lyrics-toggle" id="lyricsToggle" type="button" aria-expanded="false">♡ VER LETRA DE LA CANCIÓN</button>
      <div class="music-lyrics" id="musicLyrics" hidden><p class="lyrics-heading">♪ LETRA</p><div id="musicLyricsText" class="lyrics-text"></div></div>
    </div>`;
  document.getElementById("spotifyPlay").addEventListener("click", () => {
    if (spotifyAudio.paused) spotifyAudio.play().catch(() => showToast("No se pudo reproducir esta canción. Revisa el archivo de audio."));
    else spotifyAudio.pause();
  });
  document.getElementById("spotifyPrev").addEventListener("click", () => updateSpotifyTrack(currentTrackIndex - 1));
  document.getElementById("spotifyNext").addEventListener("click", () => updateSpotifyTrack(currentTrackIndex + 1));
  document.getElementById("spotifySeek").addEventListener("input", event => {
    if (Number.isFinite(spotifyAudio.duration)) spotifyAudio.currentTime = Number(event.target.value) / 100 * spotifyAudio.duration;
  });
  document.getElementById("spotifyVolume").addEventListener("input", event => { spotifyAudio.volume = Number(event.target.value); });
  document.getElementById("lyricsToggle").addEventListener("click", event => {
    const panel = document.getElementById("musicLyrics");
    panel.hidden = !panel.hidden;
    event.currentTarget.setAttribute("aria-expanded", String(!panel.hidden));
    event.currentTarget.textContent = panel.hidden ? "♡ VER LETRA DE LA CANCIÓN" : "♡ OCULTAR LETRA";
  });
  const trackIndex = musicTracks.findIndex(track => track.audio === item.audio);
  updateSpotifyTrack(trackIndex < 0 ? 0 : trackIndex, true);
}
spotifyAudio.addEventListener("play", updateMusicUI);
spotifyAudio.addEventListener("pause", updateMusicUI);
spotifyAudio.addEventListener("timeupdate", updateMusicUI);
spotifyAudio.addEventListener("loadedmetadata", updateMusicUI);
spotifyAudio.addEventListener("ended", () => updateSpotifyTrack(currentTrackIndex + 1));

function isUnlocked(day) {
  return isUnlockedByDate(day);
}
function isUnlockedByDate(day) {
  const today = new Date();
  const unlockDate = new Date(ADVENT_YEAR, 11, day, 0, 0, 0, 0);
  return today >= unlockDate;
}
function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed]));
  updateProgress();
}
function completeMiniGame(day, message) {
  completed.add(day);
  saveProgress();
  const feedback = document.getElementById("miniGameFeedback");
  if (feedback) feedback.textContent = message;
}
function updateProgress() {
  const count = completed.size;
  document.getElementById("progressCount").textContent = `${count}/24`;
  document.getElementById("progressFill").style.width = `${(count / 24) * 100}%`;
}
function renderCalendar() {
  grid.innerHTML = "";
  surprises.forEach((item, index) => {
    const day = index + 1;
    const unlocked = isUnlocked(day);
    const done = completed.has(day);
    const button = document.createElement("button");
    button.className = `day-card ${unlocked ? "is-open" : "is-locked"} ${done ? "is-complete" : ""}`;
    button.type = "button";
    button.disabled = !unlocked;
    button.setAttribute("aria-label", unlocked ? `Abrir misión ${day}: ${item.label}` : `Misión ${day} bloqueada`);
    button.innerHTML = `<span class="day-number">${String(day).padStart(2,"0")}</span>
      <span class="day-state">${done ? "✓" : unlocked ? "✦" : "🔒"}</span>
      <span class="day-icon">${unlocked ? item.icon : "❄️"}</span>
      <span class="day-label">${unlocked ? item.label : "Bloqueado"}</span>`;
    if (unlocked) button.addEventListener("click", () => openSurprise(day));
    grid.appendChild(button);
  });
  updateProgress();
}
function openSurprise(day) {
  const item = surprises[day - 1];
  if (!isUnlocked(day)) return;
  activeDay = day;
  document.getElementById("modalDay").textContent = `MISIÓN ${String(day).padStart(2,"0")}`;
  document.getElementById("modalType").textContent = item.label.toUpperCase();
  document.getElementById("modalIcon").textContent = item.icon;
  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalEyebrow").textContent = day === 24 ? "JEFE FINAL DERROTADO · RECOMPENSA ESPECIAL" : "MISIÓN DESBLOQUEADA";
  const content = document.getElementById("modalContent");
  const actions = document.getElementById("modalActions");
  content.innerHTML = "";
  actions.innerHTML = "";

  if (item.type === "letter") {
    content.innerHTML = `<div class="letter-card">${escapeHTML(item.text)}</div>`;
  } else if (item.type === "photo") {
    content.innerHTML = `<p>${escapeHTML(item.text)}</p><img class="memory-image" src="${item.image}" alt="Recuerdo para Sam" loading="lazy"><div class="media-placeholder" hidden>📷 No se pudo cargar esta fotografía. Revisa la ruta: <strong>${escapeHTML(item.image)}</strong></div>`;
    const photo = content.querySelector(".memory-image");
    photo.addEventListener("error", () => { photo.hidden = true; content.querySelector(".media-placeholder").hidden = false; });
  } else if (item.type === "music") {
    renderMusicPlayer(item);
  } else if (item.type === "video") {
    content.innerHTML = `<p>${escapeHTML(item.text)}</p><div class="media-placeholder"><span class="placeholder-icon">🎬</span><strong>Espacio reservado para tu video</strong><br>Cuando tengas el archivo, guárdalo en <strong>${escapeHTML(item.video)}</strong> y aparecerá aquí.</div><video class="video-player" controls preload="metadata" hidden><source src="${item.video}" type="video/mp4"></video>`;
    const video = content.querySelector(".video-player");
    video.addEventListener("loadedmetadata", () => { video.hidden = false; content.querySelector(".media-placeholder").hidden = true; });
    video.addEventListener("error", () => { video.hidden = true; content.querySelector(".media-placeholder").hidden = false; });
    video.load();
  } else if (item.type === "memory") {
    content.innerHTML = `<p>${escapeHTML(item.text)}</p>
      <div class="mini-game-stats"><span>Movimientos: <strong id="memoryMoves">0</strong></span><span>Parejas: <strong id="memoryPairs">0/4</strong></span></div>
      <div class="memory-board" id="memoryBoard"></div>
      <div class="game-feedback" id="miniGameFeedback" aria-live="polite"></div>`;
    const symbols = ["💗", "🎮", "⭐", "🐻", "💗", "🎮", "⭐", "🐻"];
    const deck = symbols.sort(() => Math.random() - 0.5);
    const board = content.querySelector("#memoryBoard");
    let firstCard = null, lockBoard = false, moves = 0, pairs = 0;
    deck.forEach((symbol, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "memory-card";
      card.textContent = "?";
      card.setAttribute("aria-label", "Carta oculta");
      card.dataset.symbol = symbol;
      card.dataset.index = index;
      card.addEventListener("click", () => {
        if (lockBoard || card.classList.contains("flipped") || card.classList.contains("matched")) return;
        card.textContent = symbol;
        card.classList.add("flipped");
        card.setAttribute("aria-label", symbol);
        if (!firstCard) { firstCard = card; return; }
        moves++;
        content.querySelector("#memoryMoves").textContent = moves;
        if (firstCard.dataset.symbol === symbol) {
          firstCard.classList.add("matched");
          card.classList.add("matched");
          pairs++;
          content.querySelector("#memoryPairs").textContent = `${pairs}/4`;
          firstCard = null;
          if (pairs === 4) completeMiniGame(day, "¡Memoria completada! Encontraste todas las parejas. ¡Misión superada, Sam! 💗");
        } else {
          lockBoard = true;
          const previous = firstCard;
          firstCard = null;
          window.setTimeout(() => {
            previous.textContent = "?";
            card.textContent = "?";
            previous.classList.remove("flipped");
            card.classList.remove("flipped");
            previous.setAttribute("aria-label", "Carta oculta");
            card.setAttribute("aria-label", "Carta oculta");
            lockBoard = false;
          }, 750);
        }
      });
      board.appendChild(card);
    });
  } else if (item.type === "guess") {
    const secret = Math.floor(Math.random() * 20) + 1;
    let attempts = 5;
    content.innerHTML = `<p>${escapeHTML(item.text)}</p>
      <div class="guess-panel">
        <label for="guessInput">Tu número (1 al 20)</label>
        <div class="guess-controls"><input id="guessInput" type="number" min="1" max="20" placeholder="Escribe aquí"><button class="answer-button" id="guessButton" type="button">PROBAR</button></div>
        <p class="guess-attempts">Intentos restantes: <strong id="guessAttempts">5</strong></p>
      </div>
      <div class="game-feedback" id="miniGameFeedback" aria-live="polite">¡Tú puedes! ✨</div>`;
    const input = content.querySelector("#guessInput");
    const button = content.querySelector("#guessButton");
    const feedback = content.querySelector("#miniGameFeedback");
    const submitGuess = () => {
      const value = Number(input.value);
      if (!input.value || !Number.isInteger(value) || value < 1 || value > 20) {
        feedback.textContent = "Escribe un número entero entre 1 y 20.";
        return;
      }
      attempts--;
      content.querySelector("#guessAttempts").textContent = attempts;
      if (value === secret) {
        feedback.textContent = `¡Lo lograste! El número era ${secret}. ¡Misión superada, Sam! 🎉`;
        input.disabled = true; button.disabled = true;
        completeMiniGame(day, `¡Adivinaste el número ${secret}! Misión superada. 💗`);
      } else if (attempts === 0) {
        feedback.textContent = `¡Se acabaron los intentos! El número era ${secret}. Puedes volver a intentarlo cerrando y abriendo la misión. ♥`;
        input.disabled = true; button.disabled = true;
      } else {
        feedback.textContent = value < secret ? "Pista: el número secreto es MAYOR. ⬆️" : "Pista: el número secreto es MENOR. ⬇️";
        input.value = "";
        input.focus();
      }
    };
    button.addEventListener("click", submitGuess);
    input.addEventListener("keydown", event => { if (event.key === "Enter") submitGuess(); });
  } else if (item.type === "rps") {
    let wins = 0, losses = 0, draws = 0;
    const choices = ["piedra", "papel", "tijera"];
    const emojis = { piedra:"✊", papel:"✋", tijera:"✌️" };
    content.innerHTML = `<p>${escapeHTML(item.text)}</p>
      <div class="rps-choices">
        <button class="rps-button" data-choice="piedra" type="button"><span>✊</span>Piedra</button>
        <button class="rps-button" data-choice="papel" type="button"><span>✋</span>Papel</button>
        <button class="rps-button" data-choice="tijera" type="button"><span>✌️</span>Tijera</button>
      </div>
      <div class="rps-versus"><span id="playerChoice">❔</span><strong>VS</strong><span id="computerChoice">❔</span></div>
      <div class="mini-game-stats rps-score"><span>Victorias: <strong id="rpsWins">0</strong></span><span>Derrotas: <strong id="rpsLosses">0</strong></span><span>Empates: <strong id="rpsDraws">0</strong></span></div>
      <div class="game-feedback" id="miniGameFeedback" aria-live="polite">¡Elige tu jugada!</div>`;
    content.querySelectorAll("[data-choice]").forEach(button => button.addEventListener("click", () => {
      const player = button.dataset.choice;
      const computer = choices[Math.floor(Math.random() * choices.length)];
      content.querySelector("#playerChoice").textContent = emojis[player];
      content.querySelector("#computerChoice").textContent = emojis[computer];
      let result;
      if (player === computer) { draws++; result = "¡Empate! Otra ronda. 🤝"; }
      else if ((player === "piedra" && computer === "tijera") || (player === "papel" && computer === "piedra") || (player === "tijera" && computer === "papel")) {
        wins++; result = "¡Ganaste esta ronda! 🎉";
      } else { losses++; result = "Esta ronda la gana la computadora. ¡Sigue intentando!"; }
      content.querySelector("#rpsWins").textContent = wins;
      content.querySelector("#rpsLosses").textContent = losses;
      content.querySelector("#rpsDraws").textContent = draws;
      content.querySelector("#miniGameFeedback").textContent = result;
      if (wins >= 3) {
        completeMiniGame(day, "¡Ganaste 3 rondas de piedra, papel o tijera! ¡Eres el campeón! 🏆");
        content.querySelectorAll("[data-choice]").forEach(choiceButton => choiceButton.disabled = true);
      }
    }));
  } else if (item.type === "coupon") {
    content.innerHTML = `<div class="coupon"><strong>${escapeHTML(item.coupon)}</strong>${escapeHTML(item.text)}</div>`;
  } else if (item.type === "game") {
    content.innerHTML = `<div class="game-question"><strong>${escapeHTML(item.question)}</strong><div class="answer-row">${item.answers.map((answer, i) => `<button class="answer-button" data-answer="${i}">${escapeHTML(answer)}</button>`).join("")}</div><div class="game-feedback" id="gameFeedback"></div></div>`;
    content.querySelectorAll("[data-answer]").forEach(btn => btn.addEventListener("click", () => {
      const chosen = Number(btn.dataset.answer);
      const feedback = document.getElementById("gameFeedback");
      if (item.correct === -1 || chosen === item.correct) {
        feedback.textContent = item.success;
        completed.add(day); saveProgress();
      } else {
        feedback.textContent = "¡Casi! Inténtalo otra vez, jugador. 💗";
      }
    }));
  }
  if (!["game", "memory", "guess", "rps"].includes(item.type)) {
    const finish = document.createElement("button");
    finish.textContent = completed.has(day) ? "RECOMPENSA VISTA ✓" : "MARCAR COMO DESCUBIERTA ✓";
    finish.addEventListener("click", () => {
      completed.add(day); saveProgress(); finish.textContent = "RECOMPENSA VISTA ✓"; showToast("¡Misión guardada en tu aventura! ♥");
    });
    actions.appendChild(finish);
  }
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[char]));
}
function closeModal() {
  if (!spotifyAudio.paused) spotifyAudio.pause();
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  activeDay = null;
}
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message; toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2300);
}
document.getElementById("closeModal").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && modal.classList.contains("show")) closeModal(); });
document.getElementById("startButton").addEventListener("click", () => {
  document.getElementById("calendar").scrollIntoView({ behavior: "smooth" });
  showToast("¡Que comience la aventura, Sam! 🎮");
});
renderCalendar();

spotifyAudio.volume = 0.8;

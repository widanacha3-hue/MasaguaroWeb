// Menú y pie de página de todo el sitio. Para agregar una página, añade aquí su línea.
// menu: true la muestra arriba; grupo: 'Nombre' la mete en ese submenú. Todas aparecen en el pie de página.
const PAGINAS = [
  { archivo: 'index.html',              nombre: 'Inicio',                 menu: true },
  { archivo: 'proyecto.html',           nombre: 'El proyecto Masaguaro',  grupo: 'Proyecto' },
  { archivo: 'masaguarovota.html',      nombre: 'MasaguaroVota',          grupo: 'Proyecto' },
  { archivo: 'masaguarofest.html',      nombre: 'MasaguaroFest',          grupo: 'Proyecto' },
  { archivo: 'mini-proyectos.html',     nombre: 'Mini proyectos' },
  { archivo: 'historia.html',           nombre: 'Historia',               menu: true },
  { archivo: 'historia-detallada.html', nombre: 'Historia detallada' },
  { archivo: 'equipo.html',             nombre: 'Equipo',                 menu: true },
  { archivo: 'voces.html',              nombre: 'Voces del Llano',        menu: true },
  { archivo: 'galeria.html',            nombre: 'Galería',                menu: true },
  { archivo: 'replicar.html',           nombre: 'Llevarlo a otro colegio' },
  { archivo: 'contacto.html',           nombre: 'Contacto',               menu: true },
];
{
  const actual = location.pathname.split('/').pop() || 'index.html';
  const enlace = p =>
    `<a href="${p.archivo}"${p.archivo === actual ? ' aria-current="page"' : ''}>${p.nombre}</a>`;
  // Cada submenú se dibuja una vez, en el lugar de su primera página.
  const menu = PAGINAS.map((p, i) => {
    if (p.menu) return enlace(p);
    if (!p.grupo || PAGINAS.findIndex(q => q.grupo === p.grupo) !== i) return '';
    return `<details><summary>${p.grupo}</summary><div>${PAGINAS.filter(q => q.grupo === p.grupo).map(enlace).join('')}</div></details>`;
  }).join('');

  document.currentScript.insertAdjacentHTML('afterend', `<header>
    <a class="marca" href="index.html"><img src="logo.png" alt="" width="52" height="52"><span>Masaguaro <small>Llaneridad con Sentido</small></span></a>
    <button type="button" class="abrir-menu" aria-expanded="false" aria-controls="menu">Menú</button>
    <nav id="menu" aria-label="Principal">${menu}</nav>
  </header>`);

  // En pantallas angostas el menú se abre y se cierra con el botón; el CSS decide cuándo mostrarlo.
  const boton = document.querySelector('.abrir-menu');
  const abrir = si => boton.setAttribute('aria-expanded', si);
  const abierto = () => boton.getAttribute('aria-expanded') === 'true';
  const submenu = () => document.querySelector('#menu details[open]');
  boton.addEventListener('click', () => abrir(!abierto()));
  document.addEventListener('click', e => {
    if (!e.target.closest('header')) abrir(false);
    if (!e.target.closest('#menu details')) submenu()?.removeAttribute('open');
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const sub = submenu();
    if (sub) { sub.open = false; sub.firstElementChild.focus(); }
    else if (abierto()) { abrir(false); boton.focus(); }
  });

  document.addEventListener('DOMContentLoaded', () => document.body.insertAdjacentHTML('beforeend', `<footer>
    <div><strong>Masaguaro, Llaneridad con Sentido</strong><br>Institución Educativa Bonifacio Gutiérrez<br>La Chapa, Hato Corozal, Casanare, Colombia</div>
    <nav aria-label="Pie de página">${PAGINAS.map(enlace).join('')}</nav>
  </footer>`));
}

// Ayudas de lectura (DUA): agrandar la letra y escuchar la página.
{
  const TAMANOS = [100, 115, 130, 150];
  const guardado = () => { try { return Number(localStorage.getItem('letra')) || 0; } catch { return 0; } };
  let nivel = Math.min(guardado(), TAMANOS.length - 1);
  const aplicar = () => {
    // Todo el sitio mide la letra en rem, así que basta con cambiar la de html (106.25 % es la normal).
    document.documentElement.style.fontSize = nivel ? `${106.25 * TAMANOS[nivel] / 100}%` : '';
    document.documentElement.classList.toggle('letra-grande', nivel > 0);
  };
  aplicar();

  document.addEventListener('DOMContentLoaded', () => {
    document.body.insertAdjacentHTML('beforeend', `<details class="ayudas">
      <summary>Ayudas de lectura</summary>
      <div>
        <p id="tamano" role="status"></p>
        <div class="fila"><button type="button" data-letra="-1" aria-label="Letra más pequeña">A−</button><button type="button" data-letra="1" aria-label="Letra más grande">A+</button></div>
        <div class="fila voz"><button type="button" data-voz="leer">Escuchar la página</button><button type="button" data-voz="parar" hidden>Detener</button></div>
      </div>
    </details>`);
    const caja = document.querySelector('.ayudas');
    const [menos, mas] = caja.querySelectorAll('[data-letra]');
    const mostrar = () => {
      caja.querySelector('#tamano').textContent = `Tamaño de letra: ${TAMANOS[nivel]} %`;
      menos.disabled = nivel === 0;
      mas.disabled = nivel === TAMANOS.length - 1;
    };
    mostrar();
    for (const b of [menos, mas]) b.addEventListener('click', () => {
      nivel += Number(b.dataset.letra);
      try { localStorage.setItem('letra', nivel); } catch {}
      aplicar();
      mostrar();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && caja.open) { caja.open = false; caja.firstElementChild.focus(); }
    });

    // Lectura en voz alta con la voz del propio equipo, párrafo por párrafo.
    const voz = window.speechSynthesis;
    if (!voz) { caja.querySelector('.voz').hidden = true; return; }
    const leer = caja.querySelector('[data-voz=leer]'), parar = caja.querySelector('[data-voz=parar]');
    const BLOQUES = 'h1, h2, h3, p, li, dt, dd, legend, label, figcaption';
    let partes = [], i = 0, turno = 0, leyendo = false;
    const marcar = el => {
      document.querySelector('.leyendo')?.classList.remove('leyendo');
      el?.classList.add('leyendo');
    };
    const botones = () => {
      leer.textContent = leyendo ? 'Pausar' : i ? 'Continuar' : 'Escuchar la página';
      parar.hidden = !leyendo && !i;
    };
    const terminar = () => { turno++; leyendo = false; i = 0; voz.cancel(); marcar(); botones(); };
    const seguir = () => {
      if (i >= partes.length) return terminar();
      const mio = ++turno, el = partes[i];
      const frase = new SpeechSynthesisUtterance(el.innerText);
      const voces = voz.getVoices();
      frase.voice = voces.find(v => /^es[-_]CO/i.test(v.lang)) || voces.find(v => /^es/i.test(v.lang)) || null;
      frase.lang = frase.voice?.lang || 'es-CO';
      frase.rate = .95;
      frase.onend = () => { if (mio === turno) { i++; seguir(); } };
      frase.onerror = () => { if (mio === turno) terminar(); };
      marcar(el);
      el.scrollIntoView({ block: 'center' });
      voz.speak(frase);
    };
    leer.addEventListener('click', () => {
      if (leyendo) { turno++; leyendo = false; voz.cancel(); }
      else {
        if (!i) partes = [...document.querySelectorAll('main :is(' + BLOQUES + ')')]
          .filter(el => !el.querySelector(BLOQUES) && el.innerText.trim());
        leyendo = true;
        voz.cancel();
        seguir();
      }
      botones();
    });
    parar.addEventListener('click', terminar);
    addEventListener('pagehide', () => voz.cancel());
  });
}

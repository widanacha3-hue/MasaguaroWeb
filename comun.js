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

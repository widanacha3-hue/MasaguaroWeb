// Menú y pie de página de todo el sitio. Para agregar una página, añade aquí su línea.
// menu: true la muestra arriba; todas aparecen en el pie de página.
const PAGINAS = [
  { archivo: 'index.html',           nombre: 'Inicio',           menu: true },
  { archivo: 'proyecto.html',        nombre: 'El proyecto' },
  { archivo: 'historia.html',        nombre: 'Historia',         menu: true },
  { archivo: 'historia-detallada.html', nombre: 'Historia detallada' },
  { archivo: 'equipo.html',          nombre: 'Equipo',           menu: true },
  { archivo: 'mini-proyectos.html',  nombre: 'Mini proyectos',   menu: true },
  { archivo: 'voces.html',           nombre: 'Voces del Llano',  menu: true },
  { archivo: 'galeria.html',         nombre: 'Galería',          menu: true },
  { archivo: 'replicar.html',        nombre: 'Llevarlo a otro colegio' },
  { archivo: 'contacto.html',        nombre: 'Contacto',         menu: true },
];
{
  const actual = location.pathname.split('/').pop() || 'index.html';
  const enlaces = lista => lista.map(p =>
    `<a href="${p.archivo}"${p.archivo === actual ? ' aria-current="page"' : ''}>${p.nombre}</a>`).join('');

  document.currentScript.insertAdjacentHTML('afterend', `<header>
    <a class="marca" href="index.html"><img src="logo.png" alt="" width="52" height="52">Masaguaro</a>
    <button type="button" class="abrir-menu" aria-expanded="false" aria-controls="menu">Menú</button>
    <nav id="menu" aria-label="Principal">${enlaces(PAGINAS.filter(p => p.menu))}</nav>
  </header>`);

  // En pantallas angostas el menú se abre y se cierra con el botón; el CSS decide cuándo mostrarlo.
  const boton = document.querySelector('.abrir-menu');
  const abrir = si => boton.setAttribute('aria-expanded', si);
  const abierto = () => boton.getAttribute('aria-expanded') === 'true';
  boton.addEventListener('click', () => abrir(!abierto()));
  document.addEventListener('click', e => { if (!e.target.closest('header')) abrir(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && abierto()) { abrir(false); boton.focus(); }
  });

  document.addEventListener('DOMContentLoaded', () => document.body.insertAdjacentHTML('beforeend', `<footer>
    <div><strong>Masaguaro, Llaneridad con Sentido</strong><br>Institución Educativa Bonifacio Gutiérrez<br>La Chapa, Hato Corozal, Casanare, Colombia</div>
    <nav aria-label="Pie de página">${enlaces(PAGINAS)}</nav>
  </footer>`));
}

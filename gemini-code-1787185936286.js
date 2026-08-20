// Gestor de Modo Oscuro con Persistencia
const themeToggleBtn = document.getElementById('themeToggle');

function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

themeToggleBtn.addEventListener('click', () => {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

initTheme();

// Base de Datos PLAME
const plameData = [
  { codigo: "0101", categoria: "Remuneraciones", concepto: "HABER O SALARIO BASE", definicion: "Remuneración básica otorgada al trabajador por la prestación de sus servicios.", legal: "Art. 6 DS 003-97-TR", esSalud: true, quinta: true },
  { codigo: "0105", categoria: "Remuneraciones", concepto: "SOBRETIEMPO (HORAS EXTRAS) 25%", definicion: "Monto pagado por horas trabajadas en exceso de la jornada ordinaria.", legal: "Art. 10 DS 007-2002-TR", esSalud: true, quinta: true },
  { codigo: "0201", categoria: "Asignaciones", concepto: "ASIGNACIÓN FAMILIAR", definicion: "Otorgada a trabajadores con hijos a cargo bajo el régimen de la actividad privada.", legal: "Ley 25129", esSalud: true, quinta: true },
  { codigo: "0401", categoria: "Gratificaciones", concepto: "GRATIFICACIONES FIESTAS PATRIAS Y NAVIDAD", definicion: "Monto otorgado por Fiestas Patrias y Navidad.", legal: "Ley 27735", esSalud: false, quinta: true },
  { codigo: "0501", categoria: "Indemnizaciones", concepto: "INDEMNIZACIÓN POR DESPIDO ARBITRARIO", definicion: "Resarcimiento económico por despido sin causa legal.", legal: "Art. 38 DS 003-97-TR", esSalud: false, quinta: false }
];

let activeCategory = "all";
let searchFilter = "";

function render() {
  const container = document.getElementById("cardsContainer");
  const filtered = plameData.filter(item => {
    const matchCat = activeCategory === "all" || item.categoria === activeCategory;
    const matchSearch = item.concepto.toLowerCase().includes(searchFilter) || item.codigo.includes(searchFilter);
    return matchCat && matchSearch;
  });

  // Estadísticas
  document.getElementById("statTotal").textContent = plameData.length;
  document.getElementById("statEsSalud").textContent = plameData.filter(i => i.esSalud).length;
  document.getElementById("stat5ta").textContent = plameData.filter(i => i.quinta).length;
  document.getElementById("statFiltered").textContent = filtered.length;

  container.innerHTML = filtered.map(item => `
    <div class="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 dark:hover:border-blue-500/50 shadow-sm hover:shadow-md transition flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between mb-3">
          <span class="px-2.5 py-1 text-xs font-mono font-bold rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
            ${item.codigo}
          </span>
          <span class="text-xs text-slate-500 dark:text-slate-400 font-medium">${item.categoria}</span>
        </div>
        <h4 class="font-bold text-slate-900 dark:text-white mb-2 leading-snug">${item.concepto}</h4>
        <p class="text-xs text-slate-600 dark:text-slate-400 mb-4">${item.definicion}</p>
      </div>

      <div class="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
        <span class="text-slate-500 dark:text-slate-400 italic">${item.legal}</span>
        <div class="flex gap-1">
          <span class="px-2 py-0.5 rounded ${item.esSalud ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}">EsSalud</span>
          <span class="px-2 py-0.5 rounded ${item.quinta ? 'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}">5ta</span>
        </div>
      </div>
    </div>
  `).join("");

  lucide.createIcons();
}

// Escuchadores de Búsqueda y Categorías
document.getElementById("searchInput").addEventListener("input", (e) => {
  searchFilter = e.target.value.toLowerCase().trim();
  render();
});

document.addEventListener("DOMContentLoaded", () => {
  const categories = ["all", ...new Set(plameData.map(i => i.categoria))];
  const catContainer = document.getElementById("categoryContainer");
  
  catContainer.innerHTML = categories.map(cat => `
    <button class="cat-btn px-3.5 py-1.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-blue-500 transition" data-cat="${cat}">
      ${cat === 'all' ? 'Todos' : cat}
    </button>
  `).join("");

  document.querySelectorAll(".cat-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      activeCategory = e.target.dataset.cat;
      render();
    });
  });

  render();
});
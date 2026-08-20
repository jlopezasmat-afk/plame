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

// Variables globales
let plameData = [];
let activeCategory = "all";
let searchFilter = "";

// Cargar datos desde el JSON
async function loadData() {
  try {
    const response = await fetch('conceptos_plame.json');
    const data = await response.json();
    plameData = data.concepts;
    initApp();
  } catch (error) {
    console.error('Error cargando los datos:', error);
    document.getElementById('cardsContainer').innerHTML = 
      '<p class="text-red-500 text-center col-span-full">Error cargando los datos. Verifica la consola.</p>';
  }
}

function initApp() {
  render();
  initCategories();
}

function render() {
  const container = document.getElementById("cardsContainer");
  const emptyState = document.getElementById("emptyState");

  const filtered = plameData.filter(item => {
    const matchCat = activeCategory === "all" || item.section === activeCategory;
    const searchLower = searchFilter.toLowerCase();
    const matchSearch = item.name.toLowerCase().includes(searchLower) || 
                        item.code.includes(searchLower) ||
                        item.definition.toLowerCase().includes(searchLower) ||
                        item.section.toLowerCase().includes(searchLower);
    return matchCat && matchSearch;
  });

  // Actualizar estadísticas
  document.getElementById("statTotal").textContent = plameData.length;
  document.getElementById("statIngresos").textContent = plameData.filter(i => i.section.includes("Ingresos")).length;
  document.getElementById("statTributos").textContent = plameData.filter(i => i.section.includes("Tributos") || i.section.includes("Descuentos")).length;
  document.getElementById("statFiltered").textContent = filtered.length;

  if (filtered.length === 0) {
    container.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  container.innerHTML = filtered.map(item => {
    const parts = item.section.split('/');
    const mainCat = parts[0].trim();
    const subCat = parts.length > 1 ? parts[1].trim() : mainCat;

    return `
    <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 dark:hover:border-blue-500/50 shadow-sm hover:shadow-md transition flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between mb-3">
          <span class="px-2.5 py-1 text-xs font-mono font-bold rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
            CÓD: ${item.code}
          </span>
          <span class="text-xs text-slate-500 dark:text-slate-400 font-medium">${mainCat}</span>
        </div>
        <h4 class="font-bold text-slate-900 dark:text-white mb-2 leading-snug text-sm">${item.name}</h4>
        <p class="text-xs text-slate-600 dark:text-slate-400 mb-4 line-clamp-3">${item.definition}</p>
      </div>

      <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
        <span class="text-slate-500 dark:text-slate-400 italic font-medium">Página ${item.page}</span>
        <div class="flex gap-1">
          <span class="px-2 py-0.5 rounded font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            ${subCat}
          </span>
        </div>
      </div>
    </div>
  `}).join("");

  if (window.lucide) {
    lucide.createIcons();
  }
}

function initCategories() {
  const categories = ["all", ...new Set(plameData.map(i => i.section))].sort();
  const catContainer = document.getElementById("categoryContainer");
  
  catContainer.innerHTML = categories.map(cat => `
    <button class="cat-btn px-3.5 py-1.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition" data-cat="${cat}">
      ${cat === 'all' ? 'Todos los Conceptos' : cat}
    </button>
  `).join("");

  document.querySelectorAll(".cat-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      document.querySelectorAll(".cat-btn").forEach(b => {
        b.classList.remove("bg-blue-600", "text-white", "border-blue-600");
        b.classList.add("bg-white", "dark:bg-slate-900", "text-slate-600", "dark:text-slate-300");
      });
      e.target.classList.remove("bg-white", "dark:bg-slate-900", "text-slate-600", "dark:text-slate-300");
      e.target.classList.add("bg-blue-600", "text-white", "border-blue-600");

      activeCategory = e.target.dataset.cat;
      render();
    });
  });

  const allBtn = document.querySelector('.cat-btn[data-cat="all"]');
  if(allBtn) {
    allBtn.classList.remove("bg-white", "dark:bg-slate-900", "text-slate-600", "dark:text-slate-300");
    allBtn.classList.add("bg-blue-600", "text-white", "border-blue-600");
  }
}

// Buscador
document.getElementById("searchInput").addEventListener("input", (e) => {
  searchFilter = e.target.value.toLowerCase().trim();
  render();
});

// Descargar JSON
document.getElementById("downloadBtn").addEventListener("click", () => {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(plameData, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", "PLAME_Tabla_22_Completo.json");
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
});

// Iniciar carga de datos
document.addEventListener("DOMContentLoaded", loadData);

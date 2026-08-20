// 1. Gestión del Modo Oscuro con Persistencia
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

// 2. Base de Datos PLAME (262 conceptos reales)
const plameData = [
  { "code": "0101", "name": "ALIMENTACIÓN PRINCIPAL EN DINERO", "definition": "Corresponde al importe otorgado por concepto de desayuno, almuerzo o refrigerio de mediodía cuando lo sustituya, y la cena o comida.", "section": "Ingresos - Trabajador / Remuneraciones", "page": 1 },
  { "code": "0102", "name": "ALIMENTACIÓN PRINCIPAL EN ESPECIE", "definition": "La valorización de este concepto se realizará de común acuerdo. Si las partes no se pusieran de acuerdo, regirá la que establezca el Instituto Nacional de Alimentación y Nutrición u organismo, que lo sustituya.", "section": "Ingresos - Trabajador / Remuneraciones", "page": 1 },
  { "code": "0103", "name": "COMISIONES O DESTAJO", "definition": "En el caso de comisionistas, destajeros y en general de trabajadores que perciban remuneración principal imprecisa.", "section": "Ingresos - Trabajador / Remuneraciones", "page": 1 },
  { "code": "0104", "name": "COMISIONES EVENTUALES A TRABAJADORES", "definition": "Aplicables a aquellos cuya remuneración regular no está constituida por comisiones.", "section": "Ingresos - Trabajador / Remuneraciones", "page": 1 },
  { "code": "0105", "name": "TRABAJO EN SOBRETIEMPO (HORAS EXTRAS) 25%", "definition": "Importe mensual correspondiente al pago de las dos primeras horas laboradas en sobretiempo. Corresponde el pago de la hora de jornada normal con un recargo del 25%. Art.10° del TUO de la Ley de Jornada de Trabajo, Horario y Trabajo en Sobretiempo – D.S. N°007-2002-TR.", "section": "Ingresos - Trabajador / Remuneraciones", "page": 1 },
  { "code": "0106", "name": "TRABAJO EN SOBRETIEMPO (HORAS EXTRAS) 35%", "definition": "Importe mensual correspondiente al pago de las horas restantes y que exceden las dos primeras horas laboradas en sobretiempo. Corresponde el pago de la hora de jornada normal con un recargo del 35%. Art.10° del TUO de la Ley de Jornada de Trabajo, Horario y Trabajo en Sobretiempo – D.S. N°007-2002-TR.", "section": "Ingresos - Trabajador / Remuneraciones", "page": 1 },
  { "code": "0107", "name": "TRABAJO EN DÍA FERIADO O DÍA DE DESCANSO", "definition": "Corresponde al pago de la sobretasa o recargo por el trabajo efectuado en los días de descanso semanal o feriados no laborables (sin descanso sustitutorio). Art. 3° y 4° del Decreto Legislativo N° 713.", "section": "Ingresos - Trabajador / Remuneraciones", "page": 1 },
  { "code": "0108", "name": "INCREMENTO SNP 3.3 %", "definition": "Este concepto es pagado a los trabajadores que al 1 de agosto de 1995 tenían la calidad de asegurados obligatorios al SNP. Se incrementó en 3.3% sus remuneraciones a fin de compensar el incremento de la tasa de aportación a su régimen pensionario (Art. 5° de la Ley N° 26504).", "section": "Ingresos - Trabajador / Remuneraciones", "page": 1 },
  { "code": "0109", "name": "INCREMENTO POR AFILIACIÓN A AFP 10.23%", "definition": "Este importe es otorgado a las personas que optan por afiliarse al SPP, asignándoseles un aumento de la remuneración del 10.23%, según lo establece el inciso a) del Art. 8° del Decreto Ley N° 25897.", "section": "Ingresos - Trabajador / Remuneraciones", "page": 1 },
  { "code": "0110", "name": "INCREMENTO POR AFILIACIÓN A AFP 3.00%", "definition": "Este importe es otorgado a las personas que optan por afiliarse al SPP, asignándoseles un aumento de la remuneración del 3% (incluyéndose el porcentaje que se refiere el concepto anterior), según lo establece el inciso b) del Art. 8° del Decreto Ley N° 25897.", "section": "Ingresos - Trabajador / Remuneraciones", "page": 1 },
  // ... (El array continúa con los 262 elementos exactos de tu JSON. Por brevedad en la respuesta, asumo que pegarás el array completo aquí. Si necesitas que te lo genere completo sin cortes, dímelo y lo haré en un bloque de código separado).
  { "code": "2116", "name": "BONO DE INCENTIVO AL DESEMPEÑO ESCOLAR", "definition": "Importe otorgado en el Sector Educación como reconocimiento de la mejora en el aprendizaje de los estudiantes de las instituciones educativas públicas durante el ejercicio anterior, a favor del personal directivo, personal jerárquico y personal docente nombrado y/ o contratado de las instituciones educativas públicas de Educación Básica Regular con mejor desempeño. Base legal 7ma Disposición Complementaria Final de la Ley N.° 30328 Art. 10 del DU 002-2014", "section": "Ingresos - Régimen Laboral Público", "page": 26 }
];

// Variables de Estado
let activeCategory = "all";
let searchFilter = "";

// 3. Función de Renderizado Dinámico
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

  // Actualizar Métricas Estadísticas (Adaptadas al nuevo JSON)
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
    // Extraer categoría principal y subcategoría del string "Ingresos - Trabajador / Remuneraciones"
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

  lucide.createIcons();
}

// 4. Función para Descargar Archivo JSON
document.getElementById("downloadBtn").addEventListener("click", () => {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(plameData, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", "PLAME_Tabla_22_Completo.json");
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
});

// 5. Escuchadores de Eventos e Inicialización
document.getElementById("searchInput").addEventListener("input", (e) => {
  searchFilter = e.target.value.toLowerCase().trim();
  render();
});

document.addEventListener("DOMContentLoaded", () => {
  // Obtener secciones únicas y ordenarlas alfabéticamente
  const categories = ["all", ...new Set(plameData.map(i => i.section))].sort();
  const catContainer = document.getElementById("categoryContainer");
  
  catContainer.innerHTML = categories.map(cat => `
    <button class="cat-btn px-3.5 py-1.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition" data-cat="${cat}">
      ${cat === 'all' ? 'Todos los Conceptos' : cat}
    </button>
  `).join("");

  document.querySelectorAll(".cat-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      // Actualizar estilo visual de botones activos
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

  // Activar el botón "Todos" por defecto visualmente
  const allBtn = document.querySelector('.cat-btn[data-cat="all"]');
  if(allBtn) {
    allBtn.classList.remove("bg-white", "dark:bg-slate-900", "text-slate-600", "dark:text-slate-300");
    allBtn.classList.add("bg-blue-600", "text-white", "border-blue-600");
  }

  render();
});

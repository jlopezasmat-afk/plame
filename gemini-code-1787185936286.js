// 1. Datos completos de la Tabla 22 (Asegúrate de tener todos los conceptos)
const datosPlame = [
  { codigo: '0101', casilla: 100, nombre: 'ALIMENTACIÓN PRINCIPAL EN DINERO', desc: 'Corresponde al importe otorgado...', categoria: 'Ingresos - Trabajador' },
  { codigo: '0102', casilla: 100, nombre: 'ALIMENTACIÓN PRINCIPAL EN ESPECIE', desc: 'La valorización de este concepto...', categoria: 'Ingresos - Trabajador' },
  { codigo: '0103', casilla: 100, nombre: 'COMISIONES O DESTAJO', desc: 'En el caso de comisionistas...', categoria: 'Ingresos - Trabajador' },
  { codigo: '0104', casilla: 100, nombre: 'COMISIONES EVENTUALES A TRABAJADORES', desc: 'Aplicables a aquellos cuya...', categoria: 'Ingresos - Trabajador' },
  { codigo: '0105', casilla: 100, nombre: 'TRABAJO EN SOBRETIEMPO (HORAS EXTRAS) 25%', desc: 'Importe mensual correspondiente...', categoria: 'Ingresos - Trabajador' },
  // Agrega aquí los códigos de Descuentos (Casilla 200), Aportes (Casilla 300), etc.
];

// Estado global de los filtros
let filtroCategoria = 'TODOS'; // Cambia '100' por 'TODOS' por defecto
let busquedaTexto = '';

// 2. Función principal para filtrar y renderizar
function filtrarYRenderizar() {
  const listaFiltrada = datosPlame.filter(item => {
    // Filtro por casilla/categoría (Si es 'TODOS' no filtra por casilla)
    const coincideCategoria = (filtroCategoria === 'TODOS') || (item.casilla == filtroCategoria);
    
    // Filtro por buscador de texto
    const coincideTexto = item.nombre.toLowerCase().includes(busquedaTexto.toLowerCase()) ||
                          item.codigo.includes(busquedaTexto);

    return coincideCategoria && coincideTexto;
  });

  // Actualizar contadores del DOM
  document.getElementById('cant-total').textContent = datosPlame.length;
  document.getElementById('cant-filtrados').textContent = listaFiltrada.length;

  // Renderizar las tarjetas
  renderizarTarjetas(listaFiltrada);
}

// 3. Escuchadores de eventos para los inputs de la UI
document.getElementById('select-categoria').addEventListener('change', (e) => {
  filtroCategoria = e.target.value;
  filtrarYRenderizar();
});

document.getElementById('input-busqueda').addEventListener('input', (e) => {
  busquedaTexto = e.target.value;
  filtrarYRenderizar();
});

// Carga inicial
filtrarYRenderizar();

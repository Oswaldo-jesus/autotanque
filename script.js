const partsData = [
  // Ejemplo: A este primero le agregué el parámetro "image"
  { id: 1, 
    name: 'Medidor magnetel ROCHESTER', 
    type: 'instrument', 
    color: 'blue', 
    description: 'Indicador de nivel magnético para el almacenamiento.', 
    function: 'Medición de nivel del producto.', 
    specs: { 'No. Parte': 'Depende de la medida', 'Tipo': 'Medidor Magnetel' }, 
    tags: ['Medición', 'Tanque', 'ROCHESTER'], 
    model: 'valve', 
    image: 'img/medidor_magnatel_ROCHESTER-removebg-preview.png' },
  { id: 2, 
    name: 'Válvula máximo llenado de 1/4" REGO', 
    type: 'valve', 
    color: 'green', 
    description: 'Válvula que indica el nivel máximo permisible de llenado del tanque.', 
    function: 'Seguridad y control de llenado.', 
    specs: { 'No. Parte': 'RG-M-3165CTA', 'Medida': '1/4"' }, 
    tags: ['Llenado', 'REGO', 'Seguridad'], 
    model: 'valve',
    image: 'img/Valvula_macimo_llenado_de_un_cuarto_INCH_REGO-removebg-preview.png' },
  { id: 3, 
    name: 'Manómetro de 0-21 Kg/cm² METRON', 
    type: 'instrument', 
    color: 'blue', 
    description: 'Instrumento para medir la presión interna del recipiente.', 
    function: 'Monitoreo de presión.', 
    specs: { 'No. Parte': 'ING63445/21-4', 'Rango': '0-21 Kg/cm²' }, 
    tags: ['Presión', 'Manómetro', 'METRON'], 
    model: 'valve',
    image: 'img/Manometro_METRON-removebg-preview.png' },
  { id: 4, 
    name: 'Termómetro de 1/4" de -50 a 50° C METRON', 
    type: 'instrument', 
    color: 'blue', 
    description: 'Instrumento de medición de temperatura del GLP.', 
    function: 'Monitoreo de temperatura.', 
    specs: { 'No. Parte': 'IN-363-6MM', 'Rango': '-50 a 50° C' }, 
    tags: ['Temperatura', 'Termómetro', 'METRON'], 
    model: 'valve',
    image: 'img/termometro_METRON-removebg-preview.png' },
  { id: 5, 
    name: 'Válvula de seguridad 250 PSIG', 
    type: 'safety', 
    color: 'green', 
    description: 'Válvula de alivio de presión disponible en 3" o 2".', 
    function: 'Liberación de sobrepresión.', 
    specs: { 'No. Parte 3"': 'RG-A8436G', 'No. Parte 2"': 'RG-A8434G', 'Presión': '250 PSIG' }, 
    tags: ['Seguridad', 'Alivio'], 
    model: 'valve',
    image: 'img/Valvlua_de_seguridad_3INCH_250_PSIG-removebg-preview.png' },
  { id: 6, 
    name: 'Válvula interna 2" y Actuador neumático REGO', 
    type: 'valve', 
    color: 'green', 
    description: 'Válvula principal de operación interna con actuador neumático.', 
    function: 'Apertura y cierre del flujo principal.', 
    specs: { 'Válvula': 'RG-A3212R250', 'Actuador': 'RG-A3212RA' }, 
    tags: ['Principal', 'Interna', 'REGO'], 
    model: 'valve',
    image: 'img/Valvula_de_seguridad_2INCH_250_PSIG-removebg-preview.png' },
  { id: 7, 
    name: 'No retroceso de 3/4" REGO', 
    type: 'valve', 
    color: 'green', 
    description: 'Válvula check o antirretorno de 3/4".', 
    function: 'Evitar flujo inverso en la línea.', 
    specs: { 'No. Parte': 'RG-A3146A', 'Medida': '3/4"' }, 
    tags: ['Check', 'Antirretorno'], 
    model: 'valve',
    image: 'img/No_retroceso_de_tres_cuartos_rego-removebg-preview.png' },
  { id: 8, 
    name: 'No retroceso de 1 1/4" REGO', 
    type: 'valve', 
    color: 'green', 
    description: 'Válvula check o antirretorno de mayor caudal.', 
    function: 'Evitar flujo inverso en la línea principal.', 
    specs: { 'No. Parte': 'RG-A3176A', 'Medida': '1 1/4"' }, 
    tags: ['Check', 'Antirretorno'], 
    model: 'valve',
    image: 'img/No_retroceso_de_uno_un_cuarto-removebg-preview.png' },
  { id: 9, 
    name: 'Válvula By/Pass de presión dif. 1 1/4"', 
    type: 'valve', 
    color: 'blue', 
    description: 'Válvula de derivación diferencial para proteger la bomba.', 
    function: 'Control de presión de la bomba.', 
    specs: { 'BLACKMER': 'BL-BV-1.25AA', 'CORKEN': 'CK-Z200-1.5 BDO' }, 
    tags: ['Bypass', 'Bomba', 'Diferencial'], 
    model: 'valve',
    image: 'img/Valvula_ByPass_de_presion_dif_uno_un_cuarto_.CORKEN-removebg-preview.png' },
  { id: 10, 
    name: 'Válvula de aguja de 1/4" ACERO', 
    type: 'valve', 
    color: 'green', 
    description: 'Válvula de control fino para purgas o toma de lectura.', 
    function: 'Aislamiento de instrumentos o purga.', 
    specs: { 'No. Parte': 'VI-V558CMV', 'Material': 'Acero' }, 
    tags: ['Aguja', 'Control fino'], 
    model: 'valve',
    image: 'img/Valvula_de_aguja_de_un_cuarto_ACERO-removebg-preview.png' },
  { id: 11, 
    name: 'Válvula de globo de 3/4" REGO', 
    type: 'valve', 
    color: 'green', 
    description: 'Válvula para regulación o seccionamiento de flujo.', 
    function: 'Control de flujo secundario.', 
    specs: { 'No. Parte': 'RG-A7505APA' }, 
    tags: ['Globo', 'Seccionamiento'], 
    model: 'valve',
    image: 'img/Valvula_de_globo_tres_cuarto_REGO-removebg-preview.png' },
  { id: 12, 
    name: 'Carrete para manguera PYPESA', 
    type: 'accessory', 
    color: 'orange', 
    description: 'Devanador para almacenamiento y operación de la manguera de despacho.', 
    function: 'Enrollado de manguera.', 
    specs: { 'No. Parte': 'PY-M001', 'Marca': 'PYPESA' }, 
    tags: ['Carrete', 'Despacho'], 
    model: 'filter',
    image: 'img/Carreta_para_manguera_PYPESA-removebg-preview.png' },
  { id: 13, 
    name: 'Válvula tipo bola roscada WORCESTER', 
    type: 'valve', 
    color: 'blue', 
    description: 'Incluye medida de 2" (13) y de 1 1/4" (13A).', 
    function: 'Aislamiento de paso completo.', 
    specs: { 'Parte 2"': 'WR-402', 'Parte 1 1/4"': 'WR-403' }, 
    tags: ['Bola', 'WORCESTER'], 
    model: 'valve',
    image: 'img/Valvula_tipo_roscada_de_dos_INCH_WORCESTER-removebg-preview.png' },
  { id: 14, 
    name: 'Válvula tipo bola roscada de 1" WORCESTER', 
    type: 'valve', 
    color: 'blue', 
    description: 'Válvula de aislamiento de paso completo para línea de retorno.', 
    function: 'Seccionamiento de flujo.', 
    specs: { 'No. Parte': 'WR-404' }, 
    tags: ['Bola', 'WORCESTER'], 
    model: 'valve',
    image: 'img/Valvula_tipo_bola_rosacada_de_1INCH_WORCESTER-removebg-preview.png' },
  { id: 15, 
    name: 'Manguera para carrete GATES', 
    type: 'accessory', 
    color: 'red', 
    description: 'Mangueras de despacho (3/4" x 61 o 1" x 46).', 
    function: 'Conducción final hacia el receptor.', 
    specs: { '3/4"x61': 'GT-20BHB/3/4x61', '1"x46': 'GT-20BHB/25x61' }, 
    tags: ['Manguera', 'Despacho', 'GATES'], 
    model: 'filter',
    image: 'img/Manguera_tres_cuarto_x_2M_GATES-removebg-preview.png' },
  { id: 16, 
    name: 'Medidor RED SEAL / Registro PEGASUS', 
    type: 'instrument', 
    color: 'orange', 
    description: 'Sistema de medición de despacho (16: Medidor 1 1/2", 16A: Registro electrónico).', 
    function: 'Contabilizar el volumen despachado.', 
    specs: { 'Medidor': 'AN-RL150W/OREGA', 'Registro': 'RG-72-022-0039A' }, 
    tags: ['Medición', 'Despacho', 'PEGASUS'], 
    model: 'pump' ,
    image: 'img/Medidor_uno_un_medio_INCH_RED_SEAL-removebg-preview.png' },
  { id: 17, 
    name: 'Bomba 2 BLACKMER / CORKEN', 
    type: 'pump', 
    color: 'blue', 
    description: 'Bomba principal de trasiego para el sistema.', 
    function: 'Impulsar el líquido hacia la red de despacho.', 
    specs: { 'BLACKMER': 'BL-LGLD2E', 'CORKEN': 'CK-ZX2000A' }, 
    tags: ['Bomba', 'Trasiego'], 
    model: 'pump' ,
    image: 'img/BOMBA_2_BLCKMER_BOMBA_2_CORKEN-removebg-preview.png' },
  { id: 18, 
    name: 'Filtro tipo sarco roscado 2"', 
    type: 'accessory', 
    color: 'orange', 
    description: 'Filtro previo a la bomba o medidor.', 
    function: 'Retener impurezas.', 
    specs: { 'No. Parte': 'PY-001E668F' }, 
    tags: ['Filtro', 'Limpieza'], 
    model: 'filter',
    image: 'img/FILTRO_TIPO_SACRO_ROSCADO_2INCH-removebg-preview.png' },
  { id: 19, 
    name: 'Mangueras GATES (Varias medidas)', 
    type: 'accessory', 
    color: 'red', 
    description: 'Tramos de manguera (2", 1 1/4", 1", 3/4").', 
    function: 'Conexión flexible.', 
    specs: { '2"': 'GT-20BHB/51MM', '1 1/4"': 'GT-20BHB/32MM', '1"': 'GT-20BHB/25MM', '3/4"': 'GT-20BHB/19MM' }, 
    tags: ['Manguera', 'Flexible', 'GATES'], 
    model: 'filter',
    image: 'img/Manguera_1INCH__x_2M_GATES-removebg-preview.png' },
  { id: 20, 
    name: 'Válvula para retorno de vapores 1 1/4" REGO', 
    type: 'valve', 
    color: 'green', 
    description: 'Válvula operada en la línea de compensación o recuperación de vapor.', 
    function: 'Manejo de fase vapor.', 
    specs: { 'No. Parte': 'RG-8016DP' }, 
    tags: ['Vapores', 'Retorno'], 
    model: 'valve',
    image: 'img/Valvula_para_retorno_de_vapor_uno_un_cuarto_REGO-removebg-preview.png' },
  { id: 21, 
    name: 'Válvula de cierre rápido 1" REGO', 
    type: 'valve', 
    color: 'green', 
    description: 'Válvula de acción rápida con pérdida mínima.', 
    function: 'Corte de emergencia o despacho.', 
    specs: { 'No. Parte': 'RG-A7797A' }, 
    tags: ['Cierre rápido', 'Emergencia'], 
    model: 'valve',
    image: 'img/VALVULA_DE_CIERRE_RAPIDO_1_PERDIDAMINIMA_REGO-removebg-preview.png' },
  { id: 22, 
    name: 'Válvula doble check 3" REGO', 
    type: 'valve', 
    color: 'green', 
    description: 'Protección con doble retención, 76x84 acme.', 
    function: 'Protección en punto de llenado.', 
    specs: { 'No. Parte': 'RG-3197C RG-3196 / RG-3196' }, 
    tags: ['Doble check', 'Llenado'], 
    model: 'valve',
    image: 'img/Valvula_doble_check_3INCH_REGO-removebg-preview.png' },
  { id: 23, 
    name: 'Unión giratoria 1" 90° PYPESA', 
    type: 'accessory', 
    color: 'orange', 
    description: 'Destorcedor para el movimiento del carrete.', 
    function: 'Prevenir torsión de la manguera.', 
    specs: { 'No. Parte': 'PY-0500258' }, 
    tags: ['Giratoria', 'Destorcedor'], 
    model: 'filter',
    image: 'img/Union_giratoria_1INCH_PYPESA-removebg-preview (1).png' },
  { id: 24, 
    name: 'Válvula solenoide 1" 12v ape SKINNER', 
    type: 'valve', 
    color: 'blue', 
    description: 'Válvula electromecánica a 12v.', 
    function: 'Automatización de apertura/cierre.', 
    specs: { 'No. Parte': 'IN-73218BN6N00H', 'Voltaje': '12v' }, 
    tags: ['Solenoide', 'Automatización'], 
    model: 'valve',
    image: 'img/Valvula_solenoide_1INCH_12v_ape_SKINNER-removebg-preview.png' },
  { id: 25, 
    name: 'Cilindro de aire para sistema neumático', 
    type: 'accessory', 
    color: 'blue', 
    description: 'Cilindro neumático fabricado a la medida.', 
    function: 'Actuación para válvula interna y embrague.', 
    specs: { 'No. Parte': 'A la medida' }, 
    tags: ['Neumática', 'Cilindro'], 
    model: 'filter',
    image: 'img/CILINDRO_DE_AIRE_PARA_SISTEMA_NEUMATICO_PARA_VALVULA_INTERNA_Y_EMBRAGUE-removebg-preview.png' },
  { id: 26, 
    name: 'Abrazaderas P/Manguera 2"', 
    type: 'accessory', 
    color: 'orange', 
    description: 'Sujeción mecánica para mangueras de 2".', 
    function: 'Fijación de manguera.', 
    specs: { 'No. Parte': 'PY-004E755' }, 
    tags: ['Fijación', 'Abrazadera'], 
    model: 'filter',
    image: 'img/ABRAZADERA_P_MANGUERA_2INCH-removebg-preview.png' },
  { id: 27, 
    name: 'Abrazaderas P/Manguera 1 1/4"', 
    type: 'accessory', 
    color: 'orange', 
    description: 'Sujeción mecánica para mangueras de 1 1/4".', 
    function: 'Fijación de manguera.', 
    specs: { 'No. Parte': 'PY-004E753' }, 
    tags: ['Fijación', 'Abrazadera'], 
    model: 'filter',
    image: 'img/ABRAZADERA_P_MANGUERA_1_UN_CUARTO_INCH-removebg-preview (1).png' },
  { id: 28, 
    name: 'Abrazaderas P/Manguera 1"', 
    type: 'accessory', 
    color: 'orange', 
    description: 'Sujeción mecánica para mangueras de 1".', 
    function: 'Fijación de manguera.', 
    specs: { 'No. Parte': 'PY-004E752' }, 
    tags: ['Fijación', 'Abrazadera'], 
    model: 'filter',
    image: 'img/ABRAZADERA_P_MANGUERA_1_INCH-removebg-preview.png' },
  { id: 29, 
    name: 'Abrazaderas P/Manguera 3/4"', 
    type: 'accessory', 
    color: 'orange', 
    description: 'Sujeción mecánica para mangueras de 3/4".', 
    function: 'Fijación de manguera.', 
    specs: { 'No. Parte': 'PY-004E751' }, 
    tags: ['Fijación', 'Abrazadera'], 
    model: 'filter',
    image: 'img/ABRAZADERA_P_MANGUERA_TRES_CUARTOS_INCH-removebg-preview.png' },
  { id: 30, 
    name: 'Conexiones para manguera de alta 5/16 x 3/8 fler', 
    type: 'accessory', 
    color: 'orange', 
    description: 'Acoples para manguera de alta presión.', 
    function: 'Conexión de líneas de alta.', 
    specs: { 'No. Parte': 'GT-6-FSN', 'Tipo': 'Fler' }, 
    tags: ['Conexión', 'Alta presión'], 
    model: 'filter',
    image: 'img/CONEXIONES_PARA_MANGUERA_DE_ALTA_5_16_X_3_8_fler-removebg-preview.png' },
  { id: 31, 
    name: 'Manguera de alta 5/16', 
    type: 'accessory', 
    color: 'red', 
    description: 'Manguera resistente a alta presión.', 
    function: 'Conducción en tramo de alta.', 
    specs: { 'No. Parte': 'GT-HP-SS6-ULN' }, 
    tags: ['Manguera', 'Alta presión'], 
    model: 'filter',
    image: 'img/manguera_de_alta_5_16-removebg-preview.png' },
];

const valvePositions = [
  { id: 1, x: 750, y: 155 },   
  { id: 2, x: 250, y: 205 },   
  { id: 3, x: 450, y: 235 },   
  { id: 4, x: 250, y: 260 },   
  { id: 5, x: 800, y: 80 },    
  { id: 6, x: 620, y: 350 },   
  { id: 7, x: 690, y: 145 },   
  { id: 8, x: 490, y: 270 },   
  { id: 9, x: 550, y: 350 },   
  { id: 10, x: 320, y: 205 },  
  { id: 11, x: 580, y: 145 },  
  { id: 12, x: 885, y: 270 },  
  { id: 13, x: 580, y: 420 },  
  { id: 14, x: 380, y: 255 },  
  { id: 15, x: 970, y: 300 },  
  { id: 16, x: 850, y: 390 },  
  { id: 17, x: 650, y: 420 },  
  { id: 18, x: 780, y: 420 },  
  { id: 19, x: 1030, y: 350 }, 
  { id: 20, x: 510, y: 185 },  
  { id: 21, x: 710, y: 380 },  
  { id: 22, x: 530, y: 300 },  
  { id: 23, x: 940, y: 370 },  
  { id: 24, x: 450, y: 300 },  
  { id: 25, x: 600, y: 300 },  
  { id: 26, x: 910, y: 330 },  
  { id: 27, x: 390, y: 205 },  
  { id: 28, x: 310, y: 260 },  
  { id: 29, x: 380, y: 305 },  
  { id: 30, x: 510, y: 145 },  
  { id: 31, x: 630, y: 145 }   
];

const valvesLayer = document.getElementById('valvesLayer');
const valveList = document.getElementById('valveList');
const searchInput = document.getElementById('searchInput');
const tooltip = document.getElementById('tooltip');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalSubtitle = document.getElementById('modalSubtitle');
const modalSpecs = document.getElementById('modalSpecs');
const modalNote = document.getElementById('modalNote');
const tagRow = document.getElementById('tagRow');
const part3d = document.getElementById('part3d');
const closeModalBtn = document.getElementById('closeModalBtn');
const scene = document.getElementById('scene');
const sceneWrap = document.getElementById('sceneWrap');
const rotateXInput = document.getElementById('rotateX');
const rotateYInput = document.getElementById('rotateY');
const zoomInput = document.getElementById('zoom');
const resetViewBtn = document.getElementById('resetViewBtn');
const demoBtn = document.getElementById('demoBtn');

// NUEVAS CONSTANTES PARA IMAGEN
const modalImage = document.getElementById('modalImage');
const partStage = document.getElementById('partStage');

let activeId = null;
let demoInterval = null;
let closeTimer = null;

function getPartById(id) {
  return partsData.find(part => part.id === id);
}

function createValveNode({ id, x, y }) {
  const part = getPartById(id);
  const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  group.setAttribute('class', 'valve-node');
  group.setAttribute('transform', `translate(${x} ${y})`);
  group.dataset.id = id;
  group.innerHTML = `
    <circle class="highlight-ring" r="22" style="pointer-events: none;"></circle>
    <circle class="valve-circle" r="16" style="pointer-events: none;"></circle>
    <text class="valve-number" y="1" style="pointer-events: none;">${id}</text>
    <circle class="hit-area" r="30" fill="#fff" fill-opacity="0" style="cursor: pointer;"></circle>
  `;

  group.addEventListener('mouseenter', (event) => {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
    showTooltip(event, part);
    openModal(id, true);
  });
  group.addEventListener('mousemove', updateTooltipPosition);
  group.addEventListener('mouseleave', () => {
    closeTimer = setTimeout(() => {
      hideTooltip();
      closeModal(true);
    }, 300);
  });
  group.addEventListener('click', () => {
    if (closeTimer) clearTimeout(closeTimer);
    openModal(id, false);
  });
  return group;
}

function renderValves(filterText = '') {
  valvesLayer.innerHTML = '';
  valveList.innerHTML = '';

  const normalized = filterText.trim().toLowerCase();
  const visibleIds = new Set();

  partsData
    .filter(part => {
      if (!normalized) return true;
      return (
        String(part.id).includes(normalized) ||
        part.name.toLowerCase().includes(normalized) ||
        part.description.toLowerCase().includes(normalized) ||
        part.function.toLowerCase().includes(normalized)
      );
    })
    .forEach(part => visibleIds.add(part.id));

  valvePositions.forEach(position => {
    if (visibleIds.has(position.id)) {
      valvesLayer.appendChild(createValveNode(position));
    }
  });

  const filteredParts = partsData.filter(part => visibleIds.has(part.id));

  if (!filteredParts.length) {
    valveList.innerHTML = '<div class="empty-state">No se encontraron componentes con ese criterio.</div>';
    return;
  }

  filteredParts.forEach(part => {
    const card = document.createElement('div');
    card.className = 'mini-card';
    card.dataset.id = part.id;
    card.innerHTML = `
      <strong>Ref ${part.id} · ${part.name}</strong>
      <p>${part.function}</p>
    `;
    card.addEventListener('click', () => openModal(part.id));
    valveList.appendChild(card);
  });

  updateActiveState();
}

function updateActiveState() {
  document.querySelectorAll('.mini-card').forEach(el => {
    el.classList.toggle('active', Number(el.dataset.id) === activeId);
  });

  document.querySelectorAll('.valve-node').forEach(el => {
    const isActive = Number(el.dataset.id) === activeId;
    const ring = el.querySelector('.highlight-ring');
    if (ring) ring.classList.toggle('active', isActive);
  });
}

function showTooltip(event, part) {
  tooltip.textContent = `Ref ${part.id} · ${part.name}`;
  tooltip.style.pointerEvents = 'none';
  tooltip.classList.add('show');
  updateTooltipPosition(event);
}

function updateTooltipPosition(event) {
  const rect = sceneWrap.getBoundingClientRect();
  tooltip.style.left = `${event.clientX - rect.left + 20}px`;
  tooltip.style.top = `${event.clientY - rect.top + 20}px`;
}

function hideTooltip() {
  tooltip.classList.remove('show');
}

function createTags(tags = []) {
  tagRow.innerHTML = '';
  tags.forEach(tag => {
    const span = document.createElement('span');
    span.className = 'tag';
    span.textContent = tag;
    tagRow.appendChild(span);
  });
}

function renderSpecs(specs) {
  modalSpecs.innerHTML = '';
  Object.entries(specs).forEach(([key, value]) => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${key}</strong><span>${value}</span>`;
    modalSpecs.appendChild(li);
  });
}

function create3DModel(type) {
  const wrap = document.createElement('div');
  wrap.className = `${type}-3d`;

  if (type === 'pump') {
    wrap.innerHTML = `
      <div class="face" style="width: 150px; height: 70px; left: 40px; top: 50px; transform: translateZ(30px);"></div>
      <div class="face" style="width: 150px; height: 70px; left: 40px; top: 50px; transform: rotateY(90deg) translateZ(75px);"></div>
      <div class="face" style="width: 60px; height: 60px; left: 0; top: 56px; border-radius: 50%; transform: translateZ(40px);"></div>
      <div class="face" style="width: 60px; height: 60px; right: 0; top: 56px; border-radius: 12px; transform: translateZ(28px);"></div>
      <div class="cyl" style="width: 64px; height: 64px; left: -8px; top: 54px; transform: translateZ(68px);"></div>
      <div class="cyl" style="width: 42px; height: 42px; left: 8px; top: 65px; transform: translateZ(88px);"></div>
      <div class="face" style="width: 110px; height: 12px; left: 58px; top: 126px; transform: translateZ(10px);"></div>
    `;
  } else if (type === 'valve' || type === 'safety') {
    wrap.innerHTML = `
      <div class="cyl" style="width: 120px; height: 70px; left: 30px; top: 55px; transform: translateZ(28px);"></div>
      <div class="face" style="width: 42px; height: 42px; left: 8px; top: 68px; border-radius: 50%; transform: translateZ(52px);"></div>
      <div class="face" style="width: 42px; height: 42px; right: 8px; top: 68px; border-radius: 50%; transform: translateZ(52px);"></div>
      <div class="face" style="width: 18px; height: 96px; left: 81px; top: 8px; transform: translateZ(48px);"></div>
      <div class="face" style="width: 86px; height: 12px; left: 48px; top: 18px; transform: translateZ(58px) rotateZ(24deg);"></div>
    `;
  } else if (type === 'filter') {
    wrap.innerHTML = `
      <div class="cyl" style="width: 90px; height: 120px; left: 40px; top: 25px; transform: translateZ(38px);"></div>
      <div class="face" style="width: 55px; height: 20px; left: 8px; top: 78px; transform: translateZ(42px);"></div>
      <div class="face" style="width: 55px; height: 20px; right: 8px; top: 78px; transform: translateZ(42px);"></div>
      <div class="face" style="width: 100px; height: 16px; left: 36px; top: 136px; transform: translateZ(15px);"></div>
    `;
  } else {
    wrap.innerHTML = `
      <div class="face" style="width: 150px; height: 26px; left: 24px; top: 48px; transform: translateZ(36px) rotateZ(-20deg);"></div>
      <div class="face" style="width: 36px; height: 58px; left: 132px; top: 20px; transform: translateZ(45px) rotateZ(-20deg);"></div>
      <div class="cyl" style="width: 42px; height: 42px; left: 8px; top: 42px; transform: translateZ(56px);"></div>
    `;
  }

  return wrap;
}

function openModal(id, isPreview = false) {
  const part = getPartById(id);
  if (!part) return;

  if (isPreview) {
    modal.style.pointerEvents = 'none';
  }

  if (activeId === id) {
    if (isPreview) {
      modal.classList.add('preview');
      modal.style.pointerEvents = 'none';
    } else {
      modal.classList.remove('preview');
      modal.style.pointerEvents = 'auto';
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    return;
  }

  activeId = id;
  updateActiveState();

  modalTitle.textContent = `Ref ${part.id} · ${part.name}`;
  modalSubtitle.textContent = part.description;
  modalNote.textContent = `Función: ${part.function}`;
  createTags(part.tags);
  renderSpecs(part.specs);
  
  // LÓGICA PARA MOSTRAR IMAGEN O MODELO 3D
  if (part.image && part.image !== '') {
    modalImage.src = part.image;
    modalImage.style.display = 'block';
    partStage.style.display = 'none';
  } else {
    modalImage.style.display = 'none';
    modalImage.src = '';
    partStage.style.display = 'block';
    part3d.innerHTML = '';
    part3d.appendChild(create3DModel(part.model || part.type));
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');

  if (isPreview) {
    modal.classList.add('preview');
    modal.style.pointerEvents = 'none';
  } else {
    modal.classList.remove('preview');
    modal.style.pointerEvents = 'auto';
  }
}

function closeModal(isPreview = false) {
  if (isPreview && !modal.classList.contains('preview')) return;

  modal.classList.remove('open');
  modal.classList.remove('preview');
  modal.setAttribute('aria-hidden', 'true');
  modal.style.pointerEvents = 'none';
  activeId = null;
  updateActiveState();
}

function updateSceneTransform() {
  const rx = rotateXInput.value;
  const ry = rotateYInput.value;
  const zoom = zoomInput.value / 100;
  scene.style.transform = `scale(${zoom}) rotateX(${rx}deg) rotateY(${ry}deg)`;
}

function startDemo() {
  clearInterval(demoInterval);
  let index = 0;
  demoInterval = setInterval(() => {
    openModal(partsData[index % partsData.length].id);
    index += 1;
    if (index >= partsData.length) {
      clearInterval(demoInterval);
    }
  }, 1200);
}

searchInput.addEventListener('input', (e) => renderValves(e.target.value));
closeModalBtn.addEventListener('click', () => closeModal());
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

[rotateXInput, rotateYInput, zoomInput].forEach(input => {
  input.addEventListener('input', updateSceneTransform);
});

resetViewBtn.addEventListener('click', () => {
  rotateXInput.value = 12;
  rotateYInput.value = -10;
  zoomInput.value = 100;
  updateSceneTransform();
});

demoBtn.addEventListener('click', startDemo);

sceneWrap.addEventListener('mousemove', (e) => {
  if (window.innerWidth < 900) return;
  if (activeId) return;
  const rect = sceneWrap.getBoundingClientRect();
  const px = (e.clientX - rect.left) / rect.width - 0.5;
  const py = (e.clientY - rect.top) / rect.height - 0.5;
  const autoY = Number(rotateYInput.value) + px * 10;
  const autoX = Number(rotateXInput.value) - py * 10;
  const zoom = zoomInput.value / 100;
  scene.style.transform = `scale(${zoom}) rotateX(${autoX}deg) rotateY(${autoY}deg)`;
});

tooltip.style.pointerEvents = 'none';

renderValves();
updateSceneTransform();
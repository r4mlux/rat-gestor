// INITIALIZATION
window.onload = function() {
  const savedTheme = localStorage.getItem('datagov-theme') || 'dark';
  const savedPalette = localStorage.getItem('datagov-palette') || 'default';
  
  setThemeMode(savedTheme);
  setColorPalette(savedPalette);

  lucide.createIcons();
  renderRatTable(ratData);
  renderArcoList();
  renderProviders();
  renderPolicies();
  initCharts();

  // Hide splash loader smoothly after full layout initialization
  setTimeout(() => {
    const loader = document.getElementById('app-loader');
    if(loader) {
      loader.classList.add('opacity-0', 'pointer-events-none');
      setTimeout(() => loader.remove(), 450);
    }
  }, 400);
};

// TAB SWITCHING
function switchTab(tabId) {
  document.querySelectorAll('.view-content').forEach(v => v.classList.add('hidden'));
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.remove('bg-sky-600', 'text-white', 'shadow-md', 'shadow-lg', 'shadow-sky-600/25', 'shadow-sky-600/20');
    b.classList.add('text-slate-400');
  });

  const activeView = document.getElementById(`view-${tabId}`);
  if (activeView) activeView.classList.remove('hidden');

  const activeNav = document.getElementById(`nav-${tabId}`);
  if (activeNav) {
    activeNav.classList.add('bg-sky-600', 'text-white', 'shadow-lg', 'shadow-sky-600/25');
    activeNav.classList.remove('text-slate-400');
  }

  const titles = {
    dashboard: "Dashboard Ejecutivo de Privacidad",
    rat: "Registro RAT Institucional (Estructura 15 Campos Oficiales)",
    arco: "Portal de Gestión ARCO+K (Plazo Estricto 30 Días Corridos)",
    providers: "Encargados del Tratamiento (Art. 15 bis) & Evaluaciones DPIA",
    policies: "Catálogo Integrado de 12 Políticas Institucionales (MPI)",
    copilot: "Copiloto IA Ley N° 21.719 & Metodología REUNA"
  };
  document.getElementById('page-title').textContent = titles[tabId] || "datOK Privacy Engine";

  if (tabId === 'dashboard') {
    setTimeout(() => initCharts(), 50);
  }
}

// SSO ROLE SIMULATION
function changeSSORole(roleVal) {
  const label = document.getElementById('user-role-label');
  label.textContent = roleVal;
  showToast(`SSO: Modo cambiado a ${roleVal}`);
}

// RENDER RAT TABLE
function renderRatTable(data) {
  const tbody = document.getElementById('rat-table-body');
  tbody.innerHTML = '';

  data.forEach(item => {
    const tr = document.createElement('tr');
    tr.className = "hover:bg-slate-800/40 transition-all border-b border-slate-800/50 group cursor-pointer";
    tr.onclick = function() { viewRatDetail(item.id); };

    tr.innerHTML = `
      <td class="p-3.5">
        <div class="font-bold text-white flex items-center gap-1.5 group-hover:text-sky-300 transition-colors">
          <span>${item.nombre}</span>
          <span class="text-[9px] bg-slate-800/80 text-slate-300 font-mono px-1.5 py-0.5 rounded-full border border-slate-700/80 shadow-sm">${item.version}</span>
        </div>
        <div class="text-[10px] font-mono text-sky-400/90 mt-0.5">${item.id}</div>
      </td>
      <td class="p-3.5">
        <span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-slate-800/80 text-slate-200 border border-slate-700/80 shadow-sm">
          ${item.area}
        </span>
        <div class="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
          <i data-lucide="user" class="w-3 h-3 text-slate-500"></i> ${item.steward}
        </div>
      </td>
      <td class="p-3.5">
        <div class="text-slate-300 text-[11px] font-medium max-w-xs line-clamp-1">${item.datos}</div>
        <div class="flex gap-1 mt-1.5 flex-wrap">
          ${item.sensible ? '<span class="text-[8px] bg-red-500/10 text-red-400 font-bold px-2 py-0.5 rounded-full border border-red-500/20 shadow-sm">SENSIBLE</span>' : ''}
          ${item.perfilamiento.includes('Aplica') ? '<span class="text-[8px] bg-amber-500/10 text-amber-400 font-bold px-2 py-0.5 rounded-full border border-amber-500/20 shadow-sm">PERFILAMIENTO</span>' : ''}
          ${item.minors.includes('Sí') ? '<span class="text-[8px] bg-indigo-500/10 text-indigo-300 font-bold px-2 py-0.5 rounded-full border border-indigo-500/20 shadow-sm">MENORES &lt;18</span>' : ''}
        </div>
      </td>
      <td class="p-3.5 font-medium text-slate-200">
        <span class="px-2 py-0.5 text-[10px] rounded-lg bg-sky-950/40 text-sky-300 border border-sky-800/40">
          ${item.baseLegal}
        </span>
      </td>
      <td class="p-3.5">
        <span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm">
          ${item.status}
        </span>
        <div class="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
          <i data-lucide="calendar" class="w-3 h-3 text-slate-500"></i> ${item.lastAudit}
        </div>
      </td>
      <td class="p-3.5 text-right whitespace-nowrap" onclick="event.stopPropagation()">
        <div class="inline-flex items-center gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 shadow-sm">
          <button onclick="viewRatDetail('${item.id}')" class="p-1.5 hover:bg-emerald-500/20 text-emerald-400 hover:text-emerald-300 rounded-lg transition-all flex items-center gap-1 text-[11px] font-semibold" title="Observar Ficha Completa">
            <i data-lucide="eye" class="w-4 h-4"></i>
            <span class="hidden xl:inline">Ver Ficha</span>
          </button>
          <button onclick="viewHistory('${item.id}')" class="p-1.5 hover:bg-amber-500/20 text-amber-400 hover:text-amber-300 rounded-lg transition-all flex items-center gap-1 text-[11px] font-semibold" title="Historial de Versiones">
            <i data-lucide="history" class="w-4 h-4"></i>
            <span class="hidden xl:inline">Versiones</span>
          </button>
          <button onclick="editRatItem('${item.id}')" class="p-1.5 hover:bg-sky-500/20 text-sky-400 hover:text-sky-300 rounded-lg transition-all flex items-center gap-1 text-[11px] font-semibold" title="Editar Ficha RAT">
            <i data-lucide="edit-3" class="w-4 h-4"></i>
            <span class="hidden xl:inline">Editar</span>
          </button>
          <button onclick="deleteRatItem('${item.id}')" class="p-1.5 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded-lg transition-all flex items-center gap-1 text-[11px] font-semibold" title="Eliminar del Registro">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById('rat-visible-count').textContent = data.length;
  document.getElementById('rat-total-count').textContent = ratData.length;
  document.getElementById('kpi-rat-count').textContent = ratData.length;
  document.getElementById('rat-count-badge').textContent = ratData.length;
  lucide.createIcons();
}

// TAB SWITCHING INSIDE OBSERVE MODAL
function switchViewRatTab(tabId) {
  document.querySelectorAll('.rat-sec-content').forEach(el => el.classList.add('hidden'));
  document.querySelectorAll('.rat-view-tab').forEach(b => {
    b.classList.remove('bg-sky-600', 'text-white');
    b.classList.add('text-slate-400');
  });

  const activeSec = document.getElementById(`rat-sec-${tabId}`);
  if(activeSec) activeSec.classList.remove('hidden');

  const activeBtn = document.getElementById(`rat-tab-${tabId}`);
  if(activeBtn) {
    activeBtn.classList.add('bg-sky-600', 'text-white');
    activeBtn.classList.remove('text-slate-400');
  }
}

// OBSERVE / DETAILED VIEW RAT (15 OFFICIAL FIELDS & RISK MITIGATION MATRIX)
function viewRatDetail(id) {
  const item = ratData.find(i => i.id === id);
  if(!item) return;

  document.getElementById('view-rat-title').textContent = item.nombre;
  document.getElementById('view-rat-id').textContent = item.id;
  document.getElementById('view-rat-status').textContent = item.status;
  
  const riskBadge = document.getElementById('view-rat-risk');
  if(item.sensible || item.perfilamiento.includes('Aplica')) {
    riskBadge.textContent = "Riesgo Elevado - EIPD Mitigada";
    riskBadge.className = "text-[10px] bg-amber-500/20 text-amber-400 font-bold px-2 py-0.5 rounded-full border border-amber-500/30";
  } else {
    riskBadge.textContent = "Riesgo Bajo / Controlado";
    riskBadge.className = "text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded-full border border-emerald-500/30";
  }

  document.getElementById('view-rat-subtitle').textContent = `Área: ${item.area} | Steward: ${item.steward} | Versión: ${item.version}`;

  // Reset tab selection to fields
  switchViewRatTab('fields');

  const body = document.getElementById('view-rat-body');
  body.innerHTML = `
    <!-- TAB 1: 15 OFFICIAL RAT FIELDS -->
    <div id="rat-sec-fields" class="rat-sec-content space-y-5">
      <!-- Gobernanza & Audit Header -->
      <div class="bg-slate-950/80 p-4 rounded-xl border border-sky-500/20 grid grid-cols-2 md:grid-cols-4 gap-3 text-slate-300">
        <div><span class="text-slate-400 block text-[10px] uppercase font-bold">Versión Actual</span><span class="font-mono text-sky-400 font-bold">${item.version}</span></div>
        <div><span class="text-slate-400 block text-[10px] uppercase font-bold">Estado DPD</span><span class="text-emerald-400 font-bold">${item.status}</span></div>
        <div><span class="text-slate-400 block text-[10px] uppercase font-bold">Tratamiento Menores</span><span class="text-indigo-300 font-bold">${item.minors}</span></div>
        <div><span class="text-slate-400 block text-[10px] uppercase font-bold">Última Auditoría</span><span class="font-mono text-slate-200">${item.lastAudit}</span></div>
      </div>

      <!-- Section 1: Identificación y Gobernanza -->
      <div class="space-y-3">
        <h4 class="font-bold text-sky-400 uppercase tracking-wider text-[11px] border-b border-slate-800 pb-1 flex items-center gap-1.5">
          <i data-lucide="building" class="w-4 h-4"></i> 1. Identificación y Gobernanza (Campos 1 al 5)
        </h4>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-950/40 p-3 rounded-xl border border-slate-800/60">
          <div><span class="text-slate-400 font-medium block">Campo 1: Actividad</span><span class="text-white font-semibold">${item.nombre}</span></div>
          <div><span class="text-slate-400 font-medium block">Campo 2: Responsable</span><span class="text-slate-200">${item.responsable || "Universidad Central de Chile"}</span></div>
          <div><span class="text-slate-400 font-medium block">Campo 3: Contacto DPD</span><span class="text-sky-400 font-mono">${item.contactoDpd || "dpd@ucentral.cl"}</span></div>
          <div class="md:col-span-1"><span class="text-slate-400 font-medium block">Campo 4: Área Interna</span><span class="text-slate-200 font-bold">${item.area} (${item.steward})</span></div>
          <div class="md:col-span-2"><span class="text-slate-400 font-medium block">Campo 5: Finalidad Específica</span><span class="text-slate-200">${item.finalidad}</span></div>
        </div>
      </div>

      <!-- Section 2: Datos y Operaciones -->
      <div class="space-y-3">
        <h4 class="font-bold text-sky-400 uppercase tracking-wider text-[11px] border-b border-slate-800 pb-1 flex items-center gap-1.5">
          <i data-lucide="database" class="w-4 h-4"></i> 2. Datos y Operaciones (Campos 6 al 11)
        </h4>
        <div class="space-y-3 bg-slate-950/40 p-3 rounded-xl border border-slate-800/60">
          <div><span class="text-slate-400 font-medium block">Campo 6: Descripción del Ciclo Operativo</span><p class="text-slate-300 mt-0.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80">${item.cicloOperativo || "Tratamiento de datos personales para funciones institucionales."}</p></div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div><span class="text-slate-400 font-medium block">Campo 7: Categoría Titulares</span><span class="text-slate-200">${item.titulares}</span></div>
            <div><span class="text-slate-400 font-medium block">Campo 8: Tipos de Datos & Sensibles</span><span class="text-slate-200 font-semibold">${item.datos}</span> ${item.sensible ? '<span class="ml-1 text-[8px] bg-red-500/20 text-red-400 px-1.5 py-0.2 rounded font-bold border border-red-500/30">SENSIBLE</span>' : ''}</div>
            <div><span class="text-slate-400 font-medium block">Campo 9: Origen de los Datos</span><span class="text-slate-200">${item.origen || "Formulario de registro institucional"}</span></div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-800/60">
            <div><span class="text-slate-400 font-medium block">Campo 10: Encargados (Art. 15 bis)</span><span class="text-purple-300 font-semibold">${item.encargado}</span></div>
            <div><span class="text-slate-400 font-medium block">Campo 11: Base Legítima / Licitud (Art. 3°)</span><span class="text-sky-300 font-bold bg-sky-950/40 px-2 py-0.5 rounded border border-sky-800/40">${item.baseLegal}</span></div>
          </div>
        </div>
      </div>

      <!-- Section 3: Seguridad, Nube y Algoritmos -->
      <div class="space-y-3">
        <h4 class="font-bold text-sky-400 uppercase tracking-wider text-[11px] border-b border-slate-800 pb-1 flex items-center gap-1.5">
          <i data-lucide="lock" class="w-4 h-4"></i> 3. Seguridad, Nube y Algoritmos (Campos 12 al 15)
        </h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-950/40 p-3 rounded-xl border border-slate-800/60">
          <div><span class="text-slate-400 font-medium block">Campo 12: Transferencias Internacionales</span><span class="text-slate-200 font-mono text-[11px]">${item.transferencias || "No aplica"}</span></div>
          <div><span class="text-slate-400 font-medium block">Campo 13: Plazo de Conservación</span><span class="text-emerald-400 font-semibold">${item.plazo}</span></div>
          <div><span class="text-slate-400 font-medium block">Campo 14: Medidas de Seguridad</span><span class="text-slate-200">${item.seguridad || "ISO 27001 / Cifrado AES-256"}</span></div>
          <div><span class="text-slate-400 font-medium block">Campo 15: Perfilamiento Algorítmico</span><span class="text-amber-400 font-bold">${item.perfilamiento}</span></div>
        </div>
      </div>
    </div>

    <!-- TAB 2: MATRIZ DE RIESGOS & MITIGACIONES -->
    <div id="rat-sec-mitigation" class="rat-sec-content hidden space-y-5">
      <div class="bg-slate-950/80 p-4 rounded-xl border border-emerald-500/30 space-y-3">
        <div class="flex items-center justify-between">
          <h4 class="font-bold text-white text-xs uppercase tracking-wider flex items-center gap-2">
            <i data-lucide="shield-check" class="w-4 h-4 text-emerald-400"></i>
            Evaluación de Riesgo & Nivel de Efectividad de Mitigaciones
          </h4>
          <span class="px-2.5 py-0.5 text-[10px] font-bold bg-emerald-500/20 text-emerald-400 rounded-full border border-emerald-500/30">
            Riesgo Residual: CONTROLADO 🟢
          </span>
        </div>

        <div class="space-y-1">
          <div class="flex justify-between text-[11px]">
            <span class="text-slate-400">Índice de Mitigación de Amenazas:</span>
            <span class="text-emerald-400 font-bold">100% Conforme (Auditoría DPD)</span>
          </div>
          <div class="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
            <div class="bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-400 h-full rounded-full glow-emerald" style="width: 100%"></div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <!-- Mitigación Técnica -->
        <div class="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
          <h5 class="font-bold text-sky-400 text-xs flex items-center gap-1.5">
            <i data-lucide="key" class="w-4 h-4"></i> Mitigación Técnica
          </h5>
          <p class="text-slate-300 text-xs">${item.seguridad || "ISO 27001 / Cifrado en reposo AES-256"}</p>
          <div class="pt-2 border-t border-slate-800/80 text-[10px] text-slate-400">
            <span>Control:</span> <strong class="text-emerald-400">Cifrado & Seudonimización</strong>
          </div>
        </div>

        <!-- Mitigación Contractual -->
        <div class="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
          <h5 class="font-bold text-purple-400 text-xs flex items-center gap-1.5">
            <i data-lucide="file-check" class="w-4 h-4"></i> Mitigación Contractual
          </h5>
          <p class="text-slate-300 text-xs">${item.encargado} (Anexo Art. 15 bis suscrito)</p>
          <div class="pt-2 border-t border-slate-800/80 text-[10px] text-slate-400">
            <span>Transferencias:</span> <strong class="text-sky-300">${item.transferencias || "Servidores locales"}</strong>
          </div>
        </div>

        <!-- Mitigación Organizativa -->
        <div class="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
          <h5 class="font-bold text-amber-400 text-xs flex items-center gap-1.5">
            <i data-lucide="users" class="w-4 h-4"></i> Gobernanza & Roles
          </h5>
          <p class="text-slate-300 text-xs">Asignado a Data Steward: <strong>${item.steward}</strong></p>
          <div class="pt-2 border-t border-slate-800/80 text-[10px] text-slate-400">
            <span>Conservación:</span> <strong class="text-emerald-400">${item.plazo}</strong>
          </div>
        </div>
      </div>
    </div>

    <!-- TAB 3: TRAZABILIDAD & VERSIONES -->
    <div id="rat-sec-history" class="rat-sec-content hidden space-y-3">
      <div class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
        <i data-lucide="history" class="w-4 h-4 text-amber-400"></i> Historial Inalterable de Auditoría DPD
      </div>
      <div class="space-y-2">
        ${item.history.map(h => `
          <div class="p-3 bg-slate-950/80 rounded-xl border border-slate-800 space-y-1 hover:border-slate-700 transition-colors">
            <div class="flex items-center justify-between font-semibold text-slate-200">
              <span class="flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                ${h.action}
              </span>
              <span class="text-sky-400 font-mono text-[10px] bg-sky-500/10 px-2 py-0.5 rounded-full border border-sky-500/20">${h.date}</span>
            </div>
            <p class="text-slate-400 text-[10px] pl-4 flex items-center gap-1">
              <i data-lucide="user" class="w-3 h-3 text-slate-500"></i> Responsable de Modificación: <strong class="text-slate-300">${h.user}</strong>
            </p>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  document.getElementById('btn-view-history').onclick = function() {
    switchViewRatTab('history');
  };

  document.getElementById('btn-view-edit').onclick = function() {
    document.getElementById('modal-view-rat').classList.add('hidden');
    editRatItem(id);
  };

  const modal = document.getElementById('modal-view-rat');
  modal.classList.remove('hidden');
  lucide.createIcons();
}

// FILTER RAT
function filterRatTable() {
  const search = document.getElementById('rat-search').value.toLowerCase();
  const area = document.getElementById('rat-filter-area').value;
  const status = document.getElementById('rat-filter-status').value;

  const filtered = ratData.filter(item => {
    const matchesSearch = item.nombre.toLowerCase().includes(search) || 
                          item.id.toLowerCase().includes(search) || 
                          item.datos.toLowerCase().includes(search) ||
                          item.steward.toLowerCase().includes(search);
    const matchesArea = !area || item.area === area;
    const matchesStatus = !status || item.status === status;
    return matchesSearch && matchesArea && matchesStatus;
  });

  renderRatTable(filtered);
}

// ARCO+K LIST RENDER
function renderArcoList() {
  const container = document.getElementById('arco-list');
  container.innerHTML = arcoData.map(item => `
    <div class="glass-card glass-card-interactive p-4 rounded-xl border ${item.estado.includes('Resuelto') ? 'border-slate-800/80' : 'border-amber-500/30'} space-y-3">
      <div class="flex items-start justify-between">
        <div class="flex items-center gap-2">
          <span class="px-2.5 py-0.5 text-[10px] font-extrabold bg-amber-500/20 text-amber-400 rounded-full border border-amber-500/30 uppercase tracking-wider">${item.tipo}</span>
          <span class="text-xs font-bold text-white font-mono">${item.id}</span>
        </div>
        <span class="text-[10px] font-bold ${item.diasRestantes <= 10 ? 'text-red-400 bg-red-500/10 border-red-500/30' : 'text-amber-400 bg-amber-500/10 border-amber-500/30'} px-2.5 py-0.5 rounded-full border flex items-center gap-1">
          <i data-lucide="clock" class="w-3 h-3"></i> ${item.diasRestantes} Días Corridos Restantes
        </span>
      </div>
      <h5 class="text-xs font-semibold text-slate-100 flex items-center gap-1.5">
        <i data-lucide="user-check" class="w-3.5 h-3.5 text-sky-400"></i> Titular: ${item.titular} <span class="text-slate-400 font-mono text-[11px]">(RUT ${item.rut})</span>
      </h5>
      <p class="text-xs text-slate-300/90 line-clamp-2 bg-slate-950/60 p-2 rounded-lg border border-slate-800/60">"${item.detalle}"</p>
      <div class="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
        <span class="flex items-center gap-1"><i data-lucide="calendar" class="w-3 h-3 text-slate-500"></i> Ingreso: ${item.ingreso}</span>
        <span class="${item.estado.includes('Resuelto') ? 'text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20' : 'text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded-full border border-sky-500/20'} font-medium">${item.estado}</span>
      </div>
    </div>
  `).join('');
  lucide.createIcons();
}

// MODAL HISTORY TRAZABILIDAD
function viewHistory(id) {
  const item = ratData.find(i => i.id === id);
  if(!item) return;

  const content = document.getElementById('history-content');
  content.innerHTML = item.history.map(h => `
    <div class="p-3 bg-slate-950/80 rounded-xl border border-slate-800 space-y-1 hover:border-slate-700 transition-colors">
      <div class="flex items-center justify-between font-semibold text-slate-200">
        <span>${h.action}</span>
        <span class="text-sky-400 font-mono text-[10px] bg-sky-500/10 px-2 py-0.5 rounded-full border border-sky-500/20">${h.date}</span>
      </div>
      <p class="text-slate-400 text-[10px] flex items-center gap-1"><i data-lucide="user" class="w-3 h-3 text-slate-500"></i> Usuario: ${h.user}</p>
    </div>
  `).join('');

  const modal = document.getElementById('modal-history');
  modal.classList.remove('hidden');
  modal.firstElementChild.classList.add('animate-fade-in-scale');
}

// ENCARGADOS RENDER
function renderProviders() {
  const grid = document.getElementById('providers-grid');
  grid.innerHTML = providersData.map(p => `
    <div class="glass-card glass-card-interactive p-4 rounded-xl border border-slate-800 space-y-3">
      <div class="flex items-start justify-between">
        <div>
          <h4 class="font-bold text-white text-sm tracking-tight">${p.name}</h4>
          <p class="text-xs text-slate-400">${p.service}</p>
        </div>
        <span class="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm">
          ${p.status}
        </span>
      </div>
      <div class="pt-2 border-t border-slate-800/80 text-[11px] space-y-1.5 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/60">
        <div class="flex justify-between items-center"><span class="text-slate-400">Anexo Art. 15 bis:</span> <span class="font-medium text-emerald-400 flex items-center gap-1"><i data-lucide="check-circle" class="w-3 h-3"></i> ${p.contract}</span></div>
        <div class="flex justify-between items-center"><span class="text-slate-400">Servidores Nube:</span> <span class="text-sky-400 font-mono text-[10px]">${p.region}</span></div>
        <div class="flex justify-between items-center"><span class="text-slate-400">Estado DPIA / EIPD:</span> <span class="text-purple-300 font-bold bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">${p.dpiaStatus}</span></div>
      </div>
      <button onclick="generateArt15Clause('${p.name}')" class="w-full py-2 text-xs font-semibold bg-slate-800/80 hover:bg-sky-600 hover:text-white text-sky-400 rounded-lg transition-all border border-slate-700/80 flex items-center justify-center gap-1.5 shadow-sm">
        <i data-lucide="file-text" class="w-3.5 h-3.5"></i>
        <span>Ver Cláusulas Tipo Art. 15 bis</span>
      </button>
    </div>
  `).join('');
  lucide.createIcons();
}

// POLICIES RENDER
function renderPolicies() {
  const pgContainer = document.getElementById('pg-list');
  const peContainer = document.getElementById('pe-list');

  pgContainer.innerHTML = generalPolicies.map(p => `
    <div class="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-sky-500/30 transition-all">
      <div class="flex items-center gap-2">
        <span class="font-mono text-sky-400 font-bold text-xs bg-sky-500/10 px-2 py-0.5 rounded-md border border-sky-500/20">${p.code}</span>
        <span class="text-slate-200 font-medium text-xs">${p.name}</span>
      </div>
      <span class="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
        ${p.status}
      </span>
    </div>
  `).join('');

  peContainer.innerHTML = specificPolicies.map(p => `
    <div class="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-emerald-500/30 transition-all">
      <div class="flex items-center gap-2">
        <span class="font-mono text-emerald-400 font-bold text-xs bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">${p.code}</span>
        <span class="text-slate-200 font-medium text-xs">${p.name}</span>
      </div>
      <span class="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
        ${p.status}
      </span>
    </div>
  `).join('');
}

// AI CHAT LOGIC
function sendChatMessage() {
  const input = document.getElementById('chat-input');
  const query = input.value.trim();
  if(!query) return;

  appendChatMessage('user', query);
  input.value = '';

  setTimeout(() => {
    let aiReply = "Según el marco normativo de la Ley N° 21.719 y la guía REUNA, dicha actividad requiere la aplicación de los 15 campos oficiales, garantizando base legal explícita y cláusula contractual con proveedores conforme al Art. 15 bis.";
    if (query.toLowerCase().includes("investigación") || query.toLowerCase().includes("salud")) {
      aiReply = "Para datos de salud en investigación científica (Art. 16 y Art. 12), es obligatorio contar con la aprobación previa del Comité de Ética Científica (CEC), Consentimiento Informado explícito con cláusula de revocación y seudonimización estricta.";
    } else if (query.toLowerCase().includes("deserción") || query.toLowerCase().includes("algoritmo")) {
      aiReply = "Los modelos predictivos de deserción académica están regulados por el Art. 8° bis (Decisiones Automatizadas). Exigen una Ficha de Perfilamiento con derecho a revisión humana y explicabilidad del algoritmo.";
    }
    appendChatMessage('ai', aiReply);
  }, 700);
}

function sendQuickPrompt(promptText) {
  document.getElementById('chat-input').value = promptText;
  sendChatMessage();
}

function appendChatMessage(sender, text) {
  const container = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = "flex gap-3";

  if(sender === 'user') {
    div.innerHTML = `
      <div class="ml-auto bg-sky-600 text-white p-3 rounded-xl text-xs max-w-xl">
        ${text}
      </div>
    `;
  } else {
    div.innerHTML = `
      <div class="w-7 h-7 rounded-lg bg-emerald-600/30 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-xs font-bold flex-shrink-0">
        IA
      </div>
      <div class="bg-slate-900 border border-slate-800 p-3 rounded-xl text-xs text-slate-200 max-w-xl">
        ${text}
      </div>
    `;
  }

  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

// MODALS & ACTIONS
function openNewRatModal() {
  editingRatId = null;
  document.getElementById('modal-rat-title').textContent = "Nueva Ficha RAT";
  document.getElementById('field-1').value = "";
  document.getElementById('field-5').value = "";
  const modal = document.getElementById('modal-rat');
  modal.classList.remove('hidden');
  modal.firstElementChild.classList.add('animate-fade-in-scale');
}

function closeRatModal() {
  document.getElementById('modal-rat').classList.add('hidden');
}

let editingRatId = null;

// EDIT RAT ITEM PRE-POPULATION
function editRatItem(id) {
  const item = ratData.find(i => i.id === id);
  if(!item) return;

  editingRatId = id;
  document.getElementById('modal-rat-title').textContent = `Editar Ficha RAT (${item.id})`;
  
  document.getElementById('meta-steward').value = item.steward || "";
  document.getElementById('meta-status').value = item.status || "Aprobado DPD";
  document.getElementById('meta-version').value = item.version || "v2.0";
  document.getElementById('meta-minors').value = item.minors || "No";

  document.getElementById('field-1').value = item.nombre || "";
  document.getElementById('field-2').value = item.responsable || "Universidad Central de Chile";
  document.getElementById('field-3').value = item.contactoDpd || "dpd@ucentral.cl";
  document.getElementById('field-4').value = item.area || "Matrícula";
  document.getElementById('field-5').value = item.finalidad || "";
  document.getElementById('field-6').value = item.cicloOperativo || "";
  document.getElementById('field-7').value = item.titulares || "";
  document.getElementById('field-8').value = item.datos || "";
  document.getElementById('field-9').value = item.origen || "";
  document.getElementById('field-10').value = item.encargado || "";
  document.getElementById('field-11').value = item.baseLegal || "Ejecución de Contrato";
  document.getElementById('field-12').value = item.transferencias || "";
  document.getElementById('field-13').value = item.plazo || "";
  document.getElementById('field-14').value = item.seguridad || "";
  document.getElementById('field-15').value = item.perfilamiento || "No aplica";

  const modal = document.getElementById('modal-rat');
  modal.classList.remove('hidden');
  modal.firstElementChild.classList.add('animate-fade-in-scale');
}

// SAVE RAT (NEW OR EDIT UPDATE)
function saveRatActivity() {
  const name = document.getElementById('field-1').value;
  const area = document.getElementById('field-4').value;
  const finalidad = document.getElementById('field-5').value;

  if(!name || !finalidad) {
    showToast("Complete los campos obligatorios", true);
    return;
  }

  const newId = "RAT-" + area.substr(0,3).toUpperCase() + "-0" + (ratData.length + 1);

  const newItem = {
    id: newId,
    nombre: name,
    area: area,
    steward: document.getElementById('meta-steward').value,
    status: document.getElementById('meta-status').value,
    version: document.getElementById('meta-version').value,
    minors: document.getElementById('meta-minors').value,
    lastAudit: new Date().toISOString().split('T')[0],
    finalidad: finalidad,
    titulares: document.getElementById('field-7').value || "Comunidad Universitaria",
    datos: document.getElementById('field-8').value || "Datos Identificatorios",
    sensible: (document.getElementById('field-8').value || "").toLowerCase().includes("salud"),
    baseLegal: document.getElementById('field-11').value,
    encargado: document.getElementById('field-10').value || "Interno",
    plazo: document.getElementById('field-13').value || "5 años",
    perfilamiento: document.getElementById('field-15').value,
    history: [{ date: new Date().toISOString().split('T')[0], user: "DPD Institucional", action: "Creación e ingreso inicial al RAT" }]
  };

  ratData.unshift(newItem);
  renderRatTable(ratData);
  closeRatModal();
  showToast(`Actividad ${newId} registrada e ingresada al RAT`);
}

function deleteRatItem(id) {
  ratData = ratData.filter(i => i.id !== id);
  renderRatTable(ratData);
  showToast("Tratamiento eliminado del Registro");
}

function openImportModal() {
  const modal = document.getElementById('modal-import');
  modal.classList.remove('hidden');
  modal.firstElementChild.classList.add('animate-fade-in-scale');
}

function executeImportSimulated() {
  document.getElementById('modal-import').classList.add('hidden');
  showToast("Carga masiva procesada: 12 nuevos tratamientos ingresados");
}

function exportSignedAPDPReport() {
  showToast("Generando expediente RAT oficial firmado digitalmente para la APDP (XML/PDF)...");
}

function generateArt15Clause(providerName) {
  showToast(`Cláusulas tipo Art. 15 bis generadas para ${providerName}`);
}

function applyProrrogaArco() {
  showToast("Prórroga legal de +30 días corridos otorgada (Art. 11°)");
}

function resolveArco() {
  showToast("Solicitud ARCO+K resuelta y notificada al titular");
}

function simulateNewArco() {
  showToast("Nueva solicitud de Oposición simulada (Contador 30 días activado)");
}

function showToast(msg, isError = false) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-message').textContent = msg;
  
  toast.className = `fixed bottom-5 right-5 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 transform translate-y-0 opacity-100 transition-all duration-300 z-50 ${isError ? 'bg-red-600' : 'bg-emerald-600'}`;
  
  setTimeout(() => {
    toast.className = toast.className.replace('translate-y-0 opacity-100', 'translate-y-20 opacity-0');
  }, 3000);
}

// INITIALIZE CHARTS (THEME AWARE)
let areaChartInstance = null;
let legalBasisChartInstance = null;

function initCharts() {
  const canvas1 = document.getElementById('ratAreaChart');
  const canvas2 = document.getElementById('legalBasisChart');
  if (!canvas1 || !canvas2) return;

  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const textColor = isLight ? '#475569' : '#94a3b8';
  const gridColor = isLight ? '#e2e8f0' : 'rgba(30, 41, 59, 0.6)';
  const doughnutBorder = isLight ? '#ffffff' : '#0f172a';

  if (areaChartInstance) areaChartInstance.destroy();
  if (legalBasisChartInstance) legalBasisChartInstance.destroy();

  const ctx1 = canvas1.getContext('2d');
  
  // Create Gradients for Bar Chart
  const gradSky = ctx1.createLinearGradient(0, 0, 0, 250);
  gradSky.addColorStop(0, '#38bdf8');
  gradSky.addColorStop(1, '#0284c7');

  const gradEmerald = ctx1.createLinearGradient(0, 0, 0, 250);
  gradEmerald.addColorStop(0, '#34d399');
  gradEmerald.addColorStop(1, '#059669');

  const gradAmber = ctx1.createLinearGradient(0, 0, 0, 250);
  gradAmber.addColorStop(0, '#fbbf24');
  gradAmber.addColorStop(1, '#d97706');

  const gradPurple = ctx1.createLinearGradient(0, 0, 0, 250);
  gradPurple.addColorStop(0, '#a78bfa');
  gradPurple.addColorStop(1, '#7c3aed');

  const gradPink = ctx1.createLinearGradient(0, 0, 0, 250);
  gradPink.addColorStop(0, '#f472b6');
  gradPink.addColorStop(1, '#db2777');

  areaChartInstance = new Chart(ctx1, {
    type: 'bar',
    data: {
      labels: ['Matrícula', 'Docencia', 'RRHH', 'Investigación', 'Extensión'],
      datasets: [{
        label: 'Tratamientos Auditados',
        data: [6, 8, 5, 4, 3],
        backgroundColor: [gradSky, gradEmerald, gradAmber, gradPurple, gradPink],
        borderRadius: 8,
        borderSkipped: false,
        maxBarThickness: 45
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { 
        legend: { display: false },
        tooltip: {
          backgroundColor: isLight ? '#ffffff' : '#0f172a',
          titleColor: isLight ? '#0f172a' : '#f8fafc',
          bodyColor: isLight ? '#334155' : '#cbd5e1',
          borderColor: isLight ? '#cbd5e1' : '#334155',
          borderWidth: 1,
          padding: 10,
          displayColors: false,
          cornerRadius: 8
        }
      },
      scales: {
        x: { ticks: { color: textColor, font: { family: 'Inter', size: 11, weight: '500' } }, grid: { display: false } },
        y: { ticks: { color: textColor, font: { family: 'Inter', size: 11 } }, grid: { color: gridColor } }
      }
    }
  });

  const ctx2 = canvas2.getContext('2d');
  legalBasisChartInstance = new Chart(ctx2, {
    type: 'doughnut',
    data: {
      labels: ['Ejecución Contrato', 'Obligación Legal', 'Consentimiento', 'Interés Legítimo'],
      datasets: [{
        data: [10, 8, 5, 3],
        backgroundColor: ['#0284c7', '#10b981', '#f59e0b', '#8b5cf6'],
        borderWidth: 3,
        borderColor: doughnutBorder,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: { 
          position: 'bottom', 
          labels: { 
            color: isLight ? '#334155' : '#cbd5e1', 
            font: { family: 'Inter', size: 10, weight: '500' },
            padding: 15,
            usePointStyle: true,
            pointStyle: 'circle'
          } 
        },
        tooltip: {
          backgroundColor: isLight ? '#ffffff' : '#0f172a',
          titleColor: isLight ? '#0f172a' : '#f8fafc',
          bodyColor: isLight ? '#334155' : '#cbd5e1',
          borderColor: isLight ? '#cbd5e1' : '#334155',
          borderWidth: 1,
          padding: 10,
          cornerRadius: 8
        }
      }
    }
  });
}

// USER PROFILE DROPDOWN & PREFERENCES
function toggleUserDropdown() {
  const menu = document.getElementById('user-dropdown-menu');
  const btn = document.getElementById('user-badge');
  const arrow = document.getElementById('user-dropdown-arrow');
  if(!menu || !btn) return;

  const isHidden = menu.classList.contains('hidden');
  if(isHidden) {
    const rect = btn.getBoundingClientRect();
    menu.style.top = `${rect.bottom + 8}px`;
    menu.style.right = `${window.innerWidth - rect.right}px`;
    menu.style.left = 'auto';
    menu.classList.remove('hidden');
    if(arrow) arrow.style.transform = 'rotate(180deg)';
  } else {
    menu.classList.add('hidden');
    if(arrow) arrow.style.transform = 'rotate(0deg)';
  }
}

// Close dropdown on outside click
document.addEventListener('click', function(e) {
  const userBadge = document.getElementById('user-badge');
  const menu = document.getElementById('user-dropdown-menu');
  if(menu && !menu.classList.contains('hidden') && userBadge && !userBadge.contains(e.target) && !menu.contains(e.target)) {
    menu.classList.add('hidden');
    const arrow = document.getElementById('user-dropdown-arrow');
    if(arrow) arrow.style.transform = 'rotate(0deg)';
  }
});

function openPreferencesModal() {
  const menu = document.getElementById('user-dropdown-menu');
  if(menu) menu.classList.add('hidden');
  const arrow = document.getElementById('user-dropdown-arrow');
  if(arrow) arrow.style.transform = 'rotate(0deg)';

  const modal = document.getElementById('modal-preferences');
  if(modal) {
    modal.classList.remove('hidden');
  }
}

function closePreferencesModal() {
  const modal = document.getElementById('modal-preferences');
  if(modal) modal.classList.add('hidden');
}

function setThemeMode(mode) {
  localStorage.setItem('datagov-theme', mode);
  
  let effectiveTheme = mode;
  if(mode === 'auto') {
    effectiveTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  document.documentElement.setAttribute('data-theme', effectiveTheme);

  // Update button highlights
  document.querySelectorAll('.pref-mode-btn').forEach(btn => {
    btn.classList.remove('border-sky-500/40', 'bg-slate-900', 'text-white');
    btn.classList.add('border-slate-800', 'bg-slate-950/40', 'text-slate-400');
  });

  const activeBtn = document.getElementById(`theme-btn-${mode}`);
  if(activeBtn) {
    activeBtn.classList.add('border-sky-500/40', 'bg-slate-900', 'text-white');
    activeBtn.classList.remove('border-slate-800', 'bg-slate-950/40', 'text-slate-400');
  }

  initCharts();
  showToast(`Modo de pantalla aplicado: ${mode.toUpperCase()}`);
}

function setColorPalette(palette) {
  localStorage.setItem('datagov-palette', palette);
  document.documentElement.setAttribute('data-palette', palette);

  document.querySelectorAll('.pref-palette-btn').forEach(btn => {
    btn.classList.remove('border-sky-500/40', 'bg-slate-900', 'text-white');
    btn.classList.add('border-slate-800', 'bg-slate-950/40', 'text-slate-300');
  });

  const activeBtn = document.getElementById(`palette-btn-${palette}`);
  if(activeBtn) {
    activeBtn.classList.add('border-sky-500/40', 'bg-slate-900', 'text-white');
    activeBtn.classList.remove('border-slate-800', 'bg-slate-950/40', 'text-slate-300');
  }

  showToast(`Paleta de colores aplicada: ${palette.toUpperCase()}`);
}

// LOAD SAVED PREFERENCES ON INITIALIZATION
document.addEventListener('DOMContentLoaded', function() {
  const savedTheme = localStorage.getItem('datagov-theme') || 'dark';
  const savedPalette = localStorage.getItem('datagov-palette') || 'default';
  
  setThemeMode(savedTheme);
  setColorPalette(savedPalette);
});

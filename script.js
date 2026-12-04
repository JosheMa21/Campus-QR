// Coordenadas calculadas y calibradas para el croquis del campus
const URL_PUBLICA = '[https://qr.mpialtd.com/r/s/d_06a9bb810ff2cae7e4e1eda1]'; // Dirección pública del proyecto (la misma que codifica el QR)
const ORIGEN = [997, 664]; // Entrada Principal en el croquis (viewBox 1376 x 768)
const EDIF_DE = {
    'entrada': 'entrada',
    'edif-a': 'A',
    'anexo-a-norte': 'A',
    'anexo-a-sur': 'A',
    'atrio': 'ittla',
    'edif-b': 'B',
    'edif-h': 'H'
};
const PASOS_A = '1. Inicia en la Entrada Principal.<br>2. Avanza unos pasos al frente y gira a la derecha.<br>3. El Edificio A queda de frente, junto a los edificios U y V.';
const RUTAS_MAPA = {
    'entrada': {
        d: 'M 997,664 L 997,664',
        dest: [997, 664],
        badge: 'PUNTO DE PARTIDA',
        title: 'Entrada Principal',
        desc: 'Aquí da inicio tu recorrido. Todos los senderos y edificios se conectan a partir de este acceso.',
        detail: 'Av. Instituto Tecnológico s/n',
        pasos: 'Te encuentras en la Entrada Principal del campus.'
    },
    'edif-a': {
        d: 'M 997,664 L 997,654 L 1060,654 L 1060,637',
        dest: [1060, 637],
        badge: 'SERVICIOS ESCOLARES · ATENCIÓN ESTUDIANTIL',
        title: 'Anexo (A)',
        desc: 'Edificio donde se tramitan inscripciones, constancias, historiales académicos y credenciales; también concentra orientación al estudiante, tutorías y trámites de apoyo.',
        detail: 'Frente a la entrada principal, a la derecha.',
        pasos: PASOS_A
    },
    'anexo-a-norte': {
        d: 'M 997,664 L 997,654 L 1060,654 L 1060,637',
        dest: [1060, 637],
        badge: 'SERVICIOS ESCOLARES',
        title: 'Anexo (A) Norte',
        desc: 'Edificio donde se tramitan inscripciones, constancias, historiales académicos y credenciales.',
        detail: 'Edificio A, inmediato a la entrada principal.',
        pasos: PASOS_A
    },
    'anexo-a-sur': {
        d: 'M 997,664 L 997,654 L 1060,654 L 1060,637',
        dest: [1060, 637],
        badge: 'ATENCIÓN ESTUDIANTIL',
        title: 'Anexo (A) Sur',
        desc: 'Oficinas de orientación al estudiante, tutorías y trámites de apoyo.',
        detail: 'Edificio A, inmediato a la entrada principal.',
        pasos: PASOS_A
    },
    'atrio': {
        d: 'M 997,664 L 1007,654 L 1007,558 L 954,558 L 954,547',
        dest: [954, 547],
        badge: 'PLAZA DE GRADUACIÓN',
        title: 'Atrio ITTLA (Celebración)',
        desc: 'Explanada ovalada central donde los recién graduados celebran su titulación con toga, birrete y familiares.',
        detail: 'Plaza central, entre el Acceso y el Edificio B.',
        pasos: '1. Inicia en la Entrada Principal.<br>2. Avanza al frente por el pasillo entre el edificio Acceso (izquierda) y el Edificio A (derecha).<br>3. Al rebasar el edificio Acceso, gira a la izquierda.<br>4. El atrio ovalado ITTLA queda frente a ti.'
    },
    'edif-b': {
        d: 'M 997,664 L 1007,654 L 1007,515 L 1038,515',
        dest: [1038, 515],
        badge: 'DIVISIÓN DE ESTUDIOS & AULAS',
        title: 'Edificio B',
        desc: 'Aulas de clases, coordinación de carreras profesionales y residencias.',
        detail: 'Al este del atrio ITTLA.',
        pasos: '1. Inicia en la Entrada Principal.<br>2. Avanza al frente por el pasillo entre el edificio Acceso (izquierda) y el Edificio A (derecha).<br>3. Al pasar el atrio ITTLA, que queda a tu izquierda, gira a la derecha.<br>4. El Edificio B queda frente a ti.'
    },
    'edif-h': {
        d: 'M 997,664 L 1007,654 L 1012,515 L 1020,430 L 1020,350 L 918,349',
        dest: [918, 349],
        badge: 'AULAS DEPARTAMENTALES',
        title: 'Edificio H',
        desc: 'Edificio de aulas para materias de ingeniería y asignaturas departamentales.',
        detail: 'Zona central-norte del campus, junto al Edificio L.',
        pasos: '1. Inicia en la Entrada Principal.<br>2. Avanza al norte por el pasillo entre el edificio Acceso y el Edificio A, y luego entre el atrio ITTLA y el Edificio B.<br>3. Sigue el sendero hacia el norte hasta llegar al sendero horizontal (el Edificio C queda a tu derecha).<br>4. Gira a la izquierda; el Edificio H queda frente a ti.'
    },
    'idiomas': {
        d: '',
        dest: null,
        badge: 'CENTRO DE IDIOMAS',
        title: 'Centro de Idiomas',
        desc: 'Laboratorios de aprendizaje de idiomas, cursos extracurriculares y certificaciones de inglés.',
        detail: 'Ubicación pendiente de marcar en el croquis actualizado.',
        pasos: 'Este espacio aún no está señalado en el croquis actualizado, por lo que todavía no se puede trazar la ruta.'
    }
};

const RUTAS_AUTO = {
    "E": { "d": "M 997,664 L 936,658 L 918,640 L 914,512 L 888,486 L 888,460 L 860,434 L 860,356 L 872,344 L 872,130 L 836,106", "dest": [836, 106] },
    "Y": { "d": "M 997,664 L 936,658 L 918,640 L 914,512 L 888,486 L 888,460 L 860,434 L 860,356 L 872,344 L 872,130 L 860,118 L 738,116 L 704,146 L 670,138", "dest": [670, 138] },
    "W": { "d": "M 997,664 L 936,658 L 918,640 L 914,512 L 888,486 L 888,460 L 860,434 L 860,356 L 872,344 L 872,130 L 860,118 L 746,116 L 712,150 L 712,198 L 700,210 L 654,204", "dest": [654, 204] },
    "G": { "d": "M 997,664 L 936,658 L 918,640 L 914,512 L 888,486 L 888,460 L 860,434 L 860,356 L 872,344 L 872,172 L 860,160 L 834,160", "dest": [834, 160] },
    "P": { "d": "M 997,664 L 936,658 L 918,640 L 914,512 L 888,486 L 888,460 L 860,434 L 860,356 L 872,344 L 872,162 L 924,160", "dest": [924, 160] },
    "N": { "d": "M 997,664 L 984,664 L 980,660 L 966,660 L 964,658 L 936,658 L 918,640 L 918,556 L 914,552 L 914,512 L 888,486 L 888,460 L 884,456 L 780,456 L 760,436 L 760,356 L 750,346 L 750,344 L 706,300 L 704,302 L 660,302 L 658,304 L 652,304 L 646,298 L 520,298", "dest": [520, 298] },
    "Ñ": { "d": "M 997,664 L 936,658 L 918,640 L 914,512 L 888,486 L 888,460 L 860,434 L 860,356 L 872,344 L 872,130 L 860,118 L 746,116 L 712,150 L 712,198 L 700,210 L 666,210 L 654,236", "dest": [654, 236] },
    "S": { "d": "M 997,664 L 936,658 L 918,640 L 914,512 L 888,486 L 888,460 L 860,434 L 860,356 L 872,344 L 872,270 L 862,260 L 846,260", "dest": [846, 260] },
    "F": { "d": "M 997,664 L 996,454 L 1016,434 L 1016,354 L 986,352 L 976,342 L 976,284", "dest": [976, 284] },
    "T1": { "d": "M 997,664 L 996,454 L 1016,434 L 1016,354 L 986,352 L 976,342 L 976,304 L 1040,302 L 1058,290", "dest": [1058, 290] },
    "T2": { "d": "M 997,664 L 996,454 L 1016,434 L 1016,354 L 986,352 L 976,342 L 976,304 L 1112,300", "dest": [1112, 300] },
    "Q": { "d": "M 997,664 L 896,664 L 876,644 L 802,632 L 772,604 L 770,458 L 748,436 L 748,356 L 706,356", "dest": [706, 356] },
    "L": { "d": "M 997,664 L 936,658 L 918,640 L 914,512 L 888,486 L 888,460 L 860,434 L 860,418 L 838,402", "dest": [838, 402] },
    "H": { "d": "M 997,664 L 996,454 L 1016,434 L 1016,354 L 926,352", "dest": [926, 352] },
    "C": { "d": "M 997,664 L 996,454 L 1026,422 L 1026,360 L 1040,358", "dest": [1040, 358] },
    "J": { "d": "M 997,664 L 996,460 L 992,456 L 972,456 L 954,438 L 944,438 L 942,434", "dest": [942, 434] },
    "O": { "d": "M 997,664 L 896,664 L 876,644 L 798,630 L 772,604 L 770,598 L 770,458 L 748,436 L 748,408 L 664,408 L 658,414", "dest": [658, 414] },
    "R": { "d": "M 997,664 L 896,664 L 876,644 L 802,632 L 772,604 L 770,570 L 746,546", "dest": [746, 546] },
    "X": { "d": "M 997,664 L 896,664 L 876,644 L 802,632 L 772,604 L 770,458 L 748,436 L 748,408 L 668,408 L 668,472 L 660,482 L 498,482 L 488,490", "dest": [488, 490] },
    "Z": { "d": "M 997,664 L 896,664 L 876,644 L 802,632 L 772,604 L 770,458 L 748,436 L 748,408 L 668,408 L 668,472 L 660,482 L 508,482 L 486,514 L 462,514 L 432,536 L 384,536 L 384,524 L 316,456", "dest": [316, 456] },
    "I": { "d": "M 997,664 L 896,664 L 876,644 L 802,632 L 772,604 L 770,458 L 748,436 L 748,408 L 668,408 L 668,472 L 660,482 L 508,482 L 486,514 L 462,514 L 432,536 L 278,536 L 276,510 L 264,498 L 190,498", "dest": [190, 498] },
    "M": { "d": "M 997,664 L 896,664 L 876,644 L 802,632 L 778,606", "dest": [778, 606] },
    "K": { "d": "M 997,664 L 936,658 L 886,606", "dest": [886, 606] },
    "U": { "d": "M 997,664 L 1070,664 L 1092,642 L 1096,606", "dest": [1096, 606] },
    "V": { "d": "M 997,664 L 1088,664 L 1136,614", "dest": [1136, 614] },
    "campo": { "d": "M 997,664 L 896,664 L 876,644 L 802,632 L 772,604 L 770,458 L 748,436 L 748,408 L 668,408 L 668,472 L 660,482 L 508,482 L 486,514 L 462,514 L 432,536 L 400,536 L 400,436 L 330,366", "dest": [330, 366] },
    "B": { "d": "M 997,664 L 996,594 L 1032,560", "dest": [1032, 560] },
    "A": { "d": "M 997,664 L 1026,642", "dest": [1026, 642] },
    "acceso": { "d": "M 997,664 L 986,642", "dest": [986, 642] },
    "ittla": { "d": "M 997,664 L 992,554", "dest": [992, 554] }
};

const $ = id => document.getElementById(id);
let mapZoom = 1, mapFull = false;

// ---- Zoom y pantalla completa ----
const anchoBase = () => {
    const vp = $('map-viewport');
    return mapFull ? Math.min(vp.clientWidth, vp.clientHeight * 1376 / 768) : vp.clientWidth;
};

function aplicarZoom(z, fx, fy) {
    const vp = $('map-viewport'), sv = $('croquis-svg');
    fx = fx == null ? vp.clientWidth / 2 : fx;
    fy = fy == null ? vp.clientHeight / 2 : fy;
    const vr = vp.getBoundingClientRect(), sr = sv.getBoundingClientRect();
    const rx = (vr.left + fx - sr.left) / sr.width, ry = (vr.top + fy - sr.top) / sr.height;
    mapZoom = Math.min(5, Math.max(1, z));
    sv.style.width = Math.round(anchoBase() * mapZoom) + 'px';
    const s2 = sv.getBoundingClientRect();
    vp.scrollLeft += s2.left + rx * s2.width - (vr.left + fx);
    vp.scrollTop += s2.top + ry * s2.height - (vr.top + fy);
}

function zoomMapa(f) {
    aplicarZoom(f === 0 ? 1 : mapZoom * f);
}

function centrarMapa(x, y, suave = true) {
    const vp = $('map-viewport'), k = $('croquis-svg').clientWidth / 1376;
    vp.scrollTo({ left: x * k - vp.clientWidth / 2, top: y * k - vp.clientHeight / 2, behavior: suave ? 'smooth' : 'auto' });
}

function zoomInicial() {
    if (window.innerWidth < 600 && !mapFull) {
        aplicarZoom(2);
        centrarMapa(1000, 520, false);
    } else {
        aplicarZoom(1);
    }
}

function alternarPantallaCompleta(abrir) {
    mapFull = abrir === undefined ? !mapFull : !!abrir;
    $('croquis-container').classList.toggle('is-full', mapFull);
    document.documentElement.classList.toggle('map-open', mapFull);
    $('btn-full').setAttribute('aria-pressed', mapFull);
    requestAnimationFrame(() => {
        zoomInicial();
        if (!mapFull) $('croquis-container').scrollIntoView({ block: 'nearest' });
    });
}

// ---- Selección de edificios y rutas ----
function marcarEdificio(clave) {
    document.querySelectorAll('.map-building').forEach(el => el.classList.remove('active'));
    const el = $('b-' + clave);
    if (el && clave !== 'entrada') el.classList.add('active');
}

function dibujarRuta(d, dest, esEntrada) {
    const hay = !!d;
    $('route-bg').setAttribute('d', d || '');
    $('route-line').setAttribute('d', d || '');
    $('pin-origin').style.display = hay ? 'block' : 'none';
    const pin = $('pin-dest');
    if (hay && dest && !esEntrada) {
        pin.style.display = 'block';
        pin.setAttribute('cx', dest[0]);
        pin.setAttribute('cy', dest[1]);
    } else {
        pin.style.display = 'none';
    }
    $('route-banner').style.display = (hay && !esEntrada) ? 'flex' : 'none';
    if (hay && dest && mapZoom > 1) centrarMapa(dest[0], dest[1]);
}

function mostrarInfo(badge, titulo, desc, detalle, pasos) {
    $('map-badge').innerText = badge;
    $('map-info-title').innerText = titulo;
    $('fs-title').innerText = titulo;
    $('map-info-desc').innerText = desc;
    $('map-info-detail').innerText = detalle;
    $('route-steps-container').style.display = pasos ? 'block' : 'none';
    if (pasos) $('route-instructions').innerHTML = pasos;
    if (!mapFull) $('croquis-container').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Función para trazar la ruta animada en el croquis
function trazarRuta(idDestino, tituloPersonalizado, instruccionesPersonalizadas) {
    const info = RUTAS_MAPA[idDestino];
    if (!info) return;
    const clave = EDIF_DE[idDestino], esEntrada = idDestino === 'entrada';
    const auto = RUTAS_AUTO[clave];
    marcarEdificio(clave);
    dibujarRuta(esEntrada ? info.d : (auto ? auto.d : ''), auto ? auto.dest : null, esEntrada);
    mostrarInfo(info.badge, tituloPersonalizado || info.title, info.desc, info.detail, instruccionesPersonalizadas || info.pasos);
}

// Cualquier edificio del croquis: identifica su ubicación y traza la ruta desde la Entrada Principal
function seleccionarEdificio(k) {
    const ruta = { B: 'edif-b', H: 'edif-h', A: 'edif-a', ittla: 'atrio', entrada: 'entrada' }[k];
    if (ruta) return trazarRuta(ruta);
    const auto = RUTAS_AUTO[k];
    const nombre = { campo: 'Campo deportivo', acceso: 'Acceso' }[k] || 'Edificio ' + k.replace(/\d/, '');
    marcarEdificio(k);
    dibujarRuta(auto ? auto.d : '', auto ? auto.dest : null, false);
    mostrarInfo(
        'CROQUIS DEL CAMPUS',
        nombre,
        'Este lugar aún no tiene información registrada en la guía; el croquis muestra su ubicación y el camino para llegar.',
        'Punto de partida: Entrada Principal.',
        auto ? '1. Inicia en la Entrada Principal (punto verde).<br>2. Sigue la línea azul del mapa.<br>3. El punto rojo marca el acceso más cercano a ' + nombre + '.' : 'No hay ruta disponible para este lugar.'
    );
}

function copiarEnlace(e) {
    if (e) e.preventDefault();
    const aviso = ok => {
        const b = $('btn-copiar');
        if (b) {
            const t = b.innerText;
            b.innerText = ok ? 'Enlace copiado ✓' : URL_PUBLICA;
            setTimeout(() => b.innerText = t, 2500);
        }
    };
    const respaldo = () => {
        const t = document.createElement('textarea');
        t.value = URL_PUBLICA;
        document.body.appendChild(t);
        t.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (_) {}
        t.remove();
        aviso(ok);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(URL_PUBLICA).then(() => aviso(true), respaldo);
    } else {
        respaldo();
    }
}

function compartirGuia(e) {
    if (e) e.preventDefault();
    if (navigator.share) {
        navigator.share({ title: 'Campus QR', text: 'Guía de trámites, horarios y mapa del campus', url: URL_PUBLICA }).catch(() => {});
    } else {
        copiarEnlace();
    }
}

// Trazar ruta desde un trámite seleccionado
function trazarRutaDesdeTramite(edificioNombre, ubicacionTexto) {
    const edif = (edificioNombre || '').toLowerCase();
    let key = 'anexo-a-norte';
    if (edif.includes('idiomas')) key = 'idiomas';
    else if (edif.includes('h')) key = 'edif-h';
    else if (edif.includes('b')) key = 'edif-b';
    else if (edif.includes('atrio') || edif.includes('ittla')) key = 'atrio';
    else if (edif.includes('sur')) key = 'anexo-a-sur';

    trazarRuta(
        key,
        `${edificioNombre} - Trámites`,
        `<strong>Cómo llegar desde la Entrada Principal:</strong><br>${RUTAS_MAPA[key].pasos}<br><br>📍 <strong>Lugar específico:</strong> ${ubicacionTexto}`
    );
}

// Restablecer mapa
function limpiarRuta() {
    const routeBg = document.getElementById('route-bg');
    const routeLine = document.getElementById('route-line');
    const pinOrigin = document.getElementById('pin-origin');
    const pinDest = document.getElementById('pin-dest');
    const banner = document.getElementById('route-banner');

    if (routeBg) routeBg.setAttribute('d', '');
    if (routeLine) routeLine.setAttribute('d', '');
    if (pinOrigin) pinOrigin.style.display = 'none';
    if (pinDest) pinDest.style.display = 'none';
    if (banner) banner.style.display = 'none';

    document.querySelectorAll('.map-building').forEach(el => el.classList.remove('active'));

    const containerPasos = document.getElementById('route-steps-container');
    const badgeEl = document.getElementById('map-badge');
    const titleEl = document.getElementById('map-info-title');
    const descEl = document.getElementById('map-info-desc');
    const detailEl = document.getElementById('map-info-detail');

    if (containerPasos) containerPasos.style.display = 'none';
    if (badgeEl) badgeEl.innerText = 'CAMPUS ITTLA';
    if (titleEl) titleEl.innerText = 'Plano General';
    if (descEl) descEl.innerText = 'Selecciona cualquier salón en tu horario o edificio en el croquis para ver la ruta guiada desde la Entrada Principal.';
    if (detailEl) detailEl.innerText = 'Av. Instituto Tecnológico s/n, Col. La Comunidad, Tlalnepantla de Baz.';
}

// Búsqueda en vivo de Trámites
function filtrarTramites() {
    const input = document.getElementById('buscador-tramites').value.toLowerCase();
    const tramites = document.querySelectorAll('.tramite-item');
    const noResults = document.getElementById('no-results');
    let hayResultados = false;

    tramites.forEach(tramite => {
        const titulo = tramite.querySelector('h4').innerText.toLowerCase();
        const area = tramite.querySelector('p').innerText.toLowerCase();

        if (titulo.includes(input) || area.includes(input)) {
            tramite.style.display = 'flex';
            hayResultados = true;
        } else {
            tramite.style.display = 'none';
        }
    });

    noResults.style.display = hayResultados ? 'none' : 'block';
}

// Mostrar detalle de trámite y permitir ver la ruta
function mostrarTramite(titulo, area, edif, ubicacion, listaLlevar) {
    const panel = document.getElementById('panel-detalle');

    let llevarHTML = '';
    listaLlevar.forEach(item => {
        llevarHTML += `<li>${item}</li>`;
    });

    panel.innerHTML = `
        <p class="td-header">FICHA DE TRÁMITE / DOCUMENTOS</p>
        <h3 class="td-title">${titulo}</h3>
        <p style="color: #64748b;">Orientación para tu trámite en el instituto.</p>

        <div class="td-box">
            <p class="td-label">📍 ÁREA DE ATENCIÓN</p>
            <p class="td-value">${area}</p>

            <p class="td-label">🏢 EDIFICIO ASIGNADO</p>
            <button onclick="trazarRutaDesdeTramite('${edif}', '${area} - ${ubicacion}')" class="edificio-btn">
                Ver ruta a ${edif} ↗
            </button>

            <p class="td-label">Ubicación exacta:</p>
            <p class="td-value" style="font-size: 0.95rem;">${ubicacion}</p>
        </div>

        <div style="margin-top: 2rem;">
            <p class="td-label">📋 QUÉ LLEVAR</p>
            <ul class="td-list">
                ${llevarHTML}
            </ul>
        </div>
    `;
}

// Búsqueda de horario
function buscarHorario() {
    const inputEl = document.getElementById('ncontrol');
    if (!inputEl) return;
    const input = inputEl.value.trim();
    const emptyState = document.getElementById('horario-empty');
    const resultState = document.getElementById('horario-result');
    const errorText = document.getElementById('horario-error');

    if (errorText) errorText.style.display = 'none';
    if (resultState) resultState.style.display = 'none';

    if (input === '22250003') {
        if (emptyState) emptyState.style.display = 'none';
        if (resultState) resultState.style.display = 'block';
    } else if (input === '') {
        if (emptyState) emptyState.style.display = 'flex';
    } else {
        if (emptyState) emptyState.style.display = 'flex';
        if (errorText) errorText.style.display = 'block';
    }
}

// Inicialización tras cargar el DOM
document.addEventListener('DOMContentLoaded', function() {
    const sv = $('croquis-svg');
    const abrir = e => {
        const b = e.target.closest('.map-building');
        if (b) seleccionarEdificio(b.dataset.k);
    };
    zoomInicial(); // en celular abre con zoom x2 para que las letras se lean
    const vp = $('map-viewport');
    let d0 = 0, z0 = 1;
    const dt = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);

    vp.addEventListener('touchstart', e => {
        if (e.touches.length === 2) {
            d0 = dt(e.touches);
            z0 = mapZoom;
        }
    }, { passive: true });

    vp.addEventListener('touchmove', e => {
        if (e.touches.length === 2 && d0) {
            e.preventDefault();
            const r = vp.getBoundingClientRect();
            aplicarZoom(z0 * dt(e.touches) / d0, (e.touches[0].clientX + e.touches[1].clientX) / 2 - r.left, (e.touches[0].clientY + e.touches[1].clientY) / 2 - r.top);
        }
    }, { passive: false });

    vp.addEventListener('touchend', () => { d0 = 0; });

    vp.addEventListener('wheel', e => {
        if (e.ctrlKey) {
            e.preventDefault();
            const r = vp.getBoundingClientRect();
            aplicarZoom(mapZoom * (e.deltaY < 0 ? 1.15 : 0.87), e.clientX - r.left, e.clientY - r.top);
        }
    }, { passive: false });

    window.addEventListener('resize', () => aplicarZoom(mapZoom));

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && mapFull) alternarPantallaCompleta(false);
    });

    sv.addEventListener('click', abrir);
    sv.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            abrir(e);
        }
    });

    const ncontrolInput = document.getElementById('ncontrol');
    if (ncontrolInput) {
        ncontrolInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                event.preventDefault();
                buscarHorario();
            }
        });
    }
});
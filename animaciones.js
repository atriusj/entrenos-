/* Animaciones y técnica. Sin dependencias. CSS inyectado desde aquí. */
(function () {
  'use strict';
  // Fotogramas (vista lateral): cabeza, hombro, cadera, rodilla, tobillo, codo, mano
  const TOBILLO = [90, 198];
  const TIPOS = {
    sentadilla: {
      dur: 3000,
      pasos: [
        [[94,35],[92,53],[90,108],[90,153],TOBILLO,[122,57],[149,57]],
        [[108,101],[99,118],[64,160],[109,157],TOBILLO,[129,122],[156,122]]
      ],
      consejos: ['Pies al ancho de hombros y talones apoyados.', 'Cadera atrás y abajo, rodillas en la dirección de los pies.', 'Espalda neutra y pecho alto.'],
      error: 'Que las rodillas se hundan hacia dentro o se levanten los talones.'
    },
    swing: {
      dur: 1900, pesa: true,
      pasos: [
        [[124,100],[108,107],[58,129],[95,154],TOBILLO,[92,132],[76,155]],
        [[118,48],[103,60],[80,110],[91,153],TOBILLO,[115,87],[126,112]],
        [[94,35],[92,53],[90,108],[90,153],TOBILLO,[122,54],[150,55]]
      ],
      consejos: ['Es una bisagra de cadera, no una sentadilla.', 'El impulso sale de glúteos; los brazos solo guían.', 'Arriba, cuerpo recto y abdomen firme sin arquear.'],
      error: 'Levantar la pesa con los hombros o redondear la espalda.'
    },
    remo: {
      dur: 2400, pesa: true, apoyo: true,
      pasos: [
        [[130,86],[114,95],[66,122],[96,155],TOBILLO,[114,125],[114,153]],
        [[130,86],[114,95],[66,122],[96,155],TOBILLO,[89,88],[91,116]]
      ],
      consejos: ['Torso inclinado y espalda plana.', 'Lleva el codo hacia la cadera, pegado al cuerpo.', 'Baja despacio hasta estirar el brazo.'],
      error: 'Girar el torso o tirar con impulso.'
    }
  };
  // Identificador único por ejercicio. Los datos guardados siguen usando el nombre.
  const EJERCICIOS = {
    'Sentadillas': { id: 'sentadilla-libre', tipo: 'sentadilla' },
    'Goblet squat': { id: 'sentadilla-goblet', tipo: 'sentadilla', goblet: true },
    'Swing a dos manos': { id: 'kb-swing-2m', tipo: 'swing' },
    'Remo a un brazo': { id: 'kb-remo-1b', tipo: 'remo' },
    'Remo inclinado': { id: 'kb-remo-inclinado', tipo: 'remo', sinApoyo: true }
  };
  const porId = id => Object.keys(EJERCICIOS).find(n => EJERCICIOS[n].id === id);

  const css = document.createElement('style');
  css.textContent = '.anm-b{width:100%;margin-top:8px;background:#7c3aed}' +
    '#anm{position:fixed;inset:0;z-index:20;background:#000d;display:flex;align-items:center;justify-content:center;padding:calc(env(safe-area-inset-top) + 10px) 12px calc(env(safe-area-inset-bottom) + 10px)}' +
    '#anm[hidden]{display:none}#anm .caja{color:#eee;font-family:system-ui,sans-serif;background:#1c1c1e;border-radius:18px;padding:14px;width:100%;max-width:420px;max-height:100%;overflow:auto;box-sizing:border-box}' +
    '#anm svg{width:100%;height:36vh;background:#111;border-radius:12px}#anm h3{margin:0 0 8px}#anm li{margin:4px 0}#anm .ctr{display:flex;gap:8px;margin-top:8px}#anm .ctr button{flex:1}';
  document.head.append(css);

  const modal = document.createElement('div');
  modal.id = 'anm';
  modal.hidden = true;
  modal.innerHTML = '<div class="caja" role="dialog" aria-modal="true"><h3 id="anm-t"></h3><svg id="anm-s" viewBox="0 0 200 215"></svg>' +
    '<div class="ctr"><button id="anm-p">Pausa</button><button id="anm-v">Lento</button><button id="anm-x">Cerrar</button></div>' +
    '<ul id="anm-c"></ul><div class="g" id="anm-e"></div></div>';
  document.body.append(modal);
  const $ = id => document.getElementById(id);

  let actual, raf = 0, fase = 0, antes = 0, parado = false, lento = false;
  const linea = (p, color, ancho) => '<polyline fill="none" stroke="' + color + '" stroke-width="' + ancho +
    '" stroke-linecap="round" stroke-linejoin="round" points="' + p.map(q => q.join(',')).join(' ') + '"/>';

  function pintar(svg, actual, fase) {
    const tipo = TIPOS[actual.tipo], n = tipo.pasos.length - 1;
    // Ida y vuelta con aceleración suave
    const x = (1 - Math.cos(fase * 2 * Math.PI)) / 2 * n;
    const i = Math.min(Math.floor(x), n - 1), f = x - i;
    const [cab, hom, cad, rod, tob, cod, man] = tipo.pasos[i].map((a, j) =>
      a.map((v, k) => v + (tipo.pasos[i + 1][j][k] - v) * f));
    let s = linea([[10, 204], [190, 204]], '#444', 3);
    if (tipo.apoyo && !actual.sinApoyo) s += linea([hom, [104, 120], rod], '#777', 7);
    s += linea([[tob[0] + 22, 200], tob, rod, cad], '#60a5fa', 10) + linea([cad, hom], '#eee', 12) +
      '<circle cx="' + cab[0] + '" cy="' + cab[1] + '" r="12" fill="#eee"/>';
    const brazo = actual.goblet ? [hom, [hom[0] + 8, hom[1] + 29], [hom[0] + 18, hom[1] + 8]] : [hom, cod, man];
    s += linea(brazo, '#f59e0b', 7);
    if (tipo.pesa || actual.goblet) {
      const m = brazo[2];
      s += '<circle cx="' + m[0] + '" cy="' + (m[1] + 10) + '" r="10" fill="#ef4444"/>';
    }
    svg.innerHTML = s;
  }

  function ciclo(ahora) {
    if (!parado) fase = (fase + Math.min(ahora - antes, 100) / (TIPOS[actual.tipo].dur * (lento ? 2 : 1))) % 1;
    antes = ahora;
    pintar($('anm-s'), actual, fase);
    raf = requestAnimationFrame(ciclo);
  }

  function cerrar() {
    cancelAnimationFrame(raf);
    modal.hidden = true;
  }

  function open(id) {
    const nombre = porId(id);
    if (!nombre) return;
    cerrar();
    actual = EJERCICIOS[nombre];
    const tipo = TIPOS[actual.tipo];
    fase = 0; parado = false; lento = false;
    $('anm-t').textContent = nombre;
    $('anm-p').textContent = 'Pausa';
    $('anm-v').textContent = 'Lento';
    $('anm-c').innerHTML = tipo.consejos.map(c => '<li>' + c + '</li>').join('');
    $('anm-e').textContent = 'Evita: ' + tipo.error;
    modal.hidden = false;
    antes = performance.now();
    raf = requestAnimationFrame(ciclo);
  }

  $('anm-x').onclick = cerrar;
  modal.onclick = e => { if (e.target === modal) cerrar(); };
  $('anm-p').onclick = () => { parado = !parado; $('anm-p').textContent = parado ? 'Seguir' : 'Pausa'; };
  $('anm-v').onclick = () => { lento = !lento; $('anm-v').textContent = lento ? 'Normal' : 'Lento'; };

  window.Anim = {
    open,
    button(nombre) {
      const e = EJERCICIOS[nombre];
      return e ? '<button class="anm-b" onclick="Anim.open(\'' + e.id + '\')">Ver animación y técnica</button>' : '';
    }
  };

  // Latido de la cuenta atrás en los últimos 3 segundos
  const t = $('t');
  if (t) new MutationObserver(() => {
    if (/^0:0[1-3]$/.test(t.textContent) && t.animate) t.animate([{ transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 600 });
  }).observe(t, { childList: true });

  // Animación en la pantalla de entrenamiento (solo durante el trabajo)
  const run = $('run'), ph = $('ph'), ring = $('ring') || t;
  if (run && ph && ring) {
    const vista = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    vista.id = 'anm-r';
    vista.setAttribute('viewBox', '0 0 200 215');
    ring.before(vista);
    css.textContent += '#run #anm-r{display:none;width:100%;height:23dvh;flex-shrink:0}#run.work.anim #anm-r{display:block}' +
      '#run.work.anim #ring{width:min(200px,23dvh);height:min(200px,23dvh)}#run.work.anim #t{font-size:min(64px,8dvh)}';
    let ex, f = 0, prev = 0, id = 0;
    const paso = ahora => {
      if (!ex || run.style.display === 'none') { id = 0; return; }
      if (!run.classList.contains('pz')) f = (f + Math.min(ahora - prev, 100) / TIPOS[ex.tipo].dur) % 1;
      prev = ahora;
      pintar(vista, ex, f);
      id = requestAnimationFrame(paso);
    };
    new MutationObserver(() => {
      const nuevo = ph.textContent.startsWith('TRABAJO') ? EJERCICIOS[$('s').textContent] : null;
      if (nuevo !== ex) f = 0;
      ex = nuevo;
      run.classList.toggle('anim', !!ex);
      if (ex && !id) { prev = performance.now(); id = requestAnimationFrame(paso); }
    }).observe(ph, { childList: true });
  }

  // La app ya pintó las tarjetas antes de cargar este archivo: se repintan con el botón
  if (typeof window.draw === 'function') window.draw();
})();

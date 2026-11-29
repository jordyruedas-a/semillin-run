// Graba la demostración de Semillín Run para el README (video + capturas en docs/).
// Un bot juega solo: brinca los virus, se agacha con los voladores, va a la zona de cálculo,
// entra al tubo correcto (brincando la lava si es el B) y continúa.
// Uso: node pruebas/demo/grabar.js   (CHROMIUM=/ruta/a/chrome opcional)
const { chromium } = require('playwright');
const path = require('path'); const fs = require('fs'); const os = require('os');
const RAIZ = path.resolve(__dirname, '../..');
const DOCS = path.join(RAIZ, 'docs');
const URL = 'file:///' + path.join(RAIZ, 'index.html').replace(/\\/g, '/');
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

// Estado mínimo que necesita el bot (se lee en la página).
const leer = () => {
  const s = BROTE_RUN_PRUEBA.estado(); if (!s) return null;
  const PX = 170, pos = s.dist + PX;
  const cerca = (s.objs || []).filter((o) => !o.hecho && (o.tipo === 'virus' || o.tipo === 'bajo'))
    .map((o) => ({ t: o.tipo, d: o.x - s.dist - PX })).filter((o) => o.d > -40 && o.d < 160).sort((a, b) => a.d - b.d)[0] || null;
  return { fase: s.fase, listo: s.listo, suelo: s.suelo, pos, dist: s.dist, largo: s.largo, tramo: s.tramo, correcta: s.correcta,
    cerca, k: s.k, entrando: !!s.entrando, muerto: !!s.muerto };
};

async function jugarPasos(page, pasos, fotos) {
  let abajo = false, hechos = 0, vistaZona = 0, vistaSol = 0, tFase = Date.now(), faseAnt = '';
  const fin = Date.now() + 90000;
  while (Date.now() < fin) {
    const e = await page.evaluate(leer);
    if (!e) break;
    if (e.fase !== faseAnt) { faseAnt = e.fase; tFase = Date.now(); }
    if (e.fase === 'correr' && e.listo && e.largo > e.dist + 1100) await page.evaluate(() => { const s = BROTE_RUN_PRUEBA.estado(); s.largo = s.dist + 1100; });
    // esquivar
    const quiereAbajo = !!(e.cerca && e.cerca.t === 'bajo' && e.cerca.d < 120);
    if (e.fase === 'correr' || e.fase === 'tubos') {
      if (quiereAbajo !== abajo) { abajo = quiereAbajo; await (abajo ? page.keyboard.down('ArrowDown') : page.keyboard.up('ArrowDown')); }
      if (e.cerca && e.cerca.t === 'virus' && e.cerca.d < 95 && e.cerca.d > 20 && e.suelo) await page.keyboard.press('Space');
    }
    if (e.fase === 'calcular') {
      if (abajo) { abajo = false; await page.keyboard.up('ArrowDown'); }
      if (!vistaZona) { vistaZona = 1; await espera(900); if (fotos) await page.screenshot({ path: path.join(DOCS, 'zona-calculo.png') }); }
      if (Date.now() - tFase > 4200) { await page.keyboard.press('Enter'); vistaZona = 0; }
    }
    if (e.fase === 'tubos' && e.tramo && !e.entrando) {
      const t = e.tramo, meta = e.correcta === 0 ? t.t1 : t.t2;
      if (fotos && !fotos.tubos && e.pos > t.ini - 520) { fotos.tubos = 1; await page.screenshot({ path: path.join(DOCS, 'tubos.png') }); }
      if (e.correcta === 1 && e.suelo && e.pos > t.t1[1] - 45 && e.pos < t.t2[0]) await page.keyboard.press('Space');
      if (e.suelo && e.pos > meta[0] + 70 && e.pos < meta[1] - 20) await page.evaluate(() => BROTE_RUN_PRUEBA.entrar());
    }
    if (e.fase === 'solucion') {
      if (!vistaSol) { vistaSol = 1; await espera(700); if (fotos && !fotos.sol) { fotos.sol = 1; await page.screenshot({ path: path.join(DOCS, 'procedimiento.png') }); } }
      if (Date.now() - tFase > 3600) { vistaSol = 0; hechos++; if (hechos >= pasos) return; await page.keyboard.press('Enter'); }
    }
    await espera(25);
  }
}

(async () => {
  fs.mkdirSync(DOCS, { recursive: true });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'semillin-'));
  const b = await chromium.launch({ headless: false, executablePath: process.env.CHROMIUM || undefined });
  const ctx = await b.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: tmp, size: { width: 1280, height: 720 } } });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log('error de página:', e.message));
  await page.goto(URL); await espera(2200);
  await page.screenshot({ path: path.join(DOCS, 'inicio.png') });
  await page.evaluate(() => BROTE_RUN_PRUEBA.abrir(0, 0));
  await page.waitForFunction(() => BROTE_RUN_PRUEBA.estado() && BROTE_RUN_PRUEBA.estado().listo, null, { timeout: 15000 });
  await espera(1200);
  await page.screenshot({ path: path.join(DOCS, 'corriendo.png') });
  await jugarPasos(page, 2, {});
  const video = page.video();
  await ctx.close();
  fs.copyFileSync(await video.path(), path.join(DOCS, 'demo.webm'));

  // Capturas extra (sin grabar): zona de cálculo con tablas (póker), mundos, formulario y liga.
  const c2 = await b.newContext({ viewport: { width: 1280, height: 720 } });
  const p2 = await c2.newPage();
  // primer uso: el juego pide un jugador
  const jugador = async () => {
    const campo = p2.locator('input[placeholder*="nombre"]');
    if (await campo.count() && await campo.first().isVisible()) {
      await campo.first().fill('Semillín'); await p2.getByText('¡Listo!').click(); await espera(800);
    }
  };
  await p2.goto(URL); await espera(1500);
  await p2.click('#hMundos'); await espera(800); await jugador();          // crea el jugador (queda guardado)
  await p2.goto(URL); await espera(1200);
  await p2.click('#hMundos'); await espera(1100); await p2.screenshot({ path: path.join(DOCS, 'mundos.png') });
  await p2.goto(URL); await espera(1200);
  await p2.click('#hForm'); await espera(900); await p2.screenshot({ path: path.join(DOCS, 'formulario.png') });
  await p2.goto(URL); await espera(1200);
  await p2.click('#hLiga'); await espera(1100);
  await p2.screenshot({ path: path.join(DOCS, 'liga.png') });
  await p2.goto(URL); await espera(1200);
  await p2.evaluate(() => BROTE_RUN_PRUEBA.abrir(7, 0));
  await p2.waitForFunction(() => BROTE_RUN_PRUEBA.estado() && BROTE_RUN_PRUEBA.estado().listo, null, { timeout: 15000 });
  await p2.evaluate(() => { const s = BROTE_RUN_PRUEBA.estado(); s.inv = 99; s.largo = s.dist + 300; });
  await p2.waitForFunction(() => BROTE_RUN_PRUEBA.estado().fase === 'calcular', null, { timeout: 20000 });
  await espera(2200); await p2.screenshot({ path: path.join(DOCS, 'zona-poker.png') });
  await b.close();
  console.log('listo:', fs.readdirSync(DOCS).join(', '));
})();

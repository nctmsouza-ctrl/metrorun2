// Pruebas de regresión: abren el juego en un Chromium invisible y revisan que lo básico siga funcionando.
// Uso: npm test   (o node tests/regresion.js archivo exploracion refugio hud movilidad calidad)
// Levanta su propio servidor (server.js) en el puerto 3107, así que no hace falta tener nada abierto.
// Fotos en tests/out/regresion/. Sale con código 1 si alguna prueba falla (para que cualquier IA lo note).
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path'), fs = require('fs');
const PORT = 3107, URL = `http://127.0.0.1:${PORT}/`, ROOT = path.resolve(__dirname, '..');
const OUT = path.join(__dirname, 'out', 'regresion'); fs.mkdirSync(OUT, { recursive: true });
const wait = ms => new Promise(r => setTimeout(r, ms));

async function abrir(b, url = URL) {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(url); await p.waitForFunction(() => window.__cv, null, { timeout: 90000 }); await p.waitForTimeout(1500);
  return { p, errs };
}

const PRUEBAS = {
  // abrir index.html con doble clic (file://), sin servidor
  async archivo(b) {
    const { p, errs } = await abrir(b, 'file:///' + path.join(ROOT, 'index.html').replace(/\\/g, '/'));
    await p.close(); return { ok: !errs.length, errores: errs };
  },
  // exploración en superficie: caminar, saltar, mapa grande (M) y panel de ajustes (T)
  async exploracion(b) {
    const { p, errs } = await abrir(b);
    await p.click('#start .go'); await p.waitForTimeout(800);
    const s0 = await p.evaluate(() => [__cv.st.x, __cv.st.z]);
    await p.keyboard.down('KeyW'); await p.waitForTimeout(1200); await p.keyboard.up('KeyW');
    const s1 = await p.evaluate(() => [__cv.st.x, __cv.st.z]);
    await p.waitForTimeout(400); await p.keyboard.press('Space');
    const salto = await p.evaluate(async () => { let m = 0; const t = performance.now(); while (performance.now() - t < 1000) { m = Math.max(m, __cv.st.y); await new Promise(r => requestAnimationFrame(r)); } return m; }); await p.waitForTimeout(400);
    await p.keyboard.press('KeyM'); await p.waitForTimeout(300); const mapa = await p.evaluate(() => getComputedStyle(document.getElementById('bm')).display); await p.keyboard.press('KeyM');
    await p.keyboard.press('KeyT'); await p.waitForTimeout(300); const panel = await p.evaluate(() => document.getElementById('panel').classList.contains('on')); await p.keyboard.press('KeyT');
    await p.screenshot({ path: path.join(OUT, 'exploracion.png') }); await p.close();
    const camino = Math.hypot(s1[0] - s0[0], s1[1] - s0[1]);
    return { ok: !errs.length && camino > 1 && salto > 0.3 && mapa === 'block' && panel, camino: +camino.toFixed(1), salto: +salto.toFixed(2), mapa, panel, errores: errs };
  },
  // gestor de escenas y refugio PM-01: entrar desde superficie, recorrer Base/Galería/Andén, usar mochila/GS y salir a Maipú intacta
  async refugio(b) {
    const { p, errs } = await abrir(b);
    await p.click('#start .go'); await p.waitForTimeout(800);
    const r = await p.evaluate(() => {
      const E = __cv.escenas, B = __cv.backpack;
      const hijosAntes = __cv.scene.children.length;
      const envCityAntes = __cv.scene.environment;
      E.go('metro-pm01', { zone: 'base', instant: true });
      const enBase = E.current === 'metro-pm01' && E.active.indoor && !E.active.combat && E.metroBase.zone === 'base' && E.renderScene === E.metroScene;
      const envMetroOk = !!E.metroScene.environment && E.metroScene.environment !== envCityAntes;
      E.go('metro-pm01', { zone: 'mezz', instant: true });
      const enGaleria = E.metroBase.zone === 'mezz';
      E.go('metro-pm01', { zone: 'platform', instant: true });
      const enAnden = E.metroBase.zone === 'platform';
      E.go('metro-pm01', { zone: 'base', instant: true });
      // ida y vuelta de mochila y GS
      B.add('pistol', 1); B.use('pistol');
      __cv.saveSession();
      const gsRaw = GS.load();
      B.importState({ stock: [], equippedWeapon: null, equippedArmor: null, calibration: 0 });
      const cargado = !!gsRaw && gsRaw.scene === 'metro-pm01' && B.importState(gsRaw.bag) && B.armed && B.quantity('pistol') === 1;
      GS.clear();
      E.go('superficie', { instant: true });
      const enSuperficie = E.current === 'superficie' && E.renderScene === __cv.scene
        && __cv.scene.children.length === hijosAntes && __cv.scene.environment === envCityAntes;
      return { enBase, enGaleria, enAnden, envMetroOk, cargado, enSuperficie, colisionesMetro: E.stats().metroColliders };
    });
    await p.screenshot({ path: path.join(OUT, 'refugio-salida.png') }); await p.close();
    return Object.assign({ ok: !errs.length && r.enBase && r.enGaleria && r.enAnden && r.envMetroOk && r.cargado && r.enSuperficie && r.colisionesMetro >= 10, errores: errs }, r);
  },
  // HUD limpio, retrato, mochila (I) y ajustes (T)
  async hud(b) {
    const { p, errs } = await abrir(b);
    await p.click('#start .go'); await p.waitForTimeout(800);
    const rol = await p.evaluate(() => document.getElementById('pwrap').dataset.role);
    await p.keyboard.press('KeyI'); await p.waitForTimeout(300);
    const mochilaAbierta = await p.evaluate(() => !document.getElementById('backpack').hidden);
    await p.screenshot({ path: path.join(OUT, 'hud-mochila.png') });
    await p.keyboard.press('KeyI'); await p.waitForTimeout(200);
    await p.keyboard.press('KeyT'); await p.waitForTimeout(300);
    const ajustesAbiertos = await p.evaluate(() => document.getElementById('panel').classList.contains('on'));
    await p.screenshot({ path: path.join(OUT, 'hud-ajustes.png') });
    await p.keyboard.press('KeyT'); await p.close();
    return { ok: !errs.length && rol === 'vet' && mochilaAbierta && ajustesAbiertos, rol, mochilaAbierta, ajustesAbiertos, errores: errs };
  },
  // movilidad: correr en diagonal contra un edificio no sube al techo, y rampa del corredor sube a Y=0.42
  async movilidad(b) {
    const { p, errs } = await abrir(b);
    await p.click('#start .go'); await p.waitForTimeout(800);
    const r = await p.evaluate(() => {
      const s = __cv.st, cam = __cv.cam;
      const muro = boxes.find(bx => bx.tag === 'b' && bx.y1 - bx.y0 >= 4 && Math.hypot((bx.x0 + bx.x1) / 2 - s.x, (bx.z0 + bx.z1) / 2 - s.z) < 80);
      let maxY = 0;
      if (muro) {
        s.x = muro.x0 - 2.0; s.y = 0; s.z = (muro.z0 + muro.z1) / 2; s.vx = s.vz = s.vy = 0; s.onGround = true;
        cam.yaw = -Math.PI / 2;
        for (let f = 0; f < 90; f++) { physics(1 / 60, { ix: 0.3, iz: 1, sprintHeld: true }); if (s.y > maxY) maxY = s.y; }
      }
      s.x = 0; s.y = 0; s.z = 69.5; s.vx = s.vz = s.vy = 0; s.onGround = true; cam.yaw = Math.PI;
      for (let f = 0; f < 90; f++) physics(1 / 60, { ix: 0, iz: 1 });
      return { muro: !!muro, maxY: +maxY.toFixed(3), andenY: +s.y.toFixed(3) };
    });
    await p.close();
    return Object.assign({ ok: !errs.length && r.muro && r.maxY < 1.5 && r.andenY >= 0.35 && r.andenY <= 0.5, errores: errs }, r);
  },
  // calidad: abrir ajustes (T), cambiar entre alto/medio/bajo y persistir en localStorage
  async calidad(b) {
    const { p, errs } = await abrir(b);
    await p.click('#start .go'); await p.waitForTimeout(800);
    await p.keyboard.press('KeyT'); await p.waitForTimeout(300);
    const seq = [];
    for (const q of ['alto', 'bajo', 'medio']) {
      await p.selectOption('#qual', q); await p.waitForTimeout(200);
      seq.push(await p.evaluate(() => localStorage.getItem('cv_qual')));
    }
    await p.keyboard.press('KeyT'); await p.close();
    return { ok: !errs.length && seq.join(',') === 'alto,bajo,medio', seq, errores: errs };
  },
  // manifiesto de Plaza de Maipú: zonas, recintos icónicos, puertas, botín alineado con mochila e interiores
  async manifiestoMaipu(b) {
    const { p, errs } = await abrir(b);
    const r = await p.evaluate(() => {
      const M = __cv.MAIPU_MAP, B = __cv.backpack;
      const sum = M.summary();
      const bagIds = new Set(Object.keys(B.items));
      let botinOk = true;
      for (const lm of M.landmarks) {
        if (!LOOT_TABLES[lm.lootTable]) botinOk = false;
        const item = rollLoot(lm.lootTable, () => 0.35);
        if (!item || !bagIds.has(item.id)) botinOk = false;
      }
      const metro = M.metroEntrance();
      const urg = M.landmarkAt(-81.5, 90);
      const mall = M.landmarkAt(-81.5, -90);
      const torre = M.landmarkAt(-81.5, -229);
      const cerca = M.nearestPOI(312, -68.4);
      const intrSync = M.interiors.length === __cv.INTR.length && M.interiors.length > 0;
      return {
        sum,
        botinOk,
        metroOk: metro && metro.x === 312 && Math.abs(metro.z + 68.4) < 0.2 && metro.sceneTarget === 'metro-pm01',
        urgOk: urg && urg.id === 'urgencias' && M.lootTableAt(-81.5, 90) === 'medical',
        mallOk: mall && mall.id === 'centro-comercial' && M.lootTableAt(-81.5, -90) === 'commercial',
        torreOk: torre && torre.id === 'torre-maipu' && M.dangerAt(-81.5, -229) === 4,
        cercaOk: cerca && cerca.poi.id === 'metro-pm01' && cerca.dist < 5,
        intrSync
      };
    });
    await p.close();
    return Object.assign({
      ok: !errs.length && r.sum.zones === 8 && r.sum.landmarks >= 18 && r.botinOk && r.metroOk && r.urgOk && r.mallOk && r.torreOk && r.cercaOk && r.intrSync,
      errores: errs
    }, r);
  }
};

(async () => {
  const pedidas = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(PRUEBAS);
  const srv = spawn(process.execPath, [path.join(ROOT, 'server.js')], { cwd: ROOT, env: Object.assign({}, process.env, { PORT: String(PORT) }), stdio: 'ignore' });
  let fallas = 0, b;
  try {
    for (let i = 0; i < 50; i++) { try { if ((await fetch(URL)).ok) break; } catch (e) {} await wait(200); }
    b = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
    for (const n of pedidas) {
      if (!PRUEBAS[n]) { console.log(`✗ ${n}: no existe (hay: ${Object.keys(PRUEBAS).join(', ')})`); fallas++; continue; }
      let r; try { r = await PRUEBAS[n](b); } catch (e) { r = { ok: false, error: e.message }; }
      if (!r.ok) fallas++;
      const { ok, ...det } = r; console.log(`${ok ? '✔' : '✗'} ${n} ${JSON.stringify(det)}`);
    }
  } finally { if (b) await b.close(); srv.kill(); }
  console.log(fallas ? `${fallas} prueba(s) fallaron` : `todas las pruebas pasaron · fotos en ${path.relative(ROOT, OUT)}`);
  process.exit(fallas ? 1 : 0);
})();

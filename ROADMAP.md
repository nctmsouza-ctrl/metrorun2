# CYBER-VET · BAJO TIERRA — Plan maestro

> Documento vivo. Toda sesión (Claude, otra IA o tú) parte leyendo esto y termina actualizándolo.
> **Siguiente paso exacto:** Fase B · paso B.2 (revisión de alturas, escaleras y accesos en interiores y Torre Maipú, corrigiendo FH = 5,6 y puntos atascados).
> **Alcance actual:** solo Plaza de Maipú + Refugio Metro PM-01 (decidido el 2026-12-08; campaña lineal eliminada en Fase A).
> **Plataforma:** solo PC (decidido el 2026-12-07). **Personajes:** Vóxel HD (decidido el 2026-12-07, ver sección 12).

---

## 1. La visión en una frase

*Santiago colapsó. La gente vive en las líneas de metro. Tú partes en la estación Plaza de Maipú y cada salida a la superficie es una apuesta: llegar lejos, sacar loot y volver antes de que se acabe el filtro.*

### Tres pilares (toda idea nueva debe servir a uno)

1. **El hogar bajo tierra.** La estación es tu base y **cambia a la vista** a medida que la mejoras: de un andén oscuro a un barrio con mercado, huerto y clínica.
2. **La salida arriesgada.** La superficie es hostil y limitada. Cada expedición tiene una tensión clara: *¿sigo o vuelvo?*
3. **La red como progreso.** El mapa de líneas es el menú del juego. Cada estación conquistada es un capítulo nuevo con su propio escenario.

### Tono

Neón sobre oscuridad, lluvia, humo y chatarra reaprovechada. Esperanza comunitaria en la estación y peligro silencioso arriba. Nada de marcas reales: se usan nombres de estaciones, pero la señalética, los logos y los colores de línea son propios. Sin memoriales DDHH. Sin autos.

---

> **Archivos de consulta (leer solo si la tarea lo pide):**
> - `docs/ROADMAP-diseno.md` — diagnóstico, ideas (3.x), estaciones, arquitectura objetivo y riesgos (secciones 2–5 y 7).
> - `docs/PROTOCOLO.md` — protocolo largo para trabajar con varias IA (sección 8).
> - `docs/historial.md` — notas de cierre antiguas (sección 10).
> - `docs/MAPA.md` — mapa de código: qué archivo toca cada tipo de cambio.

---

## 6. Plan por fases

Regla: **cada fase deja el juego jugable**, termina con verificación y se cierra con un commit.

### Fase 0 · Cimientos previos (completada)
- [x] `vendor/three.min.js` local sin internet, separación modular en `js/core/`, `js/mundo/` y `js/juego/`, contratos en `docs/INTERFACES.md`, perillas en `js/config.js`, niveles de calidad y persistencia base `GS` (`cv_gs_v1`).

### Fase A · Limpieza y arquitectura base (completada)
- [x] A.1 Eliminar la campaña lineal heredada (`campaign*.js`), arenas cerradas, selector de 6 personajes y pantallas de fin de campaña.
- [x] A.2 Eliminar código muerto y sobrantes sin uso: funciones vacías de autos (`carAt`/`truck`/`tank`/`parkCars`), controles táctiles (`tactil.js`, `TOUCHDEV`, `TCH`) y láminas crudas en `src/` (~3,7 MB).
- [x] A.3 Independizar el refugio **Metro PM-01** (`js/mundo/metro-base.js`) bajo un **Gestor de Escenas** propio (`js/core/escenas.js`) con fundido suave (`#sceneFade`), colisiones aisladas y preservación total de Plaza de Maipú.
- [x] A.4 Independizar mochila con peso/crafteo (`js/backpack.js`) y tablas de botín (`js/juego/botin.js`), manteniendo intacta la librería de enemigos (`zombis*.js`, `zataques.js`) y retratos (`img/retratos/`).
- **Listo cuando:** el juego arranca directo en Plaza de Maipú, permite bajar a PM-01 y volver sin destruir el mapa, guarda mochila/escena en `GS` y pasa `npm run check` sin restos de campaña ni código táctil.

### Fase B · Núcleo de mapa y datos de Plaza de Maipú (2 a 3 sesiones)
- [x] B.1 Manifiesto limpio de zonas, edificios icónicos y recintos de Plaza de Maipú (nombre, tipo de botín, nivel de peligro, puertas y puntos de interés).
- [ ] B.2 Revisión de alturas, escaleras y accesos en interiores y Torre (corregir FH = 5,6 y puntos atascados).
- [ ] B.3 Mapa/brújula ligera y señalética coherente entre superficie (Plaza Hundida, Comercio, Urgencias, Teatro, Consistorial) y accesos al Metro PM-01.
- **Listo cuando:** cada sector de Maipú tiene identidad, datos claros y recorrido fluido sin fallos de colisión.

### Fase C · Exploración real, inventario y refugio PM-01 (3 a 4 sesiones)
- [ ] C.1 Puntos de búsqueda (`E: REVISAR`) en muebles de casas, tiendas y Urgencias conectados a `LOOT_TABLES` / `rollLoot`, con aviso del perro olfateador.
- [ ] C.2 Filtro de aire, baliza de retorno y radio diegético para dar tensión real a cada salida a la superficie.
- [ ] C.3 Bucle de retorno a Base PM-01: descarga/alijo, crafteo en banco de trabajo, vendedor en la Galería y mejoras visibles de la base (niveles 1 a 3).
- [ ] C.4 Muerte con mochila perdida y recuperable en el punto de caída.
- **Listo cuando:** salir a Maipú, buscar recursos, decidir si volver antes de agotar el filtro y mejorar PM-01 forman un bucle completo y persistente.

### Fase D · Combate y supervivencia en superficie (2 a 3 sesiones)
- [ ] D.1 Conectar la librería de enemigos (`zombis*.js`, `zataques.js`) a encuentros por zonas de peligro en Maipú (no en arenas cerradas).
- [ ] D.2 Ajustar armas, munición, sigilo/alerta del perro y balance de daño desde `js/config.js`.
- [ ] D.3 Eventos dinámicos en superficie (tormenta ácida, hordas nocturnas, encargos del tablón de PM-01).
- **Listo cuando:** una expedición de 20 minutos combina exploración, riesgo real de combate y recompensa clara.

### Fase E · Pulido, sonido y expansión (2 a 3 sesiones)
- [ ] E.1 Audio procedural (Web Audio) diferenciado para superficie y refugio PM-01 + altavoz de estación.
- [ ] E.2 NPCs vivos en PM-01 con rutinas simples y mejoras en animaciones Vóxel HD / lector `.vox`.
- [ ] E.3 Modo foto, tutorial ligero, prueba con jugadores y apertura del Túnel Norte hacia la siguiente estación (Santiago Bueras).
- **Hito: primera versión mostrable del Acto 1 (Plaza de Maipú).**


---

## 9. Bugs y pendientes conocidos
- Torre: altura de piso (FH = 5,6) por revisar.
- Rendimiento real: nunca medido en PC.
- Personajes vóxel: FXAA mejorado + filtro lineal HD y balanceo secundario activados por defecto en calidad media (revisar en PC si requiere ajuste fino).

## 10. Notas de cierre de sesión (solo las más recientes; las antiguas están en `docs/historial.md`)
### 2026-12-10 · Gemini (10) — Fase B.1 completada: manifiesto de zonas, recintos icónicos, botín e interiores de Plaza de Maipú
Hecho: (1) Creado el manifiesto único `js/mundo/maipu-datos.js` (`MAIPU_DATA` y `MAIPU_MAP`), cargado tras `ciudad-datos.js`, con las 8 zonas alineadas con `DIS` (nivel de peligro `0..4`, tabla de botín, multiplicador de desgaste de filtro y bandera de zona segura) y los 18 recintos/edificios icónicos con sus coordenadas reales, puertas y 16 puntos de interés (Metro PM-01, Cruce L5, Glorieta, Pileta, Centro Comercial, Urgencias 24H, Torre Maipú, Consistorial, Teatro Municipal, Bomberos, Mercado, Piscina, Estadio, Campus Norte/Sur, Instituto, Templo Votivo y Patio Ferroviario). (2) Ampliado y alineado `js/juego/botin.js` con 7 tablas (`civilian`, `commercial`, `medical`, `civic`, `industrial`, `military`, `lab`) cuyos objetos usan 100 % IDs válidos de `js/backpack.js`, más el resolvedor `lootTableFor(kind, fallback)`. (3) Conectado `MAIPU_MAP.registerInterior` en `arquitectura-unidades.js`, `ciudad-torres.js`, `maipu.js` y `maipu-torre.js` para etiquetar automáticamente los 1.820 interiores construidos (`INTR`) con zona, recinto, botín y peligro; agregado seguimiento de edificio icónico en `updZone` (`js/juego/combate.js`) con aviso al entrar y marcadores de puntos de interés desde `MAIPU_MAP` en el minimapa y mapa grande (`js/juego/hud.js`). (4) Actualizados `tests/check.js`, `tests/regresion.js` (nueva prueba `manifiestoMaipu`), `docs/INTERFACES.md` y `docs/MAPA.md`.
Verificado: `node tests/check.js` ✔ (51 scripts, contratos OK) · `node tests/mapa.js` ✔ · simulación Node `vm` con `vendor/three.min.js` real cargando los 52 scripts en orden exacto de `index.html` ✔ (`8 zonas`, `18 recintos`, `16 POIs`, `1.820 interiores` etiquetados 100 % en sincronía con `INTR`, `0` errores de ID entre las 7 tablas de botín y la mochila, acceso Metro PM-01 coincidente con `USE` en `(312, -68.4)`, avisos de `updZone` y render de `drawMM`/`drawBigMap` OK) · verificación HTTP en `127.0.0.1:3000` ✔ · `compile_applet` + `lint_applet` ✔.
No probado: recorrido visual WebGL con navegador/Playwright Chromium en este contenedor; queda para comprobar los avisos de edificios y marcadores del mapa grande (`M`) en tu PC.
Siguiente paso exacto: Fase B · paso B.2 (revisión de alturas, escaleras y accesos en interiores y Torre Maipú, corrigiendo FH = 5,6 y puntos atascados).

### 2026-12-10 · Gemini (11) — calibración de luz interior y vida a ras de suelo en calles de Maipú
Hecho: (1) Calibrada la iluminación al entrar en interiores (`js/juego/combate.js`, `js/core/camara.js`, `js/mundo/arquitectura.js`, `js/mundo/muebles-interiores.js`, `js/core/postproceso.js`): atenuación suave de luces exteriores/traje, menor `envMapIntensity` y albedo en materiales interiores, caída cuadrática en lámparas `LP` y ajuste fino de exposición/bloom para eliminar el exceso de brillo (confirmado en PC). (2) Vida a ras de suelo en calles y veredas (`js/mundo/calles.js`, `js/mundo/arquitectura-partes.js`, `js/core/camara.js`): **paraderos de micro dañados** (en veredas y corredor central de Pajaritos, con techos doblados o rotos, vidrios quebrados con esquirlas en el suelo, tótems de recorridos ficticios `P-504`/`L-109`/`M-01`/`I-18` sin marcas reales, bancas con listones faltantes y escombros), **kioscos chilenos cerrados o entreabiertos** (`buildKiosk` con cortina metálica acanalada, revistas/diarios asomando, candado, exhibidores laterales y 5 puntos curados alrededor de Plaza de Maipú), **persianas metálicas a medio bajar** en vitrinas comerciales de planta baja (`facadeProps`, con caja superior, rieles, láminas acanaladas, candado y tenue luz interior sin tapar puertas), **cables aéreos cruzando entre postes** en ambas veredas y cruzando la calzada (`catCable` con catenarias de alta tensión, maraña de telecomunicaciones, cajas de empalme y cables cortados sobre 2,7 m en lote estático `"E"` sin draw calls extra) y **alcantarillas con vapor animado** (`steamGrate` + `STEAM` + `mkSteam`/`STM` en `camara.js`, un único `THREE.Points` con penachos ascendentes a menos de 150 m que se ocultan automáticamente en Metro PM-01).
Verificado: `node tests/check.js` ✔ (51 scripts, contratos OK) · `node tests/mapa.js` ✔ · simulación Node `vm` con `vendor/three.min.js` real ✔ (`203` rejillas de vapor, `78` penachos activos junto a Plaza Hundida, `0` NaN, `273.428` vértices de cables catenarios en lotes estáticos `MATB["E"]`, vapor visible en superficie y oculto en `metro-pm01`) · verificación HTTP en `127.0.0.1:3000` ✔ · `compile_applet` + `lint_applet` ✔.
No probado: recorrido visual WebGL con navegador/Playwright Chromium en este contenedor; queda para comprobar cómo se ven los paraderos, kioscos, persianas, cables y vapor en tu PC.
Siguiente paso exacto: probar en tu PC (`http://127.0.0.1:3000`) caminando por Av. 5 de Abril, Av. Los Pajaritos y alrededores de Plaza de Maipú; luego seguir con Fase B · paso B.2 (revisión de alturas, escaleras y accesos en interiores y Torre Maipú).

### 2026-12-10 · Gemini (12) — corrección crítica de lag en el Centro Comercial y mega-edificios
Hecho: diagnosticada y corregida por lectura de código la explosión geométrica que hacía caer los FPS al acercarse o entrar al Centro Comercial (1 solo edificio generaba 24,6 millones de triángulos + 24,6 millones extra en sombras solares por botellas torneadas una a una en cientos de góndolas y 145 salas apiladas): (1) `js/mundo/arquitectura.js`: `aflush()` solo activa `castShadow` en mallas LOD exteriores (`!!lod`), eliminando el doble dibujado de todos los muebles interiores en el mapa de sombras sin afectar las sombras exteriores de edificios. (2) `js/mundo/muebles-locales.js`: `fGondola` reemplaza los cientos de lathes/cilindros individuales por bloques limpios de productos y huecos saqueados; simplificadas cajas biseladas innecesarias en `fShelf`, `fDesk`, `fOChair`, `fHospBed`, `fCounter`, `fBoard`, `fLocker`, `fSeatRow`, `fBench`, `fSocket`, `fDoor`, `fSchoolDesk`, `fSchoolChair` y `fCabinet`. (3) `js/mundo/muebles-planos.js`, `js/mundo/muebles-interiores.js` y `js/mundo/muebles-amueblar.js`: módulos más amplios para mega-edificios (`W > 40 / 64`), espaciado realista de luminarias en salas enormes, topes equilibrados de góndolas/escritorios/pupitres y modo ligero `lite` en pisos superiores (`li >= 2`) de edificios gigantes (`>10.000 m²`). Resultado en geometría del Centro Comercial: de **49,3 millones** de triángulos totales por cuadro (main + sombra) a **345 mil** (**143× menos**), y reducciones de **15×–25×** también en Urgencias, Consistorial, Campus e Instituto.
Verificado: `node tests/check.js` ✔ (51 scripts, contratos OK) · `node tests/mapa.js` ✔ · inspección de conteo geométrico en Node `vm` con `vendor/three.min.js` real ✔ (`Centro Comercial`: `24.655.988` → `345.026` triángulos, `shadowTris: 0`, `lodShadowCount: 801`, `1.820` interiores intactos) · verificación HTTP en `127.0.0.1:3000` ✔ · `compile_applet` + `lint_applet` ✔.
No probado: recorrido visual WebGL con navegador/Playwright Chromium en este contenedor; queda para comprobar la fluidez entrando al Centro Comercial en tu PC.
Siguiente paso exacto: probar en tu PC (`http://127.0.0.1:3000`) entrando y recorriendo el Centro Comercial; luego seguir con Fase B · paso B.2 (revisión de alturas, escaleras y accesos en interiores y Torre Maipú).

## 11. Decisiones abiertas (para ti)
1. **¿Quién es el protagonista?** ¿El veterinario de la estación (encaja con Cyber-Vet y el perro) u otra cosa?
2. **¿Cuánto combate?** Mínimo (esquivar, sigilo, el perro avisa) o disparos como mecánica central.
3. **¿Muerte con castigo?** Mochila recuperable (propuesto) o algo más duro o más suave.
4. **¿Estaciones del Acto 2 en adelante?** El borrador de la sección 4 se puede cambiar por las que te parezcan más icónicas.

## Ideas en espera
Facciones con reputación · ratas de carga cibernéticas · semilla diaria · huerto con cultivos · trueque entre estaciones por radio · eventos de tren fantasma.

---

## 12. Dirección de arte (decisiones tomadas)

### Plataforma: solo PC (2026-12-07)
Sin límite de celular: sombras, muchas luces, reflejos en piso mojado, bloom HDR, corrección de color de cine. Referencia: `prototipos/metro-vision.html` y `prototipos/fotos/vision-*.png`.

### Personajes: Vóxel HD (2026-12-07)
Elegido frente a low-poly y suave (comparación: `prototipos/fotos/comparacion-estilos.png`, código: `prototipos/estilos.js`).
- **Cámara tipo WoW:** tercera persona detrás y arriba, a 5–7 m. Se ven espalda, mochila, casco y cara.
- **Vóxel de ~3 cm** (unos 60 de alto). Cabeza y manos pueden ir a 2 cm si hace falta detalle.
- **Proporciones robustas:** cabeza +13 %, hombros, manos y botas gruesos.
- **Silueta única por profesión**, reconocible en negro:

| Profesión | Silueta | Color de luz |
|---|---|---|
| Veterinario | Visor ancho, perro al lado, bolso cruzado | Cian |
| Médica | Máscara de gas con filtros, mochila médica con cruz verde | Verde |
| Ingeniero | Casco con foco (luz real), mochila con antena, llave grande | Ámbar |
| Artista | Gorro, audífonos de neón, abrigo largo manchado de pintura, spray | Magenta |

- **Caras casi siempre cubiertas** (visor, máscara, bandana, barba): encaja con el mundo y esconde lo más difícil.
- **Franjas de neón** en puños, botas, cierre y hombros: identifican al jugador en la oscuridad.
- **Cruz verde, nunca roja** (la cruz roja es un emblema protegido).

### Próximos pasos de personajes (después de la Fase 1)
1. Lector de archivos `.vox` (MagicaVoxel) → los personajes se diseñan en MagicaVoxel, a mano o con ayuda de cualquier IA.
2. Esqueleto con más articulaciones (columna, cuello, muñecas) y movimiento secundario (mochila, abrigo, antena).
3. Animaciones: caminar, correr, reposo con respiración, interactuar, golpe.
4. Suavizado de bordes para que los cubitos no parpadeen.

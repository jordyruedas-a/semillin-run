<p align="center">
  <img src="docs/portada.png" alt="Semillín Run" width="100%">
</p>

<p align="center">
  <a href="https://semillin-run.onrender.com"><img alt="Jugar en línea" src="https://img.shields.io/badge/▶%20Jugar%20en%20línea-semillin--run.onrender.com-7ec850?style=for-the-badge"></a>
</p>
<p align="center">
  <img alt="Versión" src="https://img.shields.io/badge/versión-2.0.0-f2b33d">
  <img alt="14 mundos" src="https://img.shields.io/badge/mundos-14%20×%206%20problemas-e0583c">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5%20·%20JavaScript-sin%20instalar-3f2631">
  <img alt="Node" src="https://img.shields.io/badge/liga-Node%20%2B%20PostgreSQL-336791">
  <img alt="Licencia" src="https://img.shields.io/badge/licencia-ver%20LICENSE-blue">
</p>

**Semillín Run** es un juego de navegador para practicar **Modelado y Simulación de Sistemas Dinámicos**.
Corres con Semillín, juntas monedas que te dan tiempo, resuelves cada celda de la tabla igual que en clase y
entras al tubo con el resultado correcto. Cada mundo es un tema del curso y trae **6 problemas** basados en los
ejemplos y ejercicios de clase.

<p align="center">
  <img src="docs/demo.gif" alt="Demostración: Semillín corre, resuelve en la zona de cálculo y entra al tubo correcto" width="90%"><br>
  <sub>Mundo 1, generador congruencial mixto: correr, zona de cálculo, tubos y procedimiento.
  <a href="docs/demo.mp4">Ver el video completo (MP4)</a></sub>
</p>

## Así se juega

<table>
  <tr>
    <td align="center" width="50%"><img src="docs/corriendo.png" alt="Corriendo y esquivando virus"><br><sub><b>1. Corre</b>: brinca virus, agáchate con los voladores y junta monedas (+5 s cada una)</sub></td>
    <td align="center" width="50%"><img src="docs/zona-calculo.png" alt="Zona de cálculo"><br><sub><b>2. Calcula</b>: datos del problema, fórmula de clase y calculadora del juego</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/tubos.png" alt="Los dos tubos sobre la lava"><br><sub><b>3. Elige el tubo</b>: uno tiene el resultado correcto y el otro un error típico</sub></td>
    <td align="center"><img src="docs/procedimiento.png" alt="Procedimiento"><br><sub><b>4. Aprende</b>: la tabla se llena y ves la fórmula con la sustitución</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/zona-poker.png" alt="Prueba póker con tablas"><br><sub>Pruebas estadísticas con <b>Tablas</b> del curso (normal, X², KS y póker)</sub></td>
    <td align="center"><img src="docs/formulario.png" alt="Formulario"><br><sub><b>Formulario</b> con solo las fórmulas vistas en clase</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/mundos.png" alt="Mundos"><br><sub>14 mundos, todos abiertos, cada uno con su paisaje</sub></td>
    <td align="center"><img src="docs/liga.png" alt="Liga"><br><sub><b>Liga</b> con tus compañeros: podio y tabla de puntos</sub></td>
  </tr>
</table>

## Cómo funciona una partida

Juego de navegador para practicar la materia. Cada mundo es un tema práctico del curso y tiene **6 problemas**; al entrar se elige uno al azar. Cada problema es una variante de un ejemplo o ejercicio de clase: mismo procedimiento, misma fórmula y mismo formato de tabla, con otros datos.

El juego te da los datos del problema (la semilla y las constantes del generador, los números rectangulares y α, λ, el enunciado de la aplicación…) igual que en clase, y tú llenas la tabla celda por celda:

1. **Corres** con Semillín, esquivas virus y juntas monedas. Cada moneda vale **+5 s** de tiempo para resolver.
2. En la **zona de cálculo** el juego marca con **?** la celda de la tabla que sigue y muestra solo la fórmula de clase (sin sustituir). Resuelves con la calculadora del juego; en las pruebas estadísticas el botón **Tablas** (que parpadea cuando lo necesitas) abre las tablas del curso y, en póker, las probabilidades de cada mano.
3. Presionas Enter (o se acaba el tiempo) y corres a los **dos tubos**: uno tiene el resultado correcto y el otro un error típico. Entras al correcto con ↓ (para el tubo B hay que brincar la lava).
4. Si aciertas, se llena la tabla y ves el procedimiento (fórmula y sustitución). Si eliges mal, caes a la lava, pierdes una vida y lo intentas otra vez.
5. Al final llega el jefe **Dr. Período** con la conclusión del problema (¿período completo?, ¿números aceptados o rechazados?, tiempo promedio…). Si lo vences, entras al tubo dorado y terminas el mundo.

Las fórmulas se ven con notación matemática normal (fracciones, exponentes, subíndices y raíces) gracias a KaTeX.

## Cómo abrirlo

- **Jugar ya:** <https://semillin-run.onrender.com> (si tarda unos 30 s es que el servidor gratis estaba dormido).

- **En línea:** ahí funciona la liga con tus compañeros.
- **En tu computadora sin internet:** doble clic en `INICIAR.bat` o abre `index.html`. La liga queda local (con código para compartir).
- **En tu computadora con la liga:** `INICIAR-con-servidor.bat` (necesita Node.js) y abre <http://localhost:8000>.

## Controles

| Tecla | Acción |
|---|---|
| Espacio o ↑ | Brincar |
| ↓ (mantener) | Agacharse (esquiva los virus voladores bajos) |
| ↓ sobre un tubo | Entrar al tubo |
| Enter | Ir a los tubos / continuar |
| Esc o P | Pausa |

El mundo 1 empieza con una demo interactiva de 7 pasos que enseña cada control (se puede saltar con Esc).

## Botones dentro del juego

- **Enunciado:** el problema completo con sus datos.
- **Tablas** (solo en las pruebas estadísticas): tabla normal, tabla X² y tabla Kolmogorov-Smirnov, copiadas de `TablasPE.pdf`.
- **Formulario:** solo las fórmulas vistas en clase.
- **⤢ Ampliar:** la tabla del apunte en grande.
- Mientras resuelves, consultar enunciado, tablas o formulario **no detiene el reloj**.

## Los 14 mundos

| # | Mundo | Basado en | Se pide en los tubos | Jefe final |
|---|---|---|---|---|
| 1 | [Generador congruencial mixto](problemario/01%20Generador%20congruencial%20mixto.pdf) | ProbGeneradores | número rectangular de cada renglón | ¿período completo? · ¿aceptados? |
| 2 | [Generador congruencial multiplicativo](problemario/02%20Generador%20congruencial%20multiplicativo.pdf) | ProbGeneradores | PE = m/4 y número rectangular de cada renglón | ¿período completo? · ¿aceptados? |
| 3 | [Prueba de promedios](problemario/03%20Prueba%20de%20promedios.pdf) | PPromedios, Ejer.PEStadísticas | media, Z0, α real, Z de tablas | ¿aceptados o rechazados? |
| 4 | [Prueba Kolmogorov-Smirnov](problemario/04%20Prueba%20Kolmogorov-Smirnov.pdf) | PKS | Dn de cada renglón | Dn, d(α, N), ¿aceptados? |
| 5 | [Prueba de frecuencias](problemario/05%20Prueba%20de%20frecuencias.pdf) | PF | FE, FO de cada intervalo, X0², tabla | ¿aceptados o rechazados? |
| 6 | [Prueba de series](problemario/06%20Prueba%20de%20series.pdf) | PSeries | FE, parejas por cuadrante, X0², tabla | ¿aceptados o rechazados? |
| 7 | [Prueba de distancias](problemario/07%20Prueba%20de%20distancias.pdf) | PDistancias | FO y FE de cada distancia, agrupadas, X0², tabla | ¿aceptados o rechazados? |
| 8 | [Prueba póker](problemario/08%20Prueba%20póker.pdf) | PPoker | FO de cada mano, FE y FO agrupadas, X0², tabla | ¿aceptados o rechazados? |
| 9 | [Distribución exponencial](problemario/09%20Distribución%20exponencial.pdf) | ProbGVAU, AcGenDVAnou | TA de cada cliente y TTC | tiempo promedio de atención |
| 10 | [Distribución uniforme](problemario/10%20Distribución%20uniforme.pdf) | ProbGVAU, AcGenDVAnou | TE de cada refresco | último TE y el que más tardó |
| 11 | [Distribución empírica](problemario/11%20Distribución%20empírica.pdf) | ProbGVAU, AcGenDVAnou | X de cada mensaje | último X y el que más tardó |
| 12 | [Distribución Poisson](problemario/12%20Distribución%20Poisson.pdf) | DistribuciónPoisson, EjPRDistribuciónPoisson | f(x) y F(x), dónde se detiene | demanda simulada con la tabla de rangos |
| 13 | [Juego de volados](problemario/13%20Juego%20de%20volados.pdf) | EjerAplicaciones de Simulación, EjRApVolados | cantidad después de cada volado y si llegó a la meta | metas, quiebras y probabilidad |
| 14 | [Caja del supermercado](problemario/14%20Caja%20del%20supermercado.pdf) | EjApCaja | celdas de cada cliente y tiempo promedio | % de tiempo desocupado |

Los problemas resueltos de cada tema están en `problemario/` (un documento de Word por tema, generado desde `js/runner/niveles.js`).

## Puntaje

- Moneda: 25 pts y +5 s · tubo correcto: 200 pts + 2 pts por cada segundo que te sobró en la zona de cálculo.
- Racha: cada 3 aciertos seguidos sube el multiplicador (×2, ×3, ×4); cada 4 aciertos seguidos da una vida extra.
- Estrellas: 3 sin errores ni golpes, 2 con hasta 2 fallas, 1 al terminar.

## Liga en línea

El servidor (`server.js`) sirve el juego y guarda el mejor puntaje de cada jugador por mundo en PostgreSQL (variable `DATABASE_URL`). Sin esa variable usa un archivo local `data/liga.json`. Cada jugador tiene una clave secreta guardada en su navegador: nadie más puede cambiar sus puntos.

API: `GET /api/salud`, `GET /api/liga?mundo=m04`, `POST /api/puntaje`.

### Publicar en Render

1. Sube este repositorio a GitHub.
2. En Render: **New → Blueprint**, elige el repositorio. `render.yaml` crea el servicio web (Node, plan gratis). En `DATABASE_URL` pega la «Internal Database URL» de una base PostgreSQL de Render (puede ser una que ya uses: el juego solo crea y usa la tabla `semillin_jugadores`).
3. Render instala con `npm install` y arranca con `node server.js`.

Nota: en el plan gratis el servicio se duerme tras 15 min sin visitas (la primera carga tarda unos 30 s) y Render solo permite una base de datos gratis por cuenta (caduca a los 30 días).

## Archivos

```
index.html               el juego
server.js                servidor + liga en línea
render.yaml              configuración para Render
js/runner/niveles.js     los 14 mundos × 6 problemas (datos, cálculos y fórmulas; se puede probar en Node)
js/runner/runner.js      motor del juego (paso fijo de 1/120 s, capas pre-dibujadas)
js/runner/mate.js        fórmulas con KaTeX
js/runner/formulario.js  formulario y tablas estadísticas de clase
js/runner/liga.js        jugadores, liga local y liga en línea
vendor/katex/            KaTeX 0.16 (MIT)
problemario/             un Word y un PDF por tema con los 6 problemas resueltos
docs/                    imágenes y video de este README
pruebas/demo/grabar.js   graba la demostración (un bot juega solo; Playwright)
```

## Créditos

Gráficos: Tiny City de Kenney (CC0). Fuente: Jersey 10 (OFL). Fórmulas: KaTeX (MIT). Sonidos de Crowds de Nicky Case (CC0).

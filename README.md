# SENT FROM DESERT · App (PWA)

La misma web del club + calculadora de ELO, instalable en el móvil y con soporte sin conexión.

## Contenido
- `index.html` – la web/app completa (Inicio, Nosotros, Equipo, Vitrina, The Desert Throne, Merchandising, League of Legends, **Calculadora ELO**, Únete).
- `manifest.webmanifest`, `sw.js`, `icons/` – lo que hace que se pueda instalar y abrir sin conexión.
- `api/rank.js` – pequeño servidor (función de Vercel) que consulta el rango en la API oficial de Riot.

## Publicarla (Vercel, gratis)
1. Sube esta carpeta a un repositorio de GitHub e impórtalo en https://vercel.com (o arrastra la carpeta con la CLI `vercel`).
2. En *Settings → Environment Variables* crea `RIOT_API_KEY` con tu clave de https://developer.riotgames.com
3. Redespliega. La app y la calculadora ya funcionan en `https://tu-proyecto.vercel.app`.

Notas sobre la clave de Riot:
- La clave de desarrollo **caduca cada 24 h**. Para uso continuo hay que registrar el producto en el portal de Riot y pedir una clave de producción/personal.
- Sin servidor o sin clave, la calculadora sigue funcionando: usa el botón **MANUAL** de cada jugador para indicar su rango.

## Instalarla en el móvil
- **Android (Chrome):** botón *INSTALAR APP* o menú ⋮ → *Instalar aplicación*.
- **iPhone (Safari):** Compartir → *Añadir a pantalla de inicio*.

## Actualizaciones
Cuando cambies `index.html`, sube también un nuevo nombre de versión en `sw.js` (`const CACHE = 'sfd-v2'`) para que los móviles descarguen la nueva versión.

## ¿Quieres un APK / Google Play?
Con la web ya publicada, https://www.pwabuilder.com genera el paquete Android a partir de ella.

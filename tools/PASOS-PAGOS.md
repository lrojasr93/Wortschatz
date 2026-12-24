# Pasos para cobrar Pro (parte 1: hosting y pagos)

Precio: **3,99 USD al mes** o **35 USD al año**. Al crear cuenta, cada persona tiene **7 días de Pro gratis** sin tarjeta (lo da la app, no Polar).

Haz los pasos en este orden. El orden de 1 y 2 importa: si pones el repo en privado antes de mudar la web, rumboalemania.com se cae (GitHub Pages gratis no publica repos privados).

## 1. Mudar la web a Cloudflare Pages (unos 30 minutos)

1. Crea una cuenta gratis en dash.cloudflare.com.
2. **Add a domain** → `rumboalemania.com` → plan **Free**. Cloudflare copia tus registros DNS actuales; revisa que estén y continúa.
3. Cloudflare te da dos **nameservers**. En Namecheap: Domain List → rumboalemania.com → Manage → Nameservers → **Custom DNS** → pega los dos → guardar. Puede tardar de minutos a unas horas.
4. En Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** → elige `lrojasr93/Wortschatz`.
   - Production branch: `main`
   - Build command: `node tools/site.js`
   - Build output directory: `dist`
5. Cuando termine el primer build, en el proyecto: **Custom domains → Set up a custom domain** → `rumboalemania.com`, y otra vez con `www.rumboalemania.com`.
6. Abre rumboalemania.com, /app y /en en el móvil y revisa que todo cargue. Avísame y lo reviso yo también.
7. En GitHub: repo → **Settings → Pages** → Source: **None** (apaga GitHub Pages).

## 1b. Email propio con Resend (después del paso 1.3, unos 20 minutos)

1. Resend → **Domains → Add domain** → `rumboalemania.com` (región: Ireland / eu-west-1).
2. Resend te muestra varios registros (MX, TXT de SPF y TXT de DKIM). Cópialos en **Cloudflare → rumboalemania.com → DNS → Records → Add record**, uno por uno, con el proxy (nube naranja) **apagado**. Luego en Resend toca **Verify**.
3. Resend → **API Keys → Create API key** → permiso **Sending access**, dominio rumboalemania.com. Cópiala (solo se ve una vez).
4. Supabase → **Authentication → Emails → SMTP Settings** → Enable custom SMTP:
   - Sender email: `hola@rumboalemania.com` · Sender name: `Rumbo Alemania`
   - Host: `smtp.resend.com` · Port: `465` · Username: `resend` · Password: la API key
5. Supabase → **Authentication → Rate Limits**: sube "emails per hour" a 30 o más.
6. Prueba: entra a rumboalemania.com/app con otro email tuyo y revisa que llegue el código.

## 2. Poner el repositorio en privado (2 minutos)

GitHub → repo → **Settings → General → Danger Zone → Change visibility → Private**. Cloudflare sigue publicando igual.

## 3. Supabase: tabla de planes (2 minutos)

Supabase → SQL Editor → New query → pega el contenido de `tools/pro.sql` del repo → **Run**. Crea la tabla `plans` y da 7 días de prueba a cada cuenta nueva (y a las que ya existen).

## 4. Polar: cuenta y productos (empieza en modo prueba)

1. Crea la cuenta de prueba en **sandbox.polar.sh** (allí no se cobra de verdad). La cuenta real (polar.sh) la creas igual después, con tu cuenta bancaria en Chile; ahí Stripe te pedirá verificar identidad.
2. **Products → New product**, dos veces:
   - "Wortschatz Pro mensual": suscripción, **mensual**, 3,99 USD. **Sin prueba gratis** (la prueba ya la da la app).
   - "Wortschatz Pro anual": suscripción, **anual**, 35 USD. Sin prueba gratis.
   - Copia el **ID** de cada producto.
3. **Settings → Developers → New token**, con permisos `checkouts:write` y `customer_sessions:write`. Copia el token (empieza con `polar_oat_`).
4. **Settings → Webhooks → Add endpoint**:
   - URL: `https://xyprmvlgjfdvuwjgmutu.supabase.co/functions/v1/polar-webhook`
   - Formato: **Raw**
   - Evento: solo **customer.state_changed**
   - Copia el **secret**.

## 5. Supabase: secretos y funciones

1. Supabase → **Edge Functions → Secrets** → agrega:
   - `POLAR_ACCESS_TOKEN` = el token del paso 4.3
   - `POLAR_PRODUCT_MONTH` = ID del producto mensual
   - `POLAR_PRODUCT_YEAR` = ID del producto anual
   - `POLAR_WEBHOOK_SECRET` = el secret del paso 4.4
   - `POLAR_SERVER` = `sandbox` (bórralo cuando pases a cobrar de verdad)
2. supabase.com → tu avatar → **Account → Access Tokens → Generate new token**. Cópialo.
3. GitHub → repo → **Settings → Secrets and variables → Actions → New repository secret** → nombre `SUPABASE_ACCESS_TOKEN`, valor el token anterior.
4. Cuando se una el PR, GitHub sube las dos funciones solo (pestaña Actions → "Supabase functions").

## Lo que viene después (lo hago yo)

- Sacar el contenido Pro (B1 en adelante, oficios menos uno, conversaciones e historias de B1+) de los archivos públicos y servirlo desde Supabase solo a quien tiene Pro.
- Pantalla de Pro en la app, botón Gestionar suscripción en Yo, evento pago.
- Términos con precio, renovación, cancelación y reembolso; página de precios.
- Prueba completa con tarjeta de prueba de Polar.

## Pendiente tuyo de antes (bloquea el lanzamiento)

- **Email propio para el login** (Resend o Brevo): sin esto solo tú recibes el email para entrar. Ver `vocabulario/seguridad/PASOS-SEGURIDAD.md`, punto 11. Si haces el paso 1, los registros SPF/DKIM se agregan en Cloudflare, no en Namecheap.
- **Inicio de actividades en el SII** y una consulta con un contador antes del primer cobro real.

import * as React from "react";
import type { Locale } from "@/app/i18n";

// Legal prose is written per language rather than split into strings.
export function PrivacyContent({ locale }: { locale: Locale }) {
  return locale === "es" ? <PrivacyEs /> : <PrivacyEn />;
}

function PrivacyEn() {
  return (
    <>
        <h1 className="text-3xl font-bold">Privacy Policy</h1>
        <p className="text-xs text-muted-foreground">Effective: 2026-12-10</p>

        <p className="text-sm text-muted-foreground">
          Nuto is a personal, non-commercial project that provides a URL
          shortening service. This policy explains what data is processed,
          why, and how it is handled.
        </p>

        <h2 className="text-lg font-semibold">Data we collect</h2>
        <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground">
          <li>
            Account data: when you sign up, we store your user ID and email
            address, which we receive from our identity provider.
          </li>
          <li>
            Link data: when you create a short link, we store its destination,
            its short code and, if you set them, its expiration date and
            password.
          </li>
          <li>
            Link passwords: stored as a hash, to check what visitors enter,
            and encrypted, so you can see them again in your dashboard. Never
            in plaintext.
          </li>
          <li>
            Click logs: when someone opens a short link, we record the time, a
            truncated user agent (up to 500 characters), the country code
            derived by Cloudflare, the kind of device, the app they came from
            if it opened the link in its own browser, and whether they scanned
            a QR code.
          </li>
          <li>
            We do not store IP addresses. The one time we use them is to limit
            password attempts on protected links.
          </li>
        </ul>

        <h2 className="text-lg font-semibold">How we use data</h2>
        <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground">
          <li>
            Provide the service (create, resolve, and manage short links).
          </li>
          <li>Secure protected links and validate access.</li>
          <li>Detect abuse and maintain service integrity.</li>
          <li>
            Show link owners how their links do: clicks over time, by country,
            device and app, and QR scans.
          </li>
        </ul>

        <h2 className="text-lg font-semibold">Cookies and local storage</h2>
        <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground">
          <li>Authentication cookies set by the identity provider.</li>
          <li>
            A cookie per protected link you unlock, so you don’t have to enter
            the password again for an hour. It doesn’t contain the password.
          </li>
          <li>A cookie with your language choice, if you pick one.</li>
          <li>
            A cookie that remembers, until you close the browser, that we
            already took you out of an app’s built-in browser.
          </li>
          <li>
            In your browser’s storage, and never sent to us: your preferences
            (theme, link order, live view) and, until you close the tab, the
            link you started on the home page before signing up.
          </li>
        </ul>

        <h2 className="text-lg font-semibold">Third parties</h2>
        <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground">
          <li>
            Cloudflare (Workers, KV/D1, CDN) processes traffic to deliver the
            service, including IP addresses, from which it derives the
            country. It also protects sign-up from bots (Turnstile) and counts
            visits to this site without cookies (Web Analytics).
          </li>
          <li>
            Clerk provides user authentication and manages account data per
            its own privacy terms. If you sign in with GitHub or Google, they
            share your basic profile with it.
          </li>
          <li>
            Bug and abuse reports are handled via GitHub Issues. Whatever you
            enter there is public.
          </li>
        </ul>

        <h2 className="text-lg font-semibold">Legal bases</h2>
        <p className="text-sm text-muted-foreground">
          Where applicable, we process data to perform the service you request
          and based on legitimate interests in operating, securing, and
          improving the service. We do not use data for advertising.
        </p>

        <h2 className="text-lg font-semibold">Retention</h2>
        <p className="text-sm text-muted-foreground">
          Account and link data are kept until you delete them or your account
          is removed. Expired links are deleted every night. Deleting a link
          also deletes its click logs.
        </p>

        <h2 className="text-lg font-semibold">Security</h2>
        <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground">
          <li>Transport encryption (HTTPS) is required.</li>
          <li>
            Link passwords are stored hashed and encrypted, never in plaintext.
          </li>
          <li>
            Despite reasonable measures, no method of storage or transmission
            is 100% secure.
          </li>
        </ul>

        <h2 className="text-lg font-semibold">Your rights</h2>
        <p className="text-sm text-muted-foreground">
          Depending on your location, you may have rights to access, correct,
          export, or delete your data. You can remove links you created and
          delete your account to stop further processing.
        </p>

        <h2 className="text-lg font-semibold">International transfers</h2>
        <p className="text-sm text-muted-foreground">
          Infrastructure is provided by Cloudflare and may process data in
          multiple regions. By using the service, you acknowledge these
          transfers.
        </p>

        <h2 className="text-lg font-semibold">Children’s privacy</h2>
        <p className="text-sm text-muted-foreground">
          The service is not directed to children under 13, and we do not
          knowingly collect data from them.
        </p>

        <h2 className="text-lg font-semibold">Changes</h2>
        <p className="text-sm text-muted-foreground">
          We may update this policy from time to time. Material changes will
          be reflected on this page with a new effective date.
        </p>

        <h2 className="text-lg font-semibold">Contact</h2>
        <p className="text-sm text-muted-foreground">
          For privacy requests or questions, please open an issue at{" "}
          <a
            className="underline"
            href="https://github.com/andesvel/nuto/issues"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/andesvel/nuto/issues
          </a>
          .
        </p>

        <p className="text-xs text-muted-foreground">
          This document is provided for transparency and does not constitute
          legal advice.
        </p>
    </>
  );
}

function PrivacyEs() {
  return (
    <>
        <h1 className="text-3xl font-bold">Política de privacidad</h1>
        <p className="text-xs text-muted-foreground">Vigente desde: 2026-12-10</p>

        <p className="text-sm text-muted-foreground">
          Nuto es un proyecto personal y sin fines comerciales que ofrece un
          servicio para acortar URLs. Esta política explica qué datos se
          procesan, para qué y cómo se tratan.
        </p>

        <h2 className="text-lg font-semibold">Datos que recopilamos</h2>
        <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground">
          <li>
            Datos de la cuenta: cuando te registras, guardamos tu ID de usuario
            y tu correo, que recibimos de nuestro proveedor de identidad.
          </li>
          <li>
            Datos de los links: cuando creas un link corto, guardamos su
            destino, su código corto y, si los configuras, su fecha de
            vencimiento y su contraseña.
          </li>
          <li>
            Contraseñas de los links: se guardan como hash, para comprobar la
            que escribe cada visitante, y cifradas, para que puedas volver a
            verlas en tu panel. Nunca en texto plano.
          </li>
          <li>
            Registros de clics: cuando alguien abre un link corto, registramos
            la hora, un user agent recortado (hasta 500 caracteres), el código
            de país que deduce Cloudflare, el tipo de dispositivo, la app desde
            la que llegó si abrió el link en su propio navegador, y si escaneó
            un código QR.
          </li>
          <li>
            No guardamos direcciones IP. Solo las usamos para limitar los
            intentos de contraseña en los links protegidos.
          </li>
        </ul>

        <h2 className="text-lg font-semibold">Cómo usamos los datos</h2>
        <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground">
          <li>Prestar el servicio (crear, resolver y gestionar links cortos).</li>
          <li>Proteger los links con contraseña y validar el acceso.</li>
          <li>Detectar abusos y mantener la integridad del servicio.</li>
          <li>
            Mostrar a quien creó un link cómo le va: clics en el tiempo, por
            país, dispositivo y app, y escaneos de QR.
          </li>
        </ul>

        <h2 className="text-lg font-semibold">Cookies y almacenamiento local</h2>
        <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground">
          <li>Cookies de autenticación del proveedor de identidad.</li>
          <li>
            Una cookie por cada link protegido que abres, para no pedirte la
            contraseña otra vez durante una hora. No contiene la contraseña.
          </li>
          <li>Una cookie con el idioma que elegiste, si eliges uno.</li>
          <li>
            Una cookie que recuerda, hasta que cierres el navegador, que ya te
            sacamos del navegador interno de una app.
          </li>
          <li>
            En el almacenamiento de tu navegador, sin enviárnoslo: tus
            preferencias (tema, orden de los links, vista en vivo) y, hasta que
            cierres la pestaña, el link que empezaste en la página de inicio
            antes de registrarte.
          </li>
        </ul>

        <h2 className="text-lg font-semibold">Terceros</h2>
        <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground">
          <li>
            Cloudflare (Workers, KV/D1, CDN) procesa el tráfico para prestar el
            servicio, incluidas las direcciones IP, de las que deduce el país.
            También protege el registro contra bots (Turnstile) y cuenta las
            visitas a este sitio sin usar cookies (Web Analytics).
          </li>
          <li>
            Clerk se encarga de la autenticación y gestiona los datos de la
            cuenta según sus propios términos de privacidad. Si entras con
            GitHub o Google, ellos le comparten tu perfil básico.
          </li>
          <li>
            Los reportes de errores y de abuso se gestionan en GitHub Issues. Lo
            que escribas ahí queda público.
          </li>
        </ul>

        <h2 className="text-lg font-semibold">Bases legales</h2>
        <p className="text-sm text-muted-foreground">
          Cuando corresponde, procesamos los datos para prestar el servicio que
          solicitas y por el interés legítimo de operar, proteger y mejorar el
          servicio. No usamos los datos para publicidad.
        </p>

        <h2 className="text-lg font-semibold">Conservación</h2>
        <p className="text-sm text-muted-foreground">
          Los datos de la cuenta y de los links se conservan hasta que los
          elimines o se elimine tu cuenta. Los links vencidos se eliminan cada
          noche. Al eliminar un link también se eliminan sus registros de clics.
        </p>

        <h2 className="text-lg font-semibold">Seguridad</h2>
        <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground">
          <li>Se exige cifrado en tránsito (HTTPS).</li>
          <li>
            Las contraseñas de los links se guardan como hash y cifradas, nunca
            en texto plano.
          </li>
          <li>
            Aunque tomamos medidas razonables, ningún método de almacenamiento o
            transmisión es 100 % seguro.
          </li>
        </ul>

        <h2 className="text-lg font-semibold">Tus derechos</h2>
        <p className="text-sm text-muted-foreground">
          Según dónde vivas, puedes tener derecho a acceder, corregir, exportar
          o eliminar tus datos. Puedes borrar los links que creaste y eliminar
          tu cuenta para que dejemos de procesarlos.
        </p>

        <h2 className="text-lg font-semibold">Transferencias internacionales</h2>
        <p className="text-sm text-muted-foreground">
          La infraestructura la provee Cloudflare y puede procesar datos en
          varias regiones. Al usar el servicio, aceptas estas transferencias.
        </p>

        <h2 className="text-lg font-semibold">Privacidad de menores</h2>
        <p className="text-sm text-muted-foreground">
          El servicio no está dirigido a menores de 13 años y no recopilamos sus
          datos de forma intencional.
        </p>

        <h2 className="text-lg font-semibold">Cambios</h2>
        <p className="text-sm text-muted-foreground">
          Podemos actualizar esta política de vez en cuando. Los cambios
          importantes se publicarán en esta página con una nueva fecha de
          vigencia.
        </p>

        <h2 className="text-lg font-semibold">Contacto</h2>
        <p className="text-sm text-muted-foreground">
          Para solicitudes o preguntas sobre privacidad, abre un issue en{" "}
          <a
            className="underline"
            href="https://github.com/andesvel/nuto/issues"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/andesvel/nuto/issues
          </a>
          .
        </p>

        <p className="text-xs text-muted-foreground">
          Este documento se ofrece por transparencia y no constituye asesoría
          legal.
        </p>
    </>
  );
}

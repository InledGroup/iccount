/**
 * Textos legales de Iccount (es/en). Describen únicamente lo que el servicio
 * hace según su código; si el código cambia, hay que actualizarlos.
 * Responsable y datos de contacto: los mismos que el aviso legal de inled.es.
 */

import type { Locale } from '../i18n';

export interface LegalBlock {
  h?: string;
  p?: string[];
  ul?: string[];
  table?: { head: string[]; rows: string[][] };
}

export interface LegalDoc {
  title: string;
  updated: string;
  blocks: LegalBlock[];
}

export type LegalKind = 'privacy' | 'legal' | 'cookies';

const OWNER = 'Jaime González Herráiz';
const MAIL = 'contacto@inled.es';

const privacyEs: LegalDoc = {
  title: 'Política de privacidad de Iccount',
  updated: 'Última actualización: 23 de diciembre de 2026',
  blocks: [
    {
      p: [
        'Iccount (iccount.inled.es) es el servicio de cuentas y de inicio de sesión único de Inled. Esta política describe qué datos trata Iccount y para qué. Complementa la política general de inled.es y, en lo que se refiere a Iccount, prevalece sobre ella.',
      ],
    },
    {
      h: '1. Responsable',
      ul: [`Responsable: ${OWNER}`, `Contacto: ${MAIL}`],
    },
    {
      h: '2. Qué datos se guardan',
      p: [
        'Iccount está diseñado para que el servidor no pueda leer tu email ni tu contraseña. Tu navegador deriva claves de la contraseña y cifra los datos antes de enviarlos. En la base de datos se guardan:',
      ],
      table: {
        head: ['Dato', 'Qué es', '¿Puede leerlo el servidor?'],
        rows: [
          ['Identificador de cuenta', 'Un UUID aleatorio.', 'Sí.'],
          [
            'Índice ciego del email',
            'Un HMAC del email con un secreto del servidor. Sirve para localizar tu cuenta al iniciar sesión.',
            'No revela el email sin ese secreto, pero permite comprobar si un email concreto tiene cuenta.',
          ],
          ['Email cifrado', 'Tu email cifrado en tu navegador con una clave derivada de tu contraseña.', 'No.'],
          [
            'Verificador de contraseña',
            'Un HMAC de una clave derivada de tu contraseña. Tu contraseña no se envía nunca.',
            'No permite recuperar la contraseña.',
          ],
          [
            'Parámetros de derivación y claves envueltas',
            'Sal, número de iteraciones, tu clave de usuario cifrada con tu contraseña y cifrada con tu clave de recuperación.',
            'No.',
          ],
          ['Perfil cifrado', 'Datos de perfil cifrados en tu navegador.', 'No.'],
          ['Fecha de creación', 'Cuándo se creó la cuenta.', 'Sí.'],
          [
            'Copia compartible del perfil (opcional)',
            'Solo si marcas «Compartir mi nombre y email con las apps de Inled» al registrarte: tu email y nombre, cifrados con una clave del servidor.',
            'Sí. El servidor la descifra para entregar esos datos a las aplicaciones que autorices.',
          ],
        ],
      },
      ul: [
        'Si eres desarrollador y registras una aplicación en «Developer options», se guardan su nombre, URIs de redirección, permisos, un hash de su secreto, su identificador y tu identificador de cuenta como propietario.',
        'Códigos de autorización OAuth: se guardan con hash, caducan a los 60 segundos y se borran al canjearse o de forma periódica.',
        'La clave de recuperación se genera en tu navegador y se muestra una sola vez. El servidor no la guarda. Si pierdes la contraseña y la clave de recuperación, no podemos recuperar tu cuenta.',
      ],
    },
    {
      h: '3. Finalidades y base jurídica',
      table: {
        head: ['Finalidad', 'Base jurídica'],
        rows: [
          ['Crear y mantener tu cuenta y permitirte iniciar sesión en los servicios de Inled.', 'Ejecución del servicio gratuito que solicitas (art. 6.1.b RGPD).'],
          ['Entregar tu nombre y email a las aplicaciones que autorices, si activaste la copia compartible.', 'Tu consentimiento (art. 6.1.a RGPD), que puedes retirar borrando la cuenta.'],
          ['Seguridad: limitar intentos de acceso y evitar abusos.', 'Interés legítimo (art. 6.1.f RGPD).'],
        ],
      },
    },
    {
      h: '4. Aplicaciones de terceros',
      p: [
        'Cuando una aplicación te pide acceso, Iccount te muestra qué permisos solicita. Si la aplicación no es de Inled, se indica expresamente. Al aceptar, la aplicación recibe tu identificador de cuenta y, según los permisos y si activaste la copia compartible, tu nombre y email. A partir de ese momento, el tratamiento por esa aplicación depende de su responsable y de su propia política de privacidad.',
      ],
    },
    {
      h: '5. Destinatarios y proveedores',
      ul: [
        'Cloudflare, Inc.: alojamiento (Workers), base de datos (D1) y red de distribución. Trata el tráfico técnico, incluida la dirección IP, para servir y proteger el servicio, y el servicio tiene activados los registros de observabilidad de Cloudflare Workers, que pueden incluir datos técnicos de las peticiones (como URL, estado y errores). Cloudflare aplica el Data Privacy Framework y cláusulas contractuales tipo para transferencias internacionales.',
      ],
      p: [
        'Para distinguir personas de programas automáticos, al iniciar sesión o crear una cuenta se usa Cloudflare Turnstile (captcha). Su script se carga desde challenges.cloudflare.com y Cloudflare puede analizar señales de tu navegador y tu dirección IP para esa comprobación; su tratamiento se rige por la política de Cloudflare. Iccount solo recibe de Cloudflare si la comprobación ha sido superada.',
        'Aparte de Turnstile, el código de Iccount no incluye analítica ni rastreadores de terceros, ni publicidad. No vendemos ni cedemos datos a terceros distintos de los indicados.',
      ],
    },
    {
      h: '6. Conservación',
      ul: [
        'Cuenta: mientras no la elimines. Puedes eliminarla tú mismo en «Mi cuenta → Eliminar cuenta» (pide tu contraseña). Se borran la cuenta, los códigos pendientes y las aplicaciones que hayas registrado.',
        'Sesión: cookie de 12 horas; no se guarda ninguna sesión en el servidor.',
        'Registros técnicos de Cloudflare: según la configuración y los plazos de Cloudflare.',
      ],
      p: ['Eliminar tu cuenta de Iccount no elimina automáticamente los datos que otras aplicaciones de Inled hayan guardado asociados a tu identificador. Bórralos antes en cada aplicación o pídenoslo por email.'],
    },
    {
      h: '7. Tus derechos',
      p: [
        `Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a ${MAIL}. Como la mayor parte de tus datos está cifrada con claves que solo tú tienes, es posible que no podamos localizarlos ni entregártelos sin tu participación; la supresión puedes hacerla tú desde tu cuenta. También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).`,
      ],
    },
    {
      h: '8. Menores',
      p: ['Iccount no está dirigido a menores de 14 años. Si crees que un menor se ha registrado, escríbenos y eliminaremos la cuenta.'],
    },
    {
      h: '9. Cambios',
      p: ['Podemos actualizar esta política si cambia el servicio o la normativa. La fecha de arriba indica la última versión.'],
    },
  ],
};

const privacyEn: LegalDoc = {
  title: 'Iccount privacy policy',
  updated: 'Last updated: 23 December 2026',
  blocks: [
    {
      p: [
        'Iccount (iccount.inled.es) is Inled’s account and single sign-on service. This policy describes what data Iccount processes and why. It complements the general inled.es policy and, as far as Iccount is concerned, takes precedence over it.',
      ],
    },
    { h: '1. Controller', ul: [`Controller: ${OWNER}`, `Contact: ${MAIL}`] },
    {
      h: '2. What data is stored',
      p: [
        'Iccount is designed so that the server cannot read your email or your password. Your browser derives keys from your password and encrypts data before sending it. The database stores:',
      ],
      table: {
        head: ['Data', 'What it is', 'Can the server read it?'],
        rows: [
          ['Account identifier', 'A random UUID.', 'Yes.'],
          [
            'Email blind index',
            'An HMAC of your email with a server secret. Used to find your account when you sign in.',
            'It does not reveal the email without that secret, but it allows checking whether a specific email has an account.',
          ],
          ['Encrypted email', 'Your email, encrypted in your browser with a key derived from your password.', 'No.'],
          [
            'Password verifier',
            'An HMAC of a key derived from your password. Your password is never sent.',
            'It cannot be used to recover the password.',
          ],
          [
            'Derivation parameters and wrapped keys',
            'Salt, iteration count, your user key encrypted with your password and with your recovery key.',
            'No.',
          ],
          ['Encrypted profile', 'Profile data encrypted in your browser.', 'No.'],
          ['Creation date', 'When the account was created.', 'Yes.'],
          [
            'Shareable profile copy (optional)',
            'Only if you tick “Share my name and email with Inled apps” when registering: your email and name, encrypted with a server key.',
            'Yes. The server decrypts it to hand that data to the applications you authorize.',
          ],
        ],
      },
      ul: [
        'If you are a developer and register an application under “Developer options”, we store its name, redirect URIs, scopes, a hash of its secret, its identifier and your account identifier as owner.',
        'OAuth authorization codes: stored hashed, they expire after 60 seconds and are deleted when redeemed or periodically.',
        'The recovery key is generated in your browser and shown once. The server does not store it. If you lose both your password and your recovery key, we cannot recover your account.',
      ],
    },
    {
      h: '3. Purposes and legal basis',
      table: {
        head: ['Purpose', 'Legal basis'],
        rows: [
          ['Creating and maintaining your account and letting you sign in to Inled services.', 'Performance of the free service you request (Art. 6(1)(b) GDPR).'],
          ['Handing your name and email to applications you authorize, if you enabled the shareable copy.', 'Your consent (Art. 6(1)(a) GDPR), which you can withdraw by deleting your account.'],
          ['Security: limiting sign-in attempts and preventing abuse.', 'Legitimate interest (Art. 6(1)(f) GDPR).'],
        ],
      },
    },
    {
      h: '4. Third-party applications',
      p: [
        'When an application asks for access, Iccount shows the permissions it requests. If the application is not from Inled, this is stated explicitly. By accepting, the application receives your account identifier and, depending on the permissions and whether you enabled the shareable copy, your name and email. From then on, that application’s processing depends on its own controller and privacy policy.',
      ],
    },
    {
      h: '5. Recipients and providers',
      ul: [
        'Cloudflare, Inc.: hosting (Workers), database (D1) and content delivery. It processes technical traffic, including IP addresses, to serve and protect the service, and the service has Cloudflare Workers observability logs enabled, which may include technical request data (such as URL, status and errors). Cloudflare relies on the Data Privacy Framework and standard contractual clauses for international transfers.',
      ],
      p: [
        'To tell people from automated programs, Cloudflare Turnstile (a captcha) is used when you sign in or create an account. Its script loads from challenges.cloudflare.com and Cloudflare may analyse signals from your browser and your IP address for that check; its processing is governed by Cloudflare’s policy. Iccount only receives from Cloudflare whether the check was passed.',
        'Apart from Turnstile, Iccount’s code includes no third-party analytics, trackers or advertising. We do not sell or share data with third parties other than those listed.',
      ],
    },
    {
      h: '6. Retention',
      ul: [
        'Account: until you delete it. You can delete it yourself under “My account → Delete account” (requires your password). The account, pending codes and applications you registered are removed.',
        'Session: 12-hour cookie; no session is stored on the server.',
        'Cloudflare technical logs: according to Cloudflare’s configuration and retention periods.',
      ],
      p: ['Deleting your Iccount account does not automatically delete data that other Inled applications have stored against your identifier. Delete it in each application first, or ask us by email.'],
    },
    {
      h: '7. Your rights',
      p: [
        `You can exercise your rights of access, rectification, erasure, objection, restriction and portability by writing to ${MAIL}. Because most of your data is encrypted with keys only you hold, we may not be able to locate or hand it over without your involvement; you can erase it yourself from your account. You may also lodge a complaint with the Spanish Data Protection Agency (www.aepd.es).`,
      ],
    },
    {
      h: '8. Minors',
      p: ['Iccount is not aimed at children under 14. If you believe a minor has registered, write to us and we will delete the account.'],
    },
    { h: '9. Changes', p: ['We may update this policy if the service or the regulations change. The date above shows the latest version.'] },
  ],
};

const legalEs: LegalDoc = {
  title: 'Aviso legal de Iccount',
  updated: 'Última actualización: 23 de diciembre de 2026',
  blocks: [
    {
      h: '1. Información general',
      p: ['En cumplimiento del artículo 10 de la Ley 34/2002 (LSSI-CE), se facilitan los datos del titular de este sitio web:'],
      ul: [`Titular: ${OWNER}`, `Contacto: ${MAIL}`, 'Sitio web: https://iccount.inled.es (parte de https://inled.es)'],
    },
    {
      h: '2. Objeto',
      p: ['Este aviso regula el acceso y uso de Iccount, el servicio gratuito de cuentas e inicio de sesión único de Inled. Usarlo implica aceptar este aviso; si no estás de acuerdo, no lo utilices. Es de aplicación junto con el aviso legal general de inled.es.'],
    },
    {
      h: '3. Condiciones de uso',
      p: ['Te comprometes a usar el servicio de forma lícita y diligente. Queda prohibido:'],
      ul: [
        'Usarlo para actividades contrarias a la ley, la moral o el orden público.',
        'Introducir código malicioso o intentar dañar, sobrecargar o acceder sin autorización al servicio o a cuentas ajenas.',
        'Registrarte con datos falsos o suplantar a otra persona.',
        'Registrar aplicaciones OAuth que se hagan pasar por Inled o por otra entidad, o que engañen a los usuarios sobre su identidad o finalidad.',
      ],
    },
    {
      h: '4. Tu cuenta y tus claves',
      p: ['Eres responsable de custodiar tu contraseña y tu clave de recuperación. Al estar tus datos cifrados con claves que solo tú posees, si pierdes ambas no podremos recuperar tu cuenta.'],
    },
    {
      h: '5. Propiedad intelectual y marcas',
      p: [
        `${OWNER} es titular del software propio de este sitio, distribuido bajo la licencia MIT-INLED (license.inled.es), salvo el código de terceros, que conserva su licencia. «Inled Group» y «TEA Friendly» son marcas de su titular; su uso con fines que induzcan a confusión o suplanten su identidad está prohibido. Se permiten las menciones nominativas de buena fe con fines informativos.`,
      ],
    },
    {
      h: '6. Exclusión de garantías y responsabilidad',
      p: ['El servicio se presta gratuitamente y «tal cual». No garantizamos su disponibilidad continua ni la ausencia de errores, y no respondemos de los daños derivados de su falta de disponibilidad, de errores del software, del uso inadecuado por parte del usuario ni del funcionamiento de aplicaciones de terceros que uses con Iccount. Podemos modificar o suspender el servicio o eliminar cuentas.'],
    },
    {
      h: '7. Enlaces',
      p: ['Este sitio puede enlazar a sitios de terceros sobre los que no tenemos control ni asumimos responsabilidad.'],
    },
    {
      h: '8. Legislación y jurisdicción',
      p: ['Se aplica la legislación española. Salvo que la normativa de consumidores disponga otra cosa, las partes se someten a los juzgados y tribunales de la localidad de residencia del titular.'],
    },
  ],
};

const legalEn: LegalDoc = {
  title: 'Iccount legal notice',
  updated: 'Last updated: 23 December 2026',
  blocks: [
    {
      h: '1. General information',
      p: ['In compliance with Article 10 of Spanish Law 34/2002 (LSSI-CE), the owner of this website is identified below:'],
      ul: [`Owner: ${OWNER}`, `Contact: ${MAIL}`, 'Website: https://iccount.inled.es (part of https://inled.es)'],
    },
    {
      h: '2. Purpose',
      p: ['This notice governs access to and use of Iccount, Inled’s free account and single sign-on service. Using it means accepting this notice; if you do not agree, do not use it. It applies together with the general legal notice of inled.es.'],
    },
    {
      h: '3. Terms of use',
      p: ['You agree to use the service lawfully and diligently. The following is prohibited:'],
      ul: [
        'Using it for activities contrary to the law, morality or public order.',
        'Introducing malicious code or attempting to damage, overload or gain unauthorized access to the service or to other people’s accounts.',
        'Registering with false data or impersonating another person.',
        'Registering OAuth applications that impersonate Inled or another entity, or that mislead users about their identity or purpose.',
      ],
    },
    {
      h: '4. Your account and keys',
      p: ['You are responsible for safeguarding your password and recovery key. Because your data is encrypted with keys only you hold, if you lose both we cannot recover your account.'],
    },
    {
      h: '5. Intellectual property and trademarks',
      p: [
        `${OWNER} owns the software of this site, distributed under the MIT-INLED licence (license.inled.es), except third-party code, which keeps its own licence. “Inled Group” and “TEA Friendly” are trademarks of their owner; using them in ways that cause confusion or impersonate their identity is prohibited. Good-faith nominative mentions for informational purposes are allowed.`,
      ],
    },
    {
      h: '6. Disclaimer and liability',
      p: ['The service is provided free of charge and “as is”. We do not guarantee continuous availability or the absence of errors, and we are not liable for damage arising from unavailability, software errors, misuse by the user, or the behaviour of third-party applications you use with Iccount. We may modify or suspend the service or delete accounts.'],
    },
    { h: '7. Links', p: ['This site may link to third-party sites over which we have no control and for which we accept no responsibility.'] },
    {
      h: '8. Governing law and jurisdiction',
      p: ['Spanish law applies. Unless consumer legislation provides otherwise, the parties submit to the courts of the owner’s place of residence.'],
    },
  ],
};

const cookiesEs: LegalDoc = {
  title: 'Política de cookies de Iccount',
  updated: 'Última actualización: 23 de diciembre de 2026',
  blocks: [
    {
      p: [
        'Iccount solo usa una cookie estrictamente necesaria y una de preferencia que se crea únicamente si tú eliges un idioma. No usa cookies de analítica ni de publicidad.',
        'En la pantalla de acceso se carga el captcha de Cloudflare Turnstile desde challenges.cloudflare.com, con la única finalidad de comprobar que eres una persona. Lo que Cloudflare pueda guardar en tu navegador para ello depende de Cloudflare (consulta su política); Iccount no lo usa para ningún otro fin.',
      ],
    },
    {
      h: 'Cookies',
      table: {
        head: ['Nombre', 'Finalidad', 'Duración', 'Tipo'],
        rows: [
          ['iccount_session', 'Mantiene tu sesión iniciada. Contiene un token firmado; es HttpOnly, Secure y SameSite=Lax.', '12 horas', 'Estrictamente necesaria (propia)'],
          ['iccount_lang', 'Recuerda el idioma (es/en) que eliges con el selector de la cabecera. Solo se crea al usar el selector.', '1 año', 'Preferencia, a petición tuya (propia)'],
        ],
      },
    },
    {
      h: 'Almacenamiento del navegador',
      table: {
        head: ['Clave', 'Finalidad', 'Duración'],
        rows: [['sessionStorage: iccount:recoveryKey', 'Guarda temporalmente tu clave de recuperación tras registrarte para mostrártela una vez en «Mi cuenta». Se borra al descartarla, al eliminar la cuenta o al cerrar la pestaña.', 'Sesión de la pestaña']],
      },
    },
    {
      h: 'Cómo gestionarlas',
      p: ['Puedes borrar o bloquear las cookies desde la configuración de tu navegador. Si bloqueas iccount_session no podrás mantener la sesión iniciada. Más información sobre el tratamiento de datos en la política de privacidad.'],
    },
  ],
};

const cookiesEn: LegalDoc = {
  title: 'Iccount cookie policy',
  updated: 'Last updated: 23 December 2026',
  blocks: [
    {
      p: [
        'Iccount uses one strictly necessary cookie and one preference cookie that is only created if you choose a language. It uses no analytics or advertising cookies.',
        'The sign-in screen loads the Cloudflare Turnstile captcha from challenges.cloudflare.com, solely to check that you are a person. What Cloudflare may store in your browser for this depends on Cloudflare (see its policy); Iccount does not use it for any other purpose.',
      ],
    },
    {
      h: 'Cookies',
      table: {
        head: ['Name', 'Purpose', 'Duration', 'Type'],
        rows: [
          ['iccount_session', 'Keeps you signed in. Holds a signed token; it is HttpOnly, Secure and SameSite=Lax.', '12 hours', 'Strictly necessary (first-party)'],
          ['iccount_lang', 'Remembers the language (es/en) you pick with the header selector. Only created when you use the selector.', '1 year', 'Preference, at your request (first-party)'],
        ],
      },
    },
    {
      h: 'Browser storage',
      table: {
        head: ['Key', 'Purpose', 'Duration'],
        rows: [['sessionStorage: iccount:recoveryKey', 'Temporarily holds your recovery key after registration so it can be shown once in “My account”. Cleared when dismissed, when the account is deleted or when the tab closes.', 'Tab session']],
      },
    },
    {
      h: 'Managing them',
      p: ['You can delete or block cookies in your browser settings. If you block iccount_session you will not be able to stay signed in. More on data processing in the privacy policy.'],
    },
  ],
};

const docs: Record<Locale, Record<LegalKind, LegalDoc>> = {
  es: { privacy: privacyEs, legal: legalEs, cookies: cookiesEs },
  en: { privacy: privacyEn, legal: legalEn, cookies: cookiesEn },
};

export function legalDoc(locale: Locale, kind: LegalKind): LegalDoc {
  return docs[locale][kind];
}

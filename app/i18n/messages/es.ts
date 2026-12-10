import {
  MAX_LONG_URL_LENGTH,
  MAX_PASSWORD_LENGTH,
  MAX_SHORT_CODE_LENGTH,
} from "@/utils/validate-link-input";
import type { Messages } from "./en";

// Neutral Latin American Spanish, addressing the reader as "tú".
export const es: Messages = {
  meta: {
    homeTitle: "Nuto · Links cortos que se abren en la app",
    homeDescription:
      "Acortador de links gratis: tus links salen de navegadores internos como el de Instagram y abren YouTube, Spotify o tu navegador. Con contraseña, vencimiento, códigos QR y estadísticas.",
    privacyTitle: "Política de privacidad · Nuto",
    privacyDescription:
      "Qué datos procesa Nuto y para qué: tu cuenta, tus links y los clics que reciben, sin guardar direcciones IP y con las contraseñas de los links cifradas.",
    disclaimerTitle: "Aviso legal · Nuto",
    disclaimerDescription:
      "Nuto es un acortador de links gratuito y sin fines comerciales. Conoce cómo trata los links que crean los usuarios, qué contenido está prohibido y cómo reportar un link abusivo.",
    dashboardTitle: "Panel · Nuto",
    analyticsTitle: "Estadísticas · Nuto",
    signInTitle: "Iniciar sesión · Nuto",
    signUpTitle: "Crear cuenta · Nuto",
    gateTitle: (slug: string) => `Abriendo ${slug} · Nuto`,
    ogImageAlt: "Nuto: links cortos que se abren en la app",
    appDescription:
      "Acortador de links que escapa de los navegadores internos de las apps y abre YouTube, Spotify y otros links en sus apps nativas.",
    features: [
      "Sale del navegador interno de Instagram, Facebook, Threads y otras apps",
      "Abre links de YouTube, Spotify, Netflix, Amazon y más de 20 apps en sus apps nativas en Android",
      "Códigos cortos personalizados",
      "Links con contraseña",
      "Links con fecha de vencimiento",
      "Códigos QR",
      "Estadísticas de clics sin guardar direcciones IP",
    ],
  },
  common: {
    cancel: "Cancelar",
    clear: "Borrar",
    loading: "Cargando",
    togglePassword: "Mostrar u ocultar la contraseña",
    showPassword: "Mostrar contraseña",
    hidePassword: "Ocultar contraseña",
  },
  header: {
    goToDashboard: "Ir al panel",
    github: "Nuto en GitHub",
    signIn: "Iniciar sesión",
    searchPlaceholder: "Busca en tus links",
    links: "links",
  },
  theme: {
    change: "Cambiar tema",
    title: "Tema",
    light: "Claro",
    dark: "Oscuro",
    system: "Sistema",
  },
  language: {
    label: "Idioma",
    suggestion: "Esta página también está disponible en español.",
    switchTo: "Ver en español",
    dismiss: "Cerrar",
  },
  inApp: {
    title: (app: string | null) =>
      app
        ? `Estás en el navegador interno de ${app}.`
        : "Estás en el navegador interno de una app.",
    body: "Abre Nuto en tu navegador para iniciar sesión y usarlo completo.",
    open: "Abrir en el navegador",
    dismiss: "Cerrar",
  },
  footer: {
    madeBy: "Hecho por Andres con",
    disclaimer: "Aviso legal",
    privacy: "Política de privacidad",
    reportBug: "Reportar un error",
  },
  landing: {
    hero: {
      lockup: "diminuto, acortado a nuto",
      title: "Links cortos que se abren en la app",
      body: "Nuto viene de diminuto: acortamos hasta el nombre. Si alguien toca tu link dentro de Instagram, sale a YouTube, a Spotify o a su navegador.",
      inputLabel: "Tu link largo",
      placeholder: "Pega tu link más largo",
      shorten: "Acortar",
      hint: "Pega uno y míralo encoger.",
      result: (before: number, after: number) =>
        `De ${before} caracteres a ${after}.`,
      saveSignedOut: "Crear cuenta y guardarlo",
      saveSignedIn: "Guardarlo en tu panel",
    },
    showcase: {
      title: "Qué hace distinto a un link de Nuto",
      words: ["video", "vence", "clave", "qr", "clics"],
      trapped: {
        title: "Un link normal se queda atrapado en Instagram",
        body: "Se abre en un navegador apretado, sin sesión iniciada y lejos de la app.",
        action: "Sácalo de ahí",
        browser: "Navegador de la app",
        stuck: "Este video no cabe",
        signIn: "Inicia sesión para verlo",
      },
      simulator: {
        inApp: "Si tocan tu link en",
        onPhone: "desde",
        goesTo: "y va a",
        appLabel: "App",
        phoneLabel: "Teléfono",
        destinationLabel: "Destino",
        yourSite: "tu web",
        exampleCode: "video",
        verdicts: {
          none: "Sale solo",
          maybe: "Sale solo",
          tap: "Sale con un toque",
          menu: "Hay que sacarlo a mano",
        },
        targets: {
          app: (name: string) => `la app de ${name}`,
          safari: "Safari",
          browser: "el navegador del teléfono",
        },
        stops: { safari: "Safari", browser: "Su navegador" },
        details: {
          none: (_app: string, target: string) =>
            `Nuto abre ${target} sin mostrar nada en el medio.`,
          maybe: (app: string, target: string) =>
            `Nuto abre ${target} apenas carga. Si ${app} lo frena, queda un botón.`,
          tap: (app: string, target: string) =>
            `${app} solo deja salir si la persona toca. Nuto le pone un botón hacia ${target}.`,
          menu: (app: string) =>
            `${app} bloquea la salida. Nuto explica cómo salir desde el menú y deja copiar el link.`,
        },
        noApp: "Si no tiene la app, abre la web.",
        offersApp: (name: string) => `También ofrece un botón directo a ${name}.`,
      },
      expiry: {
        title: "Este link vence en segundos",
        expired: "Ya venció",
        body: "Eliges fecha y hora. Después, deja de llevar a cualquier parte.",
      },
      password: {
        locked: {
          title: "Este link pide contraseña",
          body: "Solo entra quien la sabe. Prueba con “nuto”.",
        },
        wrong: {
          title: "Esa no es",
          body: "Aquí no entra cualquiera. Prueba con “nuto”.",
        },
        open: {
          title: "Contraseña correcta",
          body: "Aquí tu visita ya estaría viendo el link de verdad.",
        },
        label: "Contraseña",
        enter: "Entrar",
        lockAgain: "Cerrar otra vez",
      },
      qr: {
        title: "Cada link trae su QR",
        body: "Escanea este, sí funciona. Y Nuto sabe cuándo alguien llegó por él.",
        label: "Código QR que abre nuto.dev",
      },
      clicks: {
        title: "Sabes a qué hora te visitan",
        body: "Clics por hora, país, app y teléfono. Nunca guardamos la IP. Datos de ejemplo.",
      },
    },
    closing: {
      title: "El tuyo empieza aquí",
      placeholder: "tulink",
      action: "Crear mi link",
      hint: "Gratis. Solo necesitas una cuenta.",
      tooShort: "Usa al menos 4 caracteres.",
      reserved: "Esa palabra está reservada, prueba otra.",
    },
  },
  faq: {
    title: "Preguntas",
    items: [
      {
        question: "¿Qué es un navegador interno?",
        answer:
          "Es la vista web que usan apps como Instagram, TikTok y Facebook cuando tocas un link. Ahí no tienes sesión iniciada en nada, y los links de YouTube o Spotify se reproducen en una página apretada en vez de en la app.",
      },
      {
        question: "¿Cómo abre Nuto los links en la app nativa?",
        answer:
          "Nuto revisa dónde se tocó el link. En Android, los links de apps que conoce (YouTube, Spotify, Apple Music, SoundCloud, Deezer, Twitch, Netflix, Instagram, X, WhatsApp, Telegram, Amazon, Google Maps y otras) se abren en esa app, o en la web si no está instalada. En iPhone, los links salen del navegador interno hacia tu navegador, con un botón que abre YouTube, Spotify o WhatsApp. Algunas apps, como TikTok en iPhone, no dejan salir a los links: ahí Nuto explica cómo hacerlo a mano. En computadoras es una redirección normal.",
      },
      {
        question: "¿Nuto es gratis?",
        answer:
          "Sí. Nuto es un proyecto gratuito y sin fines comerciales. Solo necesitas una cuenta gratis para crear links, y cada cuenta tiene un límite de links.",
      },
      {
        question: "¿Puedo proteger un link con contraseña?",
        answer:
          "Sí. Quien lo visite tiene que escribir la contraseña antes de ser redirigido. Se guarda como hash con sal, nunca en texto plano, y los intentos fallidos repetidos tienen un límite.",
      },
      {
        question: "¿Un link puede vencer?",
        answer:
          "Sí. Elige una fecha y hora de vencimiento al crear o editar un link. Cuando pasa, el link deja de redirigir y muestra que venció.",
      },
      {
        question: "¿Qué registra Nuto cuando alguien hace clic en un link?",
        answer:
          "La hora, el país de la visita, el user agent del navegador, el tipo de dispositivo y si llegó por un código QR o desde una app. Es lo que ves en tus estadísticas. Nuto nunca guarda direcciones IP.",
      },
    ],
  },
  dashboard: {
    noResults: (query: string) => `No hay resultados para “${query}”.`,
    emptyTitle: "Todavía no tienes links",
    emptyBody: "Empieza creando tu primer link corto.",
    createFirst: "Crea tu primer link",
    copyFailed: "No se pudo copiar el link",
    loadFailed: "No se pudieron cargar los links",
    shareTitle: "Link corto",
  },
  sort: {
    trigger: (label: string, order: string) =>
      `Ordenar links: ${label}, ${order}`,
    sortBy: "Ordenar por",
    order: "Orden",
    reset: (label: string) => `Volver a ${label.toLowerCase()}`,
    keys: {
      lastClicked: {
        label: "Actividad reciente",
        orders: { desc: "Más recientes primero", asc: "Menos recientes primero" },
      },
      createdAt: {
        label: "Fecha de creación",
        orders: { desc: "Más nuevos primero", asc: "Más antiguos primero" },
      },
      clicks: {
        label: "Clics",
        orders: { desc: "Más clics", asc: "Menos clics" },
      },
      expiresAt: {
        label: "Vencimiento",
        orders: { asc: "Vencen antes", desc: "Vencen después" },
      },
      shortCode: {
        label: "Código corto",
        orders: { asc: "A → Z", desc: "Z → A" },
      },
    },
  },
  linkCard: {
    noPassword: "Sin contraseña",
    clicks: (count: string, n: number) => `${count} ${n === 1 ? "clic" : "clics"}`,
    noExpiry: "No vence",
  },
  linkForm: {
    newLink: "Nuevo link",
    createTitle: "Crea un nuevo link corto",
    createDescription: "Crea un nuevo link corto llenando el formulario.",
    editTitle: "Editar link",
    editDescription:
      "Cambia el destino, el código corto, la contraseña o el vencimiento de este link.",
    longUrl: "URL larga",
    shortCode: "Código corto",
    randomize: "Aleatorio",
    onlyAlphanumeric: "Solo se permiten letras y números.",
    reserved: "Este código corto está reservado. Elige otro.",
    setPassword: "Poner contraseña",
    passwordPlaceholder: "Protege este link",
    setExpiry: "Poner fecha de vencimiento",
    selectDate: "Elige una fecha",
    time: "Hora",
    create: "Crear",
    creating: "Creando",
    edit: "Guardar",
    editing: "Guardando",
    unlock: "Desbloquear",
    unlockTitle: "Cuidado",
    unlockBody:
      "Esto puede romper el link si ya lo compartiste. Asegúrate de compartir el link nuevo con tu audiencia.",
    unlockConfirm: "Entiendo, desbloquear",
    created: "¡Link creado!",
    edited: "¡Link actualizado!",
  },
  analytics: {
    tabs: { links: "Links", analytics: "Estadísticas", label: "Secciones del panel" },
    ranges: { "7d": "7 días", "30d": "30 días", "90d": "90 días", all: "Todo" },
    rangeLabel: "Periodo",
    allLinks: "Todos los links",
    filterLabel: "Filtrar por link",
    clearFilter: "Ver todos los links",
    kpi: {
      clicks: "Clics",
      vsPrevious: (change: string) => `${change} frente al periodo anterior`,
      noPrevious: "Sin clics en el periodo anterior",
      activeLinks: "Links con clics",
      fromApps: "Desde navegadores internos",
      fromAppsHint: "Clics que Nuto sacó del navegador de una app",
      qrScans: "Escaneos QR",
      linksCreated: "Links creados",
    },
    overTime: "Clics en el tiempo",
    hours: "Horas con más clics",
    hoursHint: "En tu zona horaria",
    topLinks: "Links principales",
    countries: "Países",
    apps: "De dónde vienen los clics",
    devices: "Dispositivos",
    browser: "Navegador normal",
    otherApp: "Otra app",
    unknown: "Desconocido",
    deviceNames: { ios: "iPhone / iPad", android: "Android", desktop: "Escritorio", other: "Otro" },
    clicksCount: (count: string, n: number) => `${count} ${n === 1 ? "clic" : "clics"}`,
    empty: "Todavía no hay clics en este periodo.",
    emptyHint: "Comparte un link o su código QR y los clics aparecerán aquí.",
    tableCaption: (title: string) => `${title}, en tabla`,
    live: {
      toggle: "En vivo",
      on: "Vista en vivo activada",
      off: "Vista en vivo desactivada",
      title: "Última hora",
      lastHour: (count: string) => `${count} en la última hora`,
      recent: "Últimos clics",
      none: "Sin clics en la última hora.",
      updated: "Se actualiza cada 15 segundos mientras esta pestaña esté abierta.",
      qr: "Escaneo QR",
    },
  },
  escapePage: {
    title: "Abriendo en tu navegador · Nuto",
    heading: (app: string | null) =>
      app ? `Abriendo fuera de ${app}…` : "Abriendo en tu navegador…",
    body: "Si no pasa nada, toca el botón, o toca ⋯ y elige “Abrir en navegador externo”.",
    openBrowser: "Abrir en el navegador",
    openApp: (app: string) => `Abrir en ${app}`,
    continueHere: "Seguir aquí",
    tapHeading: (app: string | null) =>
      app ? `Abre este link fuera de ${app}` : "Abre este link en tu navegador",
    tapBody: "Toca el botón para seguir en tu navegador.",
    blockedHeading: (app: string | null) =>
      app ? `${app} mantiene los links en su navegador` : "Esta app mantiene los links en su navegador",
    blockedBody:
      "Toca ⋯ (o el ícono de compartir) y elige “Abrir en el navegador”, o copia el link y pégalo en tu navegador.",
    copy: "Copiar link",
    copied: "Copiado",
  },
  qr: {
    open: (shortCode: string) => `Código QR de /${shortCode}`,
    title: "Código QR",
    description: (shortCode: string) =>
      `Al escanearlo se abre /${shortCode} y cuenta como escaneo QR en tus estadísticas.`,
    color: "Color",
    brand: "Nuto",
    black: "Negro",
    background: "Fondo",
    white: "Blanco",
    transparent: "Transparente",
    logo: "Logo al centro",
    downloadPng: "PNG",
    downloadSvg: "SVG",
    copy: "Copiar imagen",
    copied: "Código QR copiado",
    failed: "No se pudo crear la imagen",
  },
  deleteLink: {
    title: "¿Seguro?",
    bodyStart: "Vas a eliminar",
    bodyEnd: ". Esta acción elimina el link corto de forma permanente.",
    delete: "Eliminar",
    deleting: "Eliminando",
    deleted: "Link eliminado.",
    label: (shortCode: string) => `Eliminar /${shortCode}`,
  },
  passwordWall: {
    title: "URL protegida",
    body: "Esta URL está protegida con contraseña.",
    label: "Contraseña:",
    placeholder: "Escribe la contraseña del link",
    submit: "Entrar",
    checking: "Verificando...",
  },
  errorPage: {
    linkNotFound: {
      title: "Este link no lleva a ninguna parte",
      body: "Revisa que esté bien escrito.",
    },
    linkExpired: {
      title: "Este link ya venció",
      body: "Quien lo creó le puso una fecha, y ya pasó.",
    },
    pageNotFound: {
      title: "Aquí no hay nada",
      body: "Esta página no existe, o ya no está aquí.",
    },
    unexpected: {
      title: "Algo se rompió",
      body: "No fuiste tú. Vuelve a intentarlo en un momento.",
    },
    linkAvailable: "Revisa que esté bien escrito. O quédatelo: está libre.",
    createLink: "Crear este link",
    goHome: "Ir al inicio",
    technical: "Detalles técnicos",
  },
  errors: {
    missingFields: "Faltan campos obligatorios",
    shortCodeTooLong: `El código corto puede tener como máximo ${MAX_SHORT_CODE_LENGTH} caracteres.`,
    shortCodeInvalid: "El código corto tiene caracteres no válidos.",
    shortCodeReserved: "Este código corto está reservado. Elige otro.",
    urlTooLong: `La URL puede tener como máximo ${MAX_LONG_URL_LENGTH} caracteres.`,
    urlInvalid: "La URL larga no es válida.",
    urlProtocol: "Solo se permiten URLs http y https.",
    expiryInvalid: "El formato de la fecha de vencimiento no es válido.",
    expiryTooSoon:
      "La fecha de vencimiento debe ser al menos un minuto en el futuro.",
    passwordTooLong: `La contraseña puede tener como máximo ${MAX_PASSWORD_LENGTH} caracteres.`,
    crossOrigin: "Solicitud de otro origen rechazada",
    selfReference: "El código corto no puede ser igual a la URL larga.",
    redirectLoop:
      "Este destino crearía un bucle de redirecciones entre links cortos.",
    shortCodeTaken: "Ese código corto ya está en uso. Elige otro.",
    linkLimit: (limit: number | null) =>
      limit === null
        ? "Llegaste al límite de links."
        : `Llegaste a tu límite de ${limit} links.`,
    createFailed: "No se pudo crear el link",
    updateFailed: "No se pudo actualizar el link",
    deleteFailed: "No se pudo eliminar el link",
    notFoundOrForbidden: "El link no existe o no tienes permiso",
    missingShortCode: "Falta el parámetro shortCode",
    tooManyAttempts: "Demasiados intentos. Vuelve a intentarlo en un minuto.",
    invalidPassword: "Contraseña incorrecta",
  },
};

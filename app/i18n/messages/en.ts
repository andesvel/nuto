import {
  MAX_LONG_URL_LENGTH,
  MAX_PASSWORD_LENGTH,
  MAX_SHORT_CODE_LENGTH,
} from "@/utils/validate-link-input";

// Source of truth for every UI string. Other locales must match this shape
// (enforced by the Messages type). Strings that take values are functions.
export const en = {
  meta: {
    homeTitle: "Nuto · Short links that open in native apps",
    homeDescription:
      "Free URL shortener whose links leave in-app browsers like Instagram's and open YouTube, Spotify or your real browser. Passwords, expiry dates, QR codes and click stats included.",
    privacyTitle: "Privacy policy · Nuto",
    privacyDescription:
      "What data Nuto processes and why: your account, your links and the clicks they get, with no stored IP addresses and with link passwords encrypted.",
    disclaimerTitle: "Disclaimer · Nuto",
    disclaimerDescription:
      "Nuto is a free, non-commercial URL shortener. Read how it handles user-created links, what content is prohibited and how to report an abusive short link.",
    dashboardTitle: "Dashboard · Nuto",
    analyticsTitle: "Analytics · Nuto",
    signInTitle: "Sign in · Nuto",
    signUpTitle: "Sign up · Nuto",
    gateTitle: (slug: string) => `Opening ${slug} · Nuto`,
    ogImageAlt: "Nuto: short links that open in native apps",
    appDescription:
      "URL shortener whose links escape in-app browsers and open YouTube, Spotify and other links in their native apps.",
    features: [
      "Escape the in-app browsers of Instagram, Facebook, Threads and others",
      "Open YouTube, Spotify, Netflix, Amazon and 20+ other apps' links in their native apps on Android",
      "Custom short codes",
      "Password-protected links",
      "Expiring links",
      "QR codes",
      "Click analytics without storing IP addresses",
    ],
  },
  common: {
    cancel: "Cancel",
    clear: "Clear",
    loading: "Loading",
    togglePassword: "Toggle password visibility",
    showPassword: "Show password",
    hidePassword: "Hide password",
  },
  header: {
    goToDashboard: "Go to dashboard",
    github: "Nuto on GitHub",
    signIn: "Sign In",
    searchPlaceholder: "Search your links",
    links: "links",
  },
  theme: {
    change: "Change theme",
    title: "Theme",
    light: "Light",
    dark: "Dark",
    system: "System",
  },
  language: {
    label: "Language",
    suggestion: "This page is also available in English.",
    switchTo: "View in English",
    dismiss: "Dismiss",
  },
  inApp: {
    title: (app: string | null) =>
      app
        ? `You're in ${app}'s built-in browser.`
        : "You're in an app's built-in browser.",
    body: "Open Nuto in your browser to sign in and use it fully.",
    open: "Open in browser",
    dismiss: "Dismiss",
  },
  footer: {
    madeBy: "Made by Andres using",
    disclaimer: "Disclaimer",
    privacy: "Privacy policy",
    reportBug: "Report a bug",
  },
  landing: {
    hero: {
      lockup: "diminuto, shortened to nuto",
      title: "Short links that open in the app",
      body: "Nuto is short for diminuto, Spanish for tiny: we even shortened the name. When someone taps your link inside Instagram, it gets out to YouTube, Spotify or their own browser.",
      inputLabel: "Your long link",
      placeholder: "Paste your longest link",
      shorten: "Shorten",
      hint: "Paste one and watch it shrink.",
      result: (before: number, after: number) =>
        `From ${before} characters to ${after}.`,
      saveSignedOut: "Create an account and keep it",
      saveSignedIn: "Save it to your dashboard",
    },
    showcase: {
      title: "What makes a Nuto link different",
      // Short codes: what the demo link and the buttons of each scene say
      words: ["video", "expires", "secret", "qr", "clicks"],
      trapped: {
        title: "A normal link gets stuck inside Instagram",
        body: "It opens in a cramped browser, signed out and far from the app.",
        action: "Get it out",
        browser: "In-app browser",
        stuck: "This video doesn't fit",
        signIn: "Sign in to watch",
      },
      simulator: {
        inApp: "If they tap your link in",
        onPhone: "on",
        goesTo: "and it goes to",
        appLabel: "App",
        phoneLabel: "Phone",
        destinationLabel: "Destination",
        yourSite: "your site",
        exampleCode: "video",
        verdicts: {
          none: "It gets out on its own",
          maybe: "It gets out on its own",
          tap: "One tap gets it out",
          menu: "They take it out by hand",
        },
        // Where the visitor ends up, inside a sentence and as a label
        targets: {
          app: (name: string) => `the ${name} app`,
          safari: "Safari",
          browser: "the phone's browser",
        },
        stops: { safari: "Safari", browser: "Their browser" },
        details: {
          none: (_app: string, target: string) =>
            `Nuto opens ${target} with nothing in between.`,
          maybe: (app: string, target: string) =>
            `Nuto opens ${target} as soon as it loads. If ${app} stops it, there's a button.`,
          tap: (app: string, target: string) =>
            `${app} only lets go when the person taps. Nuto gives them a button to ${target}.`,
          menu: (app: string) =>
            `${app} blocks the way out. Nuto explains how to leave from the menu and lets them copy the link.`,
        },
        noApp: "Without the app, the web opens.",
        offersApp: (name: string) => `It also has a button straight to ${name}.`,
      },
      expiry: {
        title: "This link expires in seconds",
        expired: "It's gone",
        body: "You pick the date and time. After that, it leads nowhere.",
      },
      password: {
        locked: {
          title: "This link asks for a password",
          body: "Only those who know it get in. Try “nuto”.",
        },
        wrong: {
          title: "That's not it",
          body: "Not just anyone gets in here. Try “nuto”.",
        },
        open: {
          title: "Correct password",
          body: "By now your visitor would be looking at the real link.",
        },
        label: "Password",
        enter: "Enter",
        lockAgain: "Lock it again",
      },
      qr: {
        title: "Every link comes with a QR code",
        body: "Scan this one, it works. And Nuto knows when someone came through it.",
        label: "QR code that opens nuto.dev",
      },
      clicks: {
        title: "See what time people visit",
        body: "Clicks by hour, country, app and phone. We never store the IP. Sample data.",
      },
    },
    closing: {
      title: "Yours starts here",
      placeholder: "yourlink",
      action: "Create my link",
      hint: "Free. All you need is an account.",
      tooShort: "Make it at least 4 characters.",
      reserved: "That word is reserved, try another one.",
    },
  },
  faq: {
    title: "Questions",
    items: [
      {
        question: "What is an in-app browser?",
        answer:
          "It's the built-in web view that apps like Instagram, TikTok and Facebook use when you tap a link. You aren't signed in to anything there, and links to YouTube or Spotify play in a cramped page instead of the app.",
      },
      {
        question: "How does Nuto open links in the native app?",
        answer:
          "Nuto checks where the link was tapped. On Android, links to apps it knows (YouTube, Spotify, Apple Music, SoundCloud, Deezer, Twitch, Netflix, Instagram, X, WhatsApp, Telegram, Amazon, Google Maps and others) open in that app, or on the web if it isn't installed. On iPhone, links leave the in-app browser for your own browser, with a button that opens YouTube, Spotify or WhatsApp. Some apps, like TikTok on iPhone, don't let links out: there, Nuto explains how to do it by hand. Computers get a normal redirect.",
      },
      {
        question: "Is Nuto free?",
        answer:
          "Yes. Nuto is a free, non-commercial project. You only need a free account to create links, and each account has a link limit.",
      },
      {
        question: "Can I protect a link with a password?",
        answer:
          "Yes. Visitors have to enter the password before they're redirected. It's stored hashed with a salt, never in plain text, and repeated wrong attempts are rate limited.",
      },
      {
        question: "Can a link expire?",
        answer:
          "Yes. Set an expiry date and time when you create or edit a link. After it passes, the link stops redirecting and shows that it has expired.",
      },
      {
        question: "What does Nuto record when someone clicks a link?",
        answer:
          "The time, the visitor's country, their browser's user agent, the kind of device, and whether they came from a QR code or from inside an app. That's what your analytics show. Nuto never stores IP addresses.",
      },
    ],
  },
  dashboard: {
    noResults: (query: string) => `No results for “${query}”.`,
    emptyTitle: "No links created yet",
    emptyBody: "Get started by creating your first short link.",
    createFirst: "Create your first link",
    copyFailed: "Failed to copy link",
    loadFailed: "Failed to fetch links",
    shareTitle: "Short link",
  },
  sort: {
    trigger: (label: string, order: string) => `Sort links: ${label}, ${order}`,
    sortBy: "Sort by",
    order: "Order",
    reset: (label: string) => `Reset to ${label.toLowerCase()}`,
    keys: {
      lastClicked: {
        label: "Recent activity",
        orders: { desc: "Most recent first", asc: "Least recent first" },
      },
      createdAt: {
        label: "Date created",
        orders: { desc: "Newest first", asc: "Oldest first" },
      },
      clicks: {
        label: "Clicks",
        orders: { desc: "Most clicks", asc: "Fewest clicks" },
      },
      expiresAt: {
        label: "Expiration",
        orders: { asc: "Expiring soonest", desc: "Expiring latest" },
      },
      shortCode: {
        label: "Short code",
        orders: { asc: "A → Z", desc: "Z → A" },
      },
    },
  },
  linkCard: {
    noPassword: "No password",
    clicks: (count: string, n: number) => `${count} ${n === 1 ? "click" : "clicks"}`,
    noExpiry: "Won't expire",
  },
  linkForm: {
    newLink: "New Link",
    createTitle: "Create a new short link",
    createDescription: "Create a new short link by filling out the form below.",
    editTitle: "Edit link",
    editDescription: "Change the destination, short code, password or expiry of this link.",
    longUrl: "Long URL",
    shortCode: "Short code",
    randomize: "Randomize",
    onlyAlphanumeric: "Only letters and numbers are allowed.",
    reserved: "This short code is reserved. Please choose another one.",
    setPassword: "Set password",
    passwordPlaceholder: "Protect this link",
    setExpiry: "Set due date",
    selectDate: "Select date",
    time: "Time",
    create: "Create",
    creating: "Creating",
    edit: "Edit",
    editing: "Editing",
    unlock: "Unlock",
    unlockTitle: "Be careful",
    unlockBody:
      "This may break existing links if they have already been shared. Make sure to share the new link with your audience.",
    unlockConfirm: "I understand, unlock",
    created: "Link created successfully!",
    edited: "Link edited successfully!",
  },
  analytics: {
    tabs: { links: "Links", analytics: "Analytics", label: "Dashboard sections" },
    ranges: { "7d": "7 days", "30d": "30 days", "90d": "90 days", all: "All time" },
    rangeLabel: "Time range",
    allLinks: "All links",
    filterLabel: "Filter by link",
    clearFilter: "Show all links",
    kpi: {
      clicks: "Clicks",
      vsPrevious: (change: string) => `${change} vs previous period`,
      noPrevious: "No clicks in the previous period",
      activeLinks: "Links with clicks",
      fromApps: "From in-app browsers",
      fromAppsHint: "Clicks Nuto moved out of an app's browser",
      qrScans: "QR scans",
      linksCreated: "Links created",
    },
    overTime: "Clicks over time",
    hours: "Busiest hours",
    hoursHint: "In your time zone",
    topLinks: "Top links",
    countries: "Countries",
    apps: "Where clicks come from",
    devices: "Devices",
    browser: "Regular browser",
    otherApp: "Other app",
    unknown: "Unknown",
    deviceNames: { ios: "iPhone / iPad", android: "Android", desktop: "Desktop", other: "Other" },
    clicksCount: (count: string, n: number) => `${count} ${n === 1 ? "click" : "clicks"}`,
    empty: "No clicks in this period yet.",
    emptyHint: "Share a link or its QR code and clicks will show up here.",
    tableCaption: (title: string) => `${title}, as a table`,
    live: {
      toggle: "Live",
      on: "Live view on",
      off: "Live view off",
      title: "Last hour",
      lastHour: (count: string) => `${count} in the last hour`,
      recent: "Latest clicks",
      none: "No clicks in the last hour.",
      updated: "Updates every 15 seconds while this tab is open.",
      qr: "QR scan",
    },
  },
  escapePage: {
    title: "Opening in your browser · Nuto",
    heading: (app: string | null) =>
      app ? `Opening outside ${app}…` : "Opening in your browser…",
    body: "If nothing happens, tap the button, or tap ⋯ and choose “Open in external browser”.",
    openBrowser: "Open in browser",
    openApp: (app: string) => `Open in ${app}`,
    continueHere: "Continue here",
    tapHeading: (app: string | null) =>
      app ? `Open this link outside ${app}` : "Open this link in your browser",
    tapBody: "Tap the button to continue in your browser.",
    blockedHeading: (app: string | null) =>
      app ? `${app} keeps links in its own browser` : "This app keeps links in its own browser",
    blockedBody:
      "Tap ⋯ (or the share icon) and choose “Open in browser”, or copy the link and paste it in your browser.",
    copy: "Copy link",
    copied: "Copied",
  },
  qr: {
    open: (shortCode: string) => `QR code for /${shortCode}`,
    title: "QR code",
    description: (shortCode: string) =>
      `Scans open /${shortCode} and count as QR scans in your analytics.`,
    color: "Color",
    brand: "Nuto",
    black: "Black",
    background: "Background",
    white: "White",
    transparent: "Transparent",
    logo: "Logo in the center",
    downloadPng: "PNG",
    downloadSvg: "SVG",
    copy: "Copy image",
    copied: "QR code copied",
    failed: "Couldn't create the image",
  },
  deleteLink: {
    title: "Are you sure?",
    bodyStart: "You're about to delete",
    bodyEnd: ". This action will permanently delete this short link.",
    delete: "Delete",
    deleting: "Deleting",
    deleted: "Link successfully deleted.",
    label: (shortCode: string) => `Delete /${shortCode}`,
  },
  passwordWall: {
    title: "Protected URL",
    body: "This URL is protected by a password.",
    label: "Password:",
    placeholder: "Enter link password",
    submit: "Submit",
    checking: "Checking...",
  },
  errorPage: {
    linkNotFound: {
      title: "This link goes nowhere",
      body: "Check that it's spelled right.",
    },
    linkExpired: {
      title: "This link has expired",
      body: "Whoever made it gave it an end date, and it has passed.",
    },
    pageNotFound: {
      title: "There's nothing here",
      body: "This page doesn't exist, or it isn't here anymore.",
    },
    unexpected: {
      title: "Something broke",
      body: "It wasn't you. Try again in a moment.",
    },
    linkAvailable: "Check that it's spelled right. Or take it: it's available.",
    createLink: "Create this link",
    goHome: "Go home",
    technical: "Technical details",
  },
  errors: {
    missingFields: "Missing required fields",
    shortCodeTooLong: `Short code must be at most ${MAX_SHORT_CODE_LENGTH} characters.`,
    shortCodeInvalid: "Short code has invalid characters.",
    shortCodeReserved: "This short code is reserved. Please choose another one.",
    urlTooLong: `URL must be at most ${MAX_LONG_URL_LENGTH} characters.`,
    urlInvalid: "Invalid long URL provided.",
    urlProtocol: "Only http and https URLs are allowed.",
    expiryInvalid: "Invalid expiration date format provided.",
    expiryTooSoon: "Expiration date must be at least one minute in the future.",
    passwordTooLong: `Password must be at most ${MAX_PASSWORD_LENGTH} characters.`,
    crossOrigin: "Cross-origin request rejected",
    selfReference: "Short code cannot be the same as the long URL.",
    redirectLoop: "This target would create a redirect loop between short links.",
    shortCodeTaken: "Short code is already in use, please choose another one.",
    linkLimit: (limit: number | null) =>
      limit === null
        ? "You've reached your link limit."
        : `You've reached your limit of ${limit} links.`,
    createFailed: "Failed to create link",
    updateFailed: "Failed to update link",
    deleteFailed: "Failed to delete link",
    notFoundOrForbidden: "Link not found or you don't have permission",
    missingShortCode: "Missing shortCode parameter",
    tooManyAttempts: "Too many attempts. Try again in a minute.",
    invalidPassword: "Invalid password",
  },
};

type Widen<T> = T extends string
  ? string
  : T extends (...args: infer A) => infer R
    ? (...args: A) => R
    : T extends readonly (infer U)[]
      ? Widen<U>[]
      : { [K in keyof T]: Widen<T[K]> };

export type Messages = Widen<typeof en>;
export type ErrorCode = {
  [K in keyof Messages["errors"]]: Messages["errors"][K] extends string
    ? K
    : never;
}[keyof Messages["errors"]];

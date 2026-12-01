/**
 * Feature catalogue for CryptX.
 *
 * `status: "available"`  → described as shipped in the product brief.
 * `status: "planned"`    → clearly marked as not-yet-available (never faked).
 *
 * `icon` is a Lucide icon name resolved in the UI layer.
 * `screen` maps to an illustrative app mockup component key.
 */

export const FEATURES = [
  {
    id: "vault",
    title: "Password Vault",
    description:
      "Store logins, cards, and identity details in one encrypted, on-device vault. Everything is organized and reachable in a tap.",
    benefit: "One private place for every secret — no spreadsheets, no sticky notes.",
    icon: "Lock",
    screen: "vault",
    status: "available",
  },
  {
    id: "notes",
    title: "Secure Notes",
    description:
      "Keep Wi-Fi passwords, license keys, and private thoughts in encrypted notes that live only on your device.",
    benefit: "Sensitive text stays encrypted and never leaves your phone.",
    icon: "FileText",
    screen: "notes",
    status: "available",
  },
  {
    id: "generator",
    title: "Password Generator",
    description:
      "Create strong, unique passwords and passphrases with configurable length and character rules.",
    benefit: "Stop reusing passwords — generate a fresh one everywhere.",
    icon: "Wand2",
    screen: "generator",
    status: "available",
  },
  {
    id: "health",
    title: "Password Health",
    description:
      "Spot weak, reused, and old passwords at a glance, then strengthen them where it matters most.",
    benefit: "Know which accounts need attention first.",
    icon: "HeartPulse",
    screen: "health",
    status: "available",
  },
  {
    id: "biometric",
    title: "Biometric Unlock",
    description:
      "Unlock with your device fingerprint or face recognition. CryptX uses the platform biometric prompt to open your vault quickly and privately.",
    benefit: "Fast unlock without typing your master password every time.",
    icon: "Fingerprint",
    screen: "unlock",
    status: "available",
  },
  {
    id: "categories",
    title: "Categories",
    description:
      "Group credentials by purpose — Personal, Work, Finance, or your own custom categories.",
    benefit: "Find the right login instantly, even with hundreds stored.",
    icon: "FolderTree",
    screen: "vault",
    status: "available",
  },
  {
    id: "search",
    title: "Search",
    description:
      "Search across titles, usernames, and notes to jump straight to what you need.",
    benefit: "No scrolling — your vault answers in a keystroke.",
    icon: "Search",
    screen: "dashboard",
    status: "available",
  },
  {
    id: "backup",
    title: "Encrypted Backup",
    description:
      "Create an encrypted backup of your vault that you control. Restore it on a new device without a cloud account.",
    benefit: "Recover your data on your terms, with your keys.",
    icon: "Database",
    screen: "settings",
    status: "available",
  },
  {
    id: "master",
    title: "Master Password Protection",
    description:
      "A single master password derives the key that encrypts your vault. It never leaves your device.",
    benefit: "Only you can unlock what only you can derive.",
    icon: "KeyRound",
    screen: "unlock",
    status: "available",
  },
  {
    id: "autolock",
    title: "Automatic App Lock",
    description:
      "CryptX locks automatically after inactivity and whenever the app is backgrounded.",
    benefit: "Your vault is closed the moment you look away.",
    icon: "ShieldCheck",
    screen: "unlock",
    status: "available",
  },
];

/** Clearly future features — never presented as available. */
export const PLANNED_FEATURES = [
  {
    id: "sync",
    title: "Optional Encrypted Sync",
    description:
      "An opt-in, end-to-end-encrypted sync between your own devices — off by default, never required.",
    benefit: "Convenience without surrendering local-first control.",
    icon: "RefreshCw",
    status: "planned",
  },
  {
    id: "browser",
    title: "Browser Extension",
    description:
      "Autofill credentials from your vault in a companion desktop browser extension.",
    benefit: "Use CryptX wherever you sign in.",
    icon: "Globe",
    status: "planned",
  },
  {
    id: "watch",
    title: "Companion Watch App",
    description:
      "View selected codes and notes on a paired watch, with the same local-first model.",
    benefit: "Your essentials, one glance away.",
    icon: "Watch",
    status: "planned",
  },
];

export const ALL_FEATURES = [...FEATURES, ...PLANNED_FEATURES];

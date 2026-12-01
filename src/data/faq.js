/**
 * FAQ content. Answers reflect the product's stated, local-first behavior.
 * No claims are made about features that are not part of the brief.
 */

export const FAQ_ITEMS = [
  {
    q: "What is CryptX?",
    a: "CryptX is a privacy-first, local-first password manager for mobile. It stores your credentials in an encrypted vault that lives on your device, and it is designed to work without an online account or cloud service.",
  },
  {
    q: "Does CryptX require an account?",
    a: "No. CryptX does not require registration, email, phone, or social login. You create a master password and your vault is created locally on your device.",
  },
  {
    q: "Where are my passwords stored?",
    a: "Your passwords are stored in an encrypted database on your device. CryptX is local-first: the vault is created and kept under your control, not in a remote account.",
  },
  {
    q: "Does CryptX upload my passwords?",
    a: "CryptX does not require cloud sync, so your vault is not uploaded as part of normal use. Any optional backup you create stays under your control and is encrypted before it leaves your device.",
  },
  {
    q: "Can I use CryptX without the internet?",
    a: "Yes. Once installed, CryptX is designed to work offline. Your vault, generator, health checks, and unlock all function without a network connection.",
  },
  {
    q: "How does master password protection work?",
    a: "Your master password is used to derive the encryption key for your vault using a key-derivation function. The key is kept in memory only while the app is unlocked and is never transmitted anywhere.",
  },
  {
    q: "What happens if I forget my master password?",
    a: "Because the key is derived from your master password and never leaves your device, CryptX cannot reset it for you. Setting up a recovery option (such as an encrypted backup with a separate recovery key) is the way to regain access if you forget it. See the Installation Guide for details.",
  },
  {
    q: "Does CryptX support fingerprint unlock?",
    a: "Where the platform supports it, CryptX can use the device biometric prompt (fingerprint or face) to unlock the vault. Biometrics are handled by the operating system and are not used to encrypt the vault directly; your master password remains the basis for encryption.",
  },
  {
    q: "How do I update CryptX?",
    a: "On Android, download the latest official APK from this website and install it over the existing app. Your vault data is preserved. See the Installation Guide for step-by-step instructions.",
  },
  {
    q: "How do I verify the APK?",
    a: "The download page shows the official SHA-256 checksum and the signing certificate fingerprint for each release. Compare the checksum of the file you downloaded and confirm the signing certificate matches before installing. A guide for Windows and Android is on the Installation page.",
  },
  {
    q: "Is CryptX available for iPhone?",
    a: "iOS availability is shown accurately on the Download page. If no official App Store or approved EU web-distribution method is available, the site states that iOS is coming soon rather than offering an installable file that cannot be installed by the public.",
  },
  {
    q: "Where can I report a security issue?",
    a: "Use the Contact page to report vulnerabilities responsibly. Please do not send master passwords, recovery keys, or vault exports. We describe our disclosure process there.",
  },
];

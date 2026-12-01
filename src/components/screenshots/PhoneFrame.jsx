import {
  Lock,
  Search,
  Plus,
  CreditCard,
  Globe,
  Wifi,
  Mail,
  KeyRound,
  Fingerprint,
  Eye,
  Copy,
  Check,
  ShieldCheck,
  RefreshCw,
  HeartPulse,
  FileText,
  Settings as SettingsIcon,
  ChevronRight,
  Star,
} from "lucide-react";

/* ---------- shared atoms ---------- */

function StatusBar({ dark = false }) {
  return (
    <div
      className={`flex items-center justify-between px-5 pt-3 text-[11px] font-semibold ${
        dark ? "text-white/90" : "text-ink"
      }`}
    >
      <span>9:41</span>
      <div className="flex items-center gap-1">
        <Wifi size={12} />
        <span className="flex gap-[2px]">
          <span className="h-2 w-[3px] rounded-sm bg-current opacity-40" />
          <span className="h-2.5 w-[3px] rounded-sm bg-current opacity-60" />
          <span className="h-3 w-[3px] rounded-sm bg-current" />
        </span>
      </div>
    </div>
  );
}

function AppTopBar({ title, subtitle, icon: Icon, gradient = true }) {
  return (
    <div
      className={`flex items-center gap-3 px-5 pb-4 pt-5 ${
        gradient ? "bg-brand-600 text-white" : "bg-white"
      }`}
    >
      {Icon ? (
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
            gradient ? "bg-white/15" : "bg-brand-50 text-brand-700"
          }`}
        >
          <Icon size={18} />
        </span>
      ) : null}
      <div className="min-w-0">
        <p className={`text-[11px] font-medium ${gradient ? "text-white/70" : "text-slatey"}`}>
          {subtitle}
        </p>
        <h3 className="truncate text-[17px] font-bold leading-tight">{title}</h3>
      </div>
    </div>
  );
}

function ItemRow({ icon: Icon, title, subtitle, tone = "brand", right }) {
  const tones = {
    brand: "bg-brand-50 text-brand-700",
    slate: "bg-slate-100 text-slatey",
    green: "bg-success-50 text-success-700",
    amber: "bg-warn-50 text-warn-700",
  };
  return (
    <div className="flex items-center gap-3 px-4 py-2.5">
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${tones[tone]}`}>
        <Icon size={16} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-semibold text-ink">{title}</p>
        {subtitle ? <p className="truncate text-[11px] text-slatey">{subtitle}</p> : null}
      </div>
      {right ?? <ChevronRight size={15} className="text-slate-300" />}
    </div>
  );
}

function BottomNav() {
  const items = [
    { icon: Lock, active: true },
    { icon: Search, active: false },
    { icon: Plus, active: false, center: true },
    { icon: HeartPulse, active: false },
    { icon: SettingsIcon, active: false },
  ];
  return (
    <div className="flex items-center justify-around border-t border-hair bg-white px-3 py-2.5">
      {items.map((it, i) =>
        it.center ? (
          <span
            key={i}
            className="-mt-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-glow"
          >
            <Plus size={22} />
          </span>
        ) : (
          <span
            key={i}
            className={`flex h-7 w-7 items-center justify-center rounded-lg ${
              it.active ? "text-brand-700" : "text-slate-400"
            }`}
          >
            <it.icon size={19} />
          </span>
        )
      )}
    </div>
  );
}

/* ---------- screens ---------- */

function WelcomeScreen() {
  return (
    <div className="flex h-full flex-col bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 text-white">
      <StatusBar dark />
      <div className="flex flex-1 flex-col items-center justify-center px-7 text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15 backdrop-blur">
          <ShieldCheck size={38} />
        </div>
        <h2 className="text-2xl font-extrabold">CryptX</h2>
        <p className="mt-2 text-sm leading-relaxed text-white/80">
          Your secrets. Your control.
          <br />
          A private vault that lives on your device.
        </p>
      </div>
      <div className="space-y-3 px-7 pb-9">
        <div className="rounded-2xl bg-white py-3.5 text-center text-sm font-bold text-brand-700">
          Create your vault
        </div>
        <div className="rounded-2xl border border-white/30 py-3 text-center text-sm font-semibold text-white">
          Restore from backup
        </div>
      </div>
    </div>
  );
}

function UnlockScreen() {
  return (
    <div className="flex h-full flex-col bg-white">
      <StatusBar />
      <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
          <Lock size={30} />
        </div>
        <h2 className="text-lg font-bold text-ink">Welcome back</h2>
        <p className="mt-1 text-xs text-slatey">Enter your master password</p>
        <div className="mt-5 w-full rounded-xl border border-hair px-3 py-3 text-center text-sm tracking-[0.3em] text-ink">
          ••••••••••
        </div>
        <button className="mt-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-white shadow-glow">
          <Fingerprint size={26} />
        </button>
        <p className="mt-2 text-[11px] text-slatey">Or use biometrics</p>
      </div>
      <div className="px-8 pb-9">
        <div className="rounded-2xl bg-brand-600 py-3 text-center text-sm font-bold text-white">
          Unlock
        </div>
      </div>
    </div>
  );
}

function DashboardScreen() {
  return (
    <div className="flex h-full flex-col bg-[#f5f7fa]">
      <StatusBar />
      <div className="bg-white px-5 pb-4 pt-4">
        <p className="font-mono text-[10px] text-slatey">Encrypted · On device</p>
        <h3 className="mt-0.5 text-lg font-semibold text-ink">Your vault</h3>
        <div className="mt-3 flex items-center gap-2 rounded-lg bg-[#eceff4] px-3 py-2 text-[12px] text-slatey">
          <Search size={14} strokeWidth={1.5} /> Search vault
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 px-4 py-3">
        {[
          { n: "42", l: "Logins" },
          { n: "9", l: "Notes" },
          { n: "78", l: "Health" },
        ].map((s) => (
          <div key={s.l} className="rounded-lg bg-white p-2.5 text-center shadow-soft">
            <p className="text-lg font-medium tabular-nums text-ink">{s.n}</p>
            <p className="text-[10px] text-slatey">{s.l}</p>
          </div>
        ))}
      </div>
      <div className="mt-1 flex-1 space-y-1 overflow-hidden px-3">
        <ItemRow icon={Globe} title="github.com" subtitle="alex@cryptx.io" />
        <ItemRow icon={CreditCard} title="Chase Visa" subtitle="•••• 4029" tone="slate" />
        <ItemRow icon={Mail} title="Proton Mail" subtitle="alex@proton.me" tone="green" />
        <ItemRow icon={Wifi} title="Home Wi-Fi" subtitle="WPA2 · password" tone="amber" />
      </div>
      <BottomNav />
    </div>
  );
}

function VaultScreen() {
  const cats = ["All", "Personal", "Work", "Finance", "Social"];
  return (
    <div className="flex h-full flex-col bg-[#f7f8fc]">
      <StatusBar />
      <AppTopBar title="Vault" subtitle="42 items" icon={Lock} />
      <div className="flex gap-2 overflow-hidden px-4 py-3">
        {cats.map((c, i) => (
          <span
            key={c}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
              i === 0 ? "bg-brand-600 text-white" : "bg-white text-slatey"
            }`}
          >
            {c}
          </span>
        ))}
      </div>
      <div className="flex-1 space-y-1.5 overflow-hidden px-3">
        {[
          { icon: Globe, t: "netflix.com", s: "alex@cryptx.io" },
          { icon: CreditCard, t: "Amex Platinum", s: "•••• 1009", tone: "slate" },
          { icon: Globe, t: "figma.com", s: "alex.design" },
          { icon: Mail, t: "Fastmail", s: "alex@fastmail", tone: "green" },
          { icon: Wifi, t: "Office Wi-Fi", s: "WPA3", tone: "amber" },
        ].map((r) => (
          <div key={r.t} className="rounded-xl bg-white px-3 py-2.5 shadow-sm">
            <ItemRow icon={r.icon} title={r.t} subtitle={r.s} tone={r.tone || "brand"} right={null} />
          </div>
        ))}
      </div>
      <BottomNav />
    </div>
  );
}

function CredentialScreen() {
  return (
    <div className="flex h-full flex-col bg-[#f7f8fc]">
      <StatusBar />
      <AppTopBar title="github.com" subtitle="Login" icon={Globe} />
      <div className="flex-1 space-y-3 px-4 py-4">
        <div className="rounded-xl bg-white p-3 shadow-sm">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-slatey">Username</p>
          <div className="mt-1 flex items-center justify-between">
            <p className="text-[13px] font-medium text-ink">alex@cryptx.io</p>
            <Copy size={14} className="text-brand-600" />
          </div>
        </div>
        <div className="rounded-xl bg-white p-3 shadow-sm">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-slatey">Password</p>
          <div className="mt-1 flex items-center justify-between">
            <p className="text-[13px] font-medium tracking-[0.2em] text-ink">Tq7!mK9$vL2@</p>
            <div className="flex gap-3">
              <Eye size={14} className="text-slatey" />
              <Copy size={14} className="text-brand-600" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-success-50 p-3 text-[12px] text-success-700">
          <Check size={15} /> Strong · unique · 12 characters
        </div>
        <div className="rounded-xl bg-white p-3 shadow-sm">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-slatey">Note</p>
          <p className="mt-1 text-[12px] text-ink">Recovery codes stored in Secure Notes.</p>
        </div>
      </div>
      <div className="px-4 pb-5">
        <div className="rounded-2xl bg-brand-600 py-3 text-center text-sm font-bold text-white">
          Copy sign-in
        </div>
      </div>
    </div>
  );
}

function GeneratorScreen() {
  return (
    <div className="flex h-full flex-col bg-[#f7f8fc]">
      <StatusBar />
      <AppTopBar title="Generator" subtitle="New credential" icon={RefreshCw} />
      <div className="flex-1 space-y-4 px-4 py-4">
        <div className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-4 text-white shadow-glow">
          <p className="break-all font-mono text-[15px] font-semibold leading-relaxed">
            Tq7!mK9$vL2@pQw3
          </p>
          <div className="mt-3 flex gap-2">
            <span className="rounded-lg bg-white/15 px-2 py-1 text-[11px]">16 chars</span>
            <span className="rounded-lg bg-white/15 px-2 py-1 text-[11px]">A-Z a-z 0-9 #@!</span>
          </div>
        </div>
        <div className="rounded-xl bg-white p-3 shadow-sm">
          <div className="flex items-center justify-between text-[12px] text-ink">
            <span>Length</span>
            <span className="font-bold text-brand-700">16</span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-brand-100">
            <div className="h-1.5 w-3/4 rounded-full bg-brand-600" />
          </div>
        </div>
        {[
          { l: "Uppercase", on: true },
          { l: "Lowercase", on: true },
          { l: "Numbers", on: true },
          { l: "Symbols", on: true },
          { l: "Exclude ambiguous", on: false },
        ].map((t) => (
          <div key={t.l} className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 shadow-sm">
            <span className="text-[13px] font-medium text-ink">{t.l}</span>
            <span
              className={`h-5 w-9 rounded-full p-0.5 ${t.on ? "bg-brand-600" : "bg-slate-200"}`}
            >
              <span className={`block h-4 w-4 rounded-full bg-white ${t.on ? "translate-x-4" : ""}`} />
            </span>
          </div>
        ))}
      </div>
      <div className="flex gap-2 px-4 pb-5">
        <button className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-hair bg-white py-3 text-sm font-semibold text-ink">
          <RefreshCw size={16} /> Regenerate
        </button>
        <button className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-brand-600 py-3 text-sm font-bold text-white">
          <Copy size={16} /> Copy
        </button>
      </div>
    </div>
  );
}

function HealthScreen() {
  return (
    <div className="flex h-full flex-col bg-[#f7f8fc]">
      <StatusBar />
      <AppTopBar title="Password Health" subtitle="Vault checkup" icon={HeartPulse} />
      <div className="flex flex-col items-center px-4 pt-4">
        <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-8 border-success-500 bg-white">
          <div className="text-center">
            <p className="text-2xl font-extrabold text-ink">78</p>
            <p className="text-[10px] text-slatey">/ 100</p>
          </div>
        </div>
        <p className="mt-2 text-[12px] text-slatey">Good — 3 items need attention</p>
      </div>
      <div className="space-y-2 px-4 py-4">
        {[
          { l: "Weak passwords", n: "2", t: "amber" },
          { l: "Reused passwords", n: "1", t: "amber" },
          { l: "Old (12+ months)", n: "0", t: "green" },
        ].map((s) => (
          <div key={s.l} className="flex items-center justify-between rounded-xl bg-white px-3 py-3 shadow-sm">
            <span className="text-[13px] font-medium text-ink">{s.l}</span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[12px] font-bold ${
                s.t === "green" ? "bg-success-50 text-success-700" : "bg-warn-50 text-warn-700"
              }`}
            >
              {s.n}
            </span>
          </div>
        ))}
      </div>
      <div className="px-4 pb-5">
        <div className="rounded-2xl bg-brand-600 py-3 text-center text-sm font-bold text-white">
          Fix 3 issues
        </div>
      </div>
    </div>
  );
}

function NotesScreen() {
  return (
    <div className="flex h-full flex-col bg-[#f7f8fc]">
      <StatusBar />
      <AppTopBar title="Secure Notes" subtitle="9 notes" icon={FileText} />
      <div className="flex-1 space-y-2 overflow-hidden px-3 py-3">
        {[
          { t: "Wi-Fi recovery phrase", s: "Updated 2d ago" },
          { t: "Server license keys", s: "Updated 1w ago" },
          { t: "Travel documents", s: "Updated 3w ago" },
          { t: "Seed phrase backup", s: "Updated 1mo ago" },
        ].map((n) => (
          <div key={n.t} className="rounded-xl bg-white p-3 shadow-sm">
            <div className="flex items-center gap-2">
              <FileText size={15} className="text-brand-600" />
              <p className="text-[13px] font-semibold text-ink">{n.t}</p>
            </div>
            <p className="mt-1 pl-6 text-[11px] text-slatey">{n.s}</p>
            <p className="mt-1 pl-6 text-[11px] text-slate-400 line-clamp-2">
              Encrypted with your master password. Only visible after unlock…
            </p>
          </div>
        ))}
      </div>
      <BottomNav />
    </div>
  );
}

function SettingsScreen() {
  return (
    <div className="flex h-full flex-col bg-[#f7f8fc]">
      <StatusBar />
      <AppTopBar title="Settings" subtitle="CryptX v1.0.0" icon={SettingsIcon} />
      <div className="flex-1 space-y-3 px-4 py-4">
        <div className="rounded-xl bg-white p-3 shadow-sm">
          <ItemRow icon={KeyRound} title="Master password" subtitle="Change" />
          <div className="my-1 h-px bg-hair" />
          <ItemRow icon={Fingerprint} title="Biometric unlock" subtitle="Enabled" />
          <div className="my-1 h-px bg-hair" />
          <ItemRow icon={Lock} title="Auto-lock" subtitle="After 1 minute" />
        </div>
        <div className="rounded-xl bg-white p-3 shadow-sm">
          <ItemRow icon={ShieldCheck} title="Encrypted backup" subtitle="Create & restore" />
          <div className="my-1 h-px bg-hair" />
          <ItemRow icon={SettingsIcon} title="Local storage" subtitle="On this device" />
        </div>
        <div className="rounded-xl bg-white p-3 shadow-sm">
          <ItemRow icon={Star} title="Rate CryptX" subtitle="Share feedback" />
        </div>
      </div>
    </div>
  );
}

const SCREENS = {
  welcome: WelcomeScreen,
  unlock: UnlockScreen,
  dashboard: DashboardScreen,
  vault: VaultScreen,
  credential: CredentialScreen,
  generator: GeneratorScreen,
  health: HealthScreen,
  notes: NotesScreen,
  settings: SettingsScreen,
};

export function PhoneFrame({ children, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative mx-auto w-[284px] rounded-[36px] border-8 border-[#11141c] bg-[#11141c] p-0 shadow-card dark:border-[#1a1e28]">
        <div
          className="absolute left-1/2 top-3 z-20 h-4 w-20 -translate-x-1/2 rounded-full bg-[#11141c]"
          aria-hidden
        />
        <div className="relative h-[516px] w-full overflow-hidden rounded-[28px] bg-white">
          {children}
        </div>
      </div>
    </div>
  );
}

export function AppScreen({ name = "dashboard", className = "" }) {
  const Screen = SCREENS[name] || DashboardScreen;
  return (
    <div className={`h-full w-full ${className}`}>
      <Screen />
    </div>
  );
}

export function AppScreenByName({ name }) {
  return <AppScreen name={name} />;
}

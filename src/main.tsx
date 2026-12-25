import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/600.css";
import "./index.css";
import { Channel, DEFAULTS, finalPrice, formatPrice, parseMargin, toSen } from "./lib/pricing";

const KEY = "kalkulator-harga:channels";
const THEME_KEY = "prisma:theme";
type Theme = "light" | "dark";
const rp = (n: number | null) => (n === null ? "—" : "Rp" + n.toLocaleString("id-ID", { maximumFractionDigits: 2 }));

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
  } catch { /* fallback ke light */ }
  return "light";
}

function load(): Channel[] {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (Array.isArray(data) && data.every((c) => typeof c?.margin === "string" && typeof c.name === "string")) return data;
  } catch { /* pakai pengaturan awal */ }
  return DEFAULTS;
}

function PrismIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3L3 19h18L12 3z" />
      <path d="M12 3v16" />
      <path d="M12 19l9-5" opacity="0.5" />
    </svg>
  );
}

function SettingsIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function LockIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function CheckIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function CopyIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function TrashIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </svg>
  );
}

function SunIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

function Copy({ value, light }: { value: number | null; light?: boolean }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(String(value));
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    setTimeout(() => setStatus("idle"), 1500);
  }

  const label = status === "copied" ? "Tersalin" : status === "error" ? "Gagal" : "Salin";
  const tone = light
    ? "bg-white text-accent-dark hover:bg-emerald-50 shadow-sm"
    : status === "copied"
      ? "border border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
      : "border border-slate-200 bg-white text-slate-700 hover:border-accent hover:text-accent dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-300";

  return (
    <button onClick={copy} disabled={value === null} className={`w-24 shrink-0 py-1.5 text-xs ${tone}`} aria-live="polite">
      {status === "copied" ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon />}
      {label}
    </button>
  );
}

function App() {
  const [product, setProduct] = useState("");
  const [text, setText] = useState("");
  const price = toSen(text);
  const [channels, setChannels] = useState(load);
  const [isEditing, setIsEditing] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch { /* abaikan error storage */ }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(channels));
      setSaveError(false);
    } catch {
      setSaveError(true);
    }
  }, [channels]);

  const update = (id: number, patch: Partial<Channel>) =>
    setChannels((list) => list.map((c) => (c.id === id ? { ...c, ...patch } : c)));

  const prices = channels.map((c) => finalPrice(price, c.margin)).filter((p): p is number => p !== null);
  const maxPrice = prices.length ? Math.max(...prices) : null;

  function typePrice(e: React.ChangeEvent<HTMLInputElement>) {
    let v = e.target.value;
    const at = e.target.selectionStart ?? v.length;
    // Titik yang baru diketik, atau tempelan seperti 1000.50, dianggap koma desimal.
    if ((e.nativeEvent as InputEvent).data === ".") v = v.slice(0, at - 1) + "," + v.slice(at);
    else if (/^\d+\.\d{1,2}$/.test(v) && (e.nativeEvent as InputEvent).inputType === "insertFromPaste") v = v.replace(".", ",");
    setText(formatPrice(v));
  }

  return (
    <div className="min-h-screen bg-slate-50 transition-colors duration-200 dark:bg-slate-950">
      <header className="border-b border-slate-200/80 bg-white transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white shadow-sm">
              <PrismIcon />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-slate-900 leading-tight dark:text-white">PRISMA</h1>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Pricing &amp; Retail Margin System</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="hidden rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300 sm:inline-flex">
              Kalkulator Harga Retail
            </span>
            <button
              type="button"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              title={theme === "dark" ? "Ganti ke Mode Light" : "Ganti ke Mode Dark"}
              className="border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-700"
            >
              {theme === "dark" ? (
                <>
                  <SunIcon className="h-4 w-4 text-amber-400" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <MoonIcon className="h-4 w-4 text-slate-600" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-8">
        <div className="grid items-start gap-6 lg:grid-cols-[23rem_1fr]">
          <aside className="rounded-2xl bg-gradient-to-br from-accent to-accent-dark p-6 text-white shadow-lg shadow-emerald-950/15 lg:sticky lg:top-6">
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="price-input" className="text-sm font-medium text-emerald-100">
                  Harga ex PPN
                </label>
                {text && (
                  <button
                    type="button"
                    onClick={() => setText("")}
                    className="rounded-md px-2 py-0.5 text-xs text-emerald-200 hover:bg-white/10 hover:text-white"
                  >
                    Reset
                  </button>
                )}
              </div>
              <div className="relative mt-1.5">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-lg font-medium text-slate-400">
                  Rp
                </span>
                <input
                  id="price-input"
                  inputMode="decimal"
                  placeholder="0"
                  value={text}
                  onChange={typePrice}
                  className="rounded-xl border-0 bg-white py-3.5 pr-3.5 pl-11 text-right text-3xl font-semibold text-slate-900 shadow-inner dark:bg-slate-900 dark:text-white"
                />
              </div>
            </div>

            <label className="mt-4 block text-sm font-medium text-emerald-100">
              Nama produk <span className="font-normal text-emerald-200/80">(opsional)</span>
              <input
                placeholder="Contoh: Botol Minum 500ml"
                className="mt-1.5 rounded-xl border-0 bg-white/95 text-sm text-slate-900 shadow-inner dark:bg-slate-900 dark:text-white"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
              />
            </label>

            <div className="mt-4 rounded-xl bg-white/10 px-3.5 py-2.5 text-sm text-emerald-50">
              {price ? (
                <span>
                  {product && <strong className="font-semibold text-white">{product} · </strong>}
                  Ex PPN {rp(price / 100)}
                </span>
              ) : (
                <span className="text-emerald-100/80">Masukkan harga ex PPN untuk menghitung.</span>
              )}
            </div>

            <div className="mt-5 border-t border-white/15 pt-5">
              <p className="text-xs font-medium uppercase tracking-wider text-emerald-200">Harga Tertinggi</p>
              <div className="mt-1.5 flex items-center justify-between gap-3">
                <strong className="text-3xl font-semibold tracking-tight">{rp(maxPrice)}</strong>
                <Copy value={maxPrice} light />
              </div>
            </div>

            <p className="mt-5 border-t border-white/15 pt-3.5 text-xs leading-relaxed text-emerald-100/85">
              Rumus: harga ex PPN ÷ (1 − margin) × 1,11, dibulatkan ke atas ke Rp500.
            </p>
          </aside>

          <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-slate-50/70 px-5 py-4 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">Daftar Channel</h2>
                <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                  {channels.length} channel
                </span>
                {!isEditing && (
                  <span className="hidden items-center gap-1 text-xs text-slate-500 dark:text-slate-400 sm:inline-flex" title="Terkunci untuk mencegah perubahan tidak sengaja">
                    <LockIcon /> Terkunci
                  </span>
                )}
              </div>

              <button
                type="button"
                aria-pressed={isEditing}
                onClick={() => setIsEditing((v) => !v)}
                className={
                  isEditing
                    ? "bg-accent text-white shadow-sm hover:bg-accent-dark"
                    : "border border-slate-300 bg-white text-slate-700 hover:border-accent hover:text-accent dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-300"
                }
              >
                {isEditing ? (
                  <>
                    <CheckIcon className="h-4 w-4" />
                    Selesai Edit
                  </>
                ) : (
                  <>
                    <SettingsIcon className="h-4 w-4" />
                    Pengaturan Channel
                  </>
                )}
              </button>
            </div>

            {isEditing && (
              <div className="flex items-center justify-between gap-2 border-b border-amber-200/80 bg-amber-50/90 px-5 py-2.5 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
                <span>Mode pengaturan aktif. Perubahan tersimpan otomatis — tekan <strong>Selesai Edit</strong> setelah selesai untuk mengunci kolom.</span>
              </div>
            )}

            {saveError && (
              <p className="border-b border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
                Perubahan tidak bisa disimpan di browser ini.
              </p>
            )}

            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {channels.map((c) => {
                const result = finalPrice(price, c.margin);
                const invalidMargin = parseMargin(c.margin) === null;

                if (!isEditing) {
                  return (
                    <li key={c.id} className="flex flex-col justify-between gap-3 px-5 py-4 transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40 sm:flex-row sm:items-center">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold text-slate-900 dark:text-slate-100">{c.name || "Tanpa nama"}</h3>
                          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300">
                            Margin {c.margin || "0"}%
                          </span>
                        </div>
                        <p className={`mt-1 text-sm ${c.customers ? "text-slate-600 dark:text-slate-400" : "italic text-slate-400 dark:text-slate-500"}`}>
                          {c.customers || "Belum ada pelanggan"}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-3 sm:justify-end">
                        <strong className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">{rp(result)}</strong>
                        <Copy value={result} />
                      </div>
                    </li>
                  );
                }

                return (
                  <li key={c.id} className="grid gap-x-4 gap-y-3 bg-slate-50/40 px-5 py-4 dark:bg-slate-800/30 sm:grid-cols-[1fr_7.5rem_10.5rem]">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <input
                          aria-label="Nama channel"
                          placeholder="Nama channel"
                          className="font-semibold"
                          value={c.name}
                          onChange={(e) => update(c.id, { name: e.target.value })}
                        />
                        <button
                          type="button"
                          title="Hapus channel"
                          className="shrink-0 border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:border-red-800 dark:hover:bg-red-950/50 dark:hover:text-red-300"
                          onClick={() => confirm("Hapus channel ini?") && setChannels((l) => l.filter((x) => x.id !== c.id))}
                        >
                          <TrashIcon />
                          <span className="sr-only sm:not-sr-only">Hapus</span>
                        </button>
                      </div>
                      <textarea
                        aria-label="Pelanggan"
                        rows={1}
                        placeholder="Daftar pelanggan (opsional)"
                        className="field-sizing-content w-full resize-none text-sm text-slate-700 dark:text-slate-200"
                        value={c.customers}
                        onChange={(e) => update(c.id, { customers: e.target.value })}
                      />
                    </div>

                    <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                      Margin (%)
                      <input
                        inputMode="decimal"
                        className={`mt-1 text-right text-base font-medium ${invalidMargin ? "border-red-400 focus:border-red-500 dark:border-red-500" : ""}`}
                        value={c.margin}
                        onChange={(e) => update(c.id, { margin: e.target.value })}
                      />
                      {invalidMargin && <span className="mt-1 block text-[11px] font-normal text-red-600 dark:text-red-400">0 s/d &lt; 100%</span>}
                    </label>

                    <div className="flex items-center justify-between gap-2 sm:flex-col sm:items-end sm:justify-center">
                      <strong className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">{rp(result)}</strong>
                      <Copy value={result} />
                    </div>
                  </li>
                );
              })}
            </ul>

            {isEditing && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/70 px-5 py-4 dark:border-slate-800 dark:bg-slate-800/50">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="bg-accent text-white hover:bg-accent-dark"
                    onClick={() =>
                      setChannels((l) => [...l, { id: Date.now(), name: `Channel ${l.length + 1}`, margin: "15", customers: "" }])
                    }
                  >
                    + Tambah channel
                  </button>
                  <button
                    type="button"
                    className="border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    onClick={() => confirm("Kembalikan semua channel ke pengaturan awal?") && setChannels(DEFAULTS)}
                  >
                    Kembalikan pengaturan awal
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="text-xs font-medium text-accent hover:underline dark:text-emerald-400"
                >
                  Kunci pengaturan
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<App />);

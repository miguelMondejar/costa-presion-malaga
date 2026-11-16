import { useEffect, useState } from "react";

const STORAGE_KEY = "costapresion-cookie-preferences";

type CookiePreferences = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

type CookieConsentProps = {
  settingsOpen: boolean;
  onSettingsOpenChange: (open: boolean) => void;
};

const DEFAULT_PREFERENCES: CookiePreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
};

function isCookiePreferences(value: unknown): value is CookiePreferences {
  if (!value || typeof value !== "object") return false;
  const preferences = value as Record<string, unknown>;
  return (
    preferences.necessary === true &&
    typeof preferences.analytics === "boolean" &&
    typeof preferences.marketing === "boolean"
  );
}

function loadPreferences(): CookiePreferences | null {
  try {
    if (typeof window === "undefined") return null;

    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    const parsed: unknown = JSON.parse(stored);
    if (isCookiePreferences(parsed)) return parsed;

    console.warn("Las preferencias de cookies guardadas no tienen un formato válido.");
  } catch (error) {
    console.error("No se pudieron leer las preferencias de cookies.", error);
  }

  return null;
}

export default function CookieConsent({
  settingsOpen,
  onSettingsOpenChange,
}: CookieConsentProps) {
  const [preferences, setPreferences] = useState<
    CookiePreferences | null | undefined
  >(undefined);
  const [draft, setDraft] = useState<CookiePreferences>(DEFAULT_PREFERENCES);
  const [storageError, setStorageError] = useState("");

  useEffect(() => {
    setPreferences(loadPreferences());
  }, []);

  useEffect(() => {
    if (settingsOpen) {
      setDraft(preferences ?? DEFAULT_PREFERENCES);
    }
  }, [settingsOpen, preferences]);

  const savePreferences = (next: CookiePreferences) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setPreferences(next);
      setStorageError("");
      onSettingsOpenChange(false);
    } catch (error) {
      console.error("No se pudieron guardar las preferencias de cookies.", error);
      setStorageError(
        "No hemos podido guardar tu elección en este navegador. Revisa su configuración e inténtalo de nuevo.",
      );
    }
  };

  const showBanner = preferences === null && !settingsOpen;

  return (
    <>
      {showBanner && (
        <aside
          aria-label="Preferencias de cookies"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white shadow-[0_-8px_30px_rgba(15,23,42,0.12)]"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <div className="max-w-3xl">
              <h2 className="text-base font-bold text-brand-navy">
                Preferencias de privacidad
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Actualmente no usamos cookies de analítica ni publicidad. Guardamos tu
                elección en este navegador y puedes cambiarla cuando quieras.{" "}
                <a
                  href="/cookies"
                  className="font-semibold text-brand-action underline underline-offset-2"
                >
                  Más información
                </a>
              </p>
              {storageError && (
                <p className="mt-2 text-sm font-medium text-red-800" role="alert">
                  {storageError}
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onSettingsOpenChange(true)}
                className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-brand-navy hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-sky"
              >
                Configurar
              </button>
              <button
                type="button"
                onClick={() => savePreferences(DEFAULT_PREFERENCES)}
                className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-brand-navy hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-sky"
              >
                Rechazar opcionales
              </button>
              <button
                type="button"
                onClick={() =>
                  savePreferences({ necessary: true, analytics: true, marketing: true })
                }
                className="min-h-11 rounded-lg bg-brand-navy px-4 py-2 text-sm font-semibold text-white hover:bg-brand-action focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
              >
                Aceptar todas
              </button>
            </div>
          </div>
        </aside>
      )}

      {settingsOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-950/50 p-0 sm:items-center sm:p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onSettingsOpenChange(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-settings-title"
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-t-2xl bg-white p-6 shadow-2xl sm:rounded-2xl sm:p-8"
          >
            <h2 id="cookie-settings-title" className="text-xl font-bold text-brand-navy">
              Configuración de privacidad
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Las opciones se guardan en este navegador. En este momento la web no
              tiene herramientas de analítica ni publicidad conectadas; las categorías
              opcionales no activan rastreadores por sí solas.
            </p>

            <div className="mt-6 divide-y divide-slate-200">
              <PreferenceRow
                title="Almacenamiento necesario"
                description="Recuerda tus preferencias y permite que funcione el sitio."
                checked
                disabled
              />
              <PreferenceRow
                title="Analítica"
                description="Permitiría medir el uso del sitio si se añade una herramienta de analítica."
                checked={draft.analytics}
                onChange={(checked) => setDraft((current) => ({ ...current, analytics: checked }))}
              />
              <PreferenceRow
                title="Publicidad"
                description="Permitiría tecnologías publicitarias si se incorporan en el futuro."
                checked={draft.marketing}
                onChange={(checked) => setDraft((current) => ({ ...current, marketing: checked }))}
              />
            </div>

            {storageError && (
              <p className="mt-4 text-sm font-medium text-red-800" role="alert">
                {storageError}
              </p>
            )}

            <div className="mt-7 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => onSettingsOpenChange(false)}
                className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-brand-navy hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-sky"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => savePreferences(DEFAULT_PREFERENCES)}
                className="min-h-11 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-brand-navy hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-sky"
              >
                Rechazar opcionales
              </button>
              <button
                type="button"
                onClick={() => savePreferences(draft)}
                className="min-h-11 rounded-lg bg-brand-navy px-4 py-2 text-sm font-semibold text-white hover:bg-brand-action focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
              >
                Guardar preferencias
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

type PreferenceRowProps = {
  title: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
};

function PreferenceRow({
  title,
  description,
  checked,
  disabled = false,
  onChange,
}: PreferenceRowProps) {
  return (
    <div className="flex items-start justify-between gap-4 py-4">
      <div>
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">{description}</p>
      </div>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.checked)}
        aria-label={title}
        className="mt-1 h-5 w-5 shrink-0 rounded border-slate-400 text-brand-navy focus:ring-brand-sky disabled:opacity-70"
      />
    </div>
  );
}

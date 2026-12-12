import React, { useEffect, useState } from 'react';
import { AuthApi } from '../../services/api.service';
import { LoginResponse } from '../../types/domain.types';
import { Sun, Moon, ShieldAlert, Clock } from 'lucide-react';
import { useBranding } from '../../context/BrandingContext';
import { JustiMonogram } from '../../components/JustiMonogram';

interface LoginViewProps {
  onLoginSuccess: (session: LoginResponse) => void;
  isDark?: boolean;
  onToggleDarkMode?: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  onLoginSuccess,
  isDark,
  onToggleDarkMode,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lockoutSeconds, setLockoutSeconds] = useState<number>(0);
  const { branding } = useBranding();

  useEffect(() => {
    if (lockoutSeconds <= 0) return;
    const interval = setInterval(() => {
      setLockoutSeconds((prev) => {
        if (prev <= 1) {
          setError(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [lockoutSeconds]);

  const isDarkMode =
    typeof isDark === 'boolean'
      ? isDark
      : typeof document !== 'undefined' &&
        document.documentElement.classList.contains('dark');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (lockoutSeconds > 0) return;

    setError(null);
    setLoading(true);
    try {
      const response = await AuthApi.login(email.trim(), password);
      onLoginSuccess(response);
    } catch (err: any) {
      const isRateLimit =
        err?.status === 429 ||
        err?.code === 'TOO_MANY_LOGIN_ATTEMPTS' ||
        err?.code === 'RATE_LIMIT_EXCEEDED';

      const regexMatch = err?.message?.match(/(\d+)\s*segundos/i);
      const parsedSeconds = regexMatch ? parseInt(regexMatch[1], 10) : 0;
      const retryAfter =
        err?.details?.retryAfterSeconds ||
        (parsedSeconds > 0 ? parsedSeconds : isRateLimit ? 60 : 0);

      if (isRateLimit || retryAfter > 0) {
        setLockoutSeconds(retryAfter);
      }

      setError(
        err instanceof Error
          ? err.message
          : 'Credenciales inválidas o servidor no disponible.',
      );
    } finally {
      setLoading(false);
    }
  };

  const isCustomCompanyLogo =
    branding.companyId &&
    branding.companyId !== 'default' &&
    branding.logoUrl &&
    branding.logoUrl !== '/justi-logo.svg' &&
    branding.logoUrl !== '/justi-logo.png';

  const loginLogoSrc = isCustomCompanyLogo ? branding.logoUrl : '/justi-login-logo.png';

  return (
    <div className="min-h-screen w-full bg-[#F7FBFF] dark:bg-slate-900 flex flex-col relative transition-colors duration-200">
      <a className="justi-skip-link" href="#login-form">
        Saltar al formulario de acceso
      </a>
      {onToggleDarkMode && (
        <button
          type="button"
          onClick={onToggleDarkMode}
          className="absolute top-3 right-3 sm:top-5 sm:right-5 z-10 min-h-11 min-w-11 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-slate-700 dark:text-slate-200 transition-colors"
          title={isDarkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          aria-label={isDarkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
        >
          {isDark ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4 text-slate-700" />
          )}
        </button>
      )}

      <main
        id="login-main"
        className="flex flex-1 items-center px-4 py-12 sm:px-8"
        tabIndex={-1}
      >
        <div className="mx-auto grid w-full max-w-5xl items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(22rem,0.9fr)] md:gap-16">
          <section
            aria-label="Identidad de la empresa"
            className="flex flex-col items-start gap-3 md:py-8"
          >
            <div className="flex items-center gap-4">
              {isCustomCompanyLogo ? (
                <img
                  src={loginLogoSrc}
                  alt={branding.companyName || 'Logo'}
                  className="h-16 w-16 shrink-0 object-contain sm:h-20 sm:w-20"
                />
              ) : (
                <JustiMonogram
                  isDark={isDark}
                  className="h-16 w-16 shrink-0 sm:h-20 sm:w-20"
                />
              )}
              <div>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  {branding.companyName || 'JUSTIMOBILE POS'}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {branding.slogan || 'Plataforma de ventas y gestión'}
                </p>
              </div>
            </div>
            <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-[#1B5E91] dark:text-sky-300 sm:text-3xl">
              Sistema de Gestión POS &amp; CRM
            </h2>
            <p className="max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Ventas, caja y gestión de clientes en un solo lugar.
            </p>
          </section>

          <section
            aria-labelledby="login-heading"
            className="w-full max-w-md justify-self-center rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:p-7"
          >
            <h1
              id="login-heading"
              className="text-xl font-semibold text-slate-900 dark:text-slate-100"
            >
              Iniciar sesión
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Ingresa tus datos para continuar.
            </p>

            <form
              id="login-form"
              onSubmit={handleSubmit}
              className="mt-6 flex flex-col gap-4"
              tabIndex={-1}
            >
              {lockoutSeconds > 0 ? (
                <div className="w-full rounded-lg border border-amber-400 bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-center gap-2 font-bold text-amber-800 dark:text-amber-300"
                  >
                    <ShieldAlert className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    <span>Bloqueo temporal de seguridad</span>
                  </div>
                  <p className="mt-1 leading-relaxed">
                    Se detectaron varios intentos fallidos. El acceso está restringido temporalmente.
                  </p>
                  <div className="mt-2 flex items-center justify-between border-t border-amber-200 pt-2 font-semibold text-amber-700 dark:border-amber-800/60 dark:text-amber-300">
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" /> Reintenta en:
                    </span>
                    <span
                      aria-live="off"
                      className="rounded bg-amber-200 px-2 py-0.5 font-mono font-bold text-amber-900 dark:bg-amber-800 dark:text-amber-100"
                    >
                      {lockoutSeconds} s
                    </span>
                  </div>
                </div>
              ) : (
                error && (
                  <div
                    role="alert"
                    className="justi-alert-error w-full text-left"
                  >
                    {error}
                  </div>
                )
              )}

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="login-email"
                  className="text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  Email
                </label>
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  required
                  disabled={lockoutSeconds > 0}
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="justi-input min-h-11 w-full disabled:cursor-not-allowed disabled:opacity-60"
                  placeholder="usuario@justi.com.ar"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="login-password"
                  className="text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  Clave de acceso
                </label>
                <input
                  id="login-password"
                  name="password"
                  type="password"
                  required
                  disabled={lockoutSeconds > 0}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="justi-input min-h-11 w-full disabled:cursor-not-allowed disabled:opacity-60"
                  placeholder="••••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={loading || lockoutSeconds > 0}
                className="justi-btn-primary mt-1 min-h-11 w-full gap-2 py-2.5 font-semibold disabled:cursor-not-allowed disabled:opacity-60"
              >
                {lockoutSeconds > 0 ? (
                  <>
                    <Clock className="h-4 w-4" />
                    <span>Bloqueado ({lockoutSeconds}s)</span>
                  </>
                ) : loading ? (
                  'Ingresando…'
                ) : (
                  'Ingresar'
                )}
              </button>
            </form>
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-200 px-4 py-4 text-center text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400">
        Copyright ©2026 JustiMobile™ - Todos y cada uno de los derechos reservados
      </footer>
    </div>
  );
};

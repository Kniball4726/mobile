import React, { useEffect, useState } from 'react';
import { Database } from 'lucide-react';
import { HealthApi } from '../../services/api';
import {
  DataEnvironment,
  parseDataEnvironment,
} from '../../utils/data-environment';

type EnvironmentStatus = DataEnvironment | 'loading' | 'unavailable';

const PRESENTATION: Record<
  EnvironmentStatus,
  { label: string; shortLabel: string; className: string }
> = {
  sandbox: {
    label: 'Sandbox',
    shortLabel: 'SBX',
    className: 'bg-amber-200 text-amber-950',
  },
  production: {
    label: 'Producción',
    shortLabel: 'PROD',
    className: 'bg-rose-200 text-rose-950',
  },
  unconfigured: {
    label: 'Entorno sin configurar',
    shortLabel: 'S/D',
    className: 'bg-slate-200 text-slate-800',
  },
  loading: {
    label: 'Verificando entorno',
    shortLabel: '...',
    className: 'bg-slate-200 text-slate-800',
  },
  unavailable: {
    label: 'Entorno no verificado',
    shortLabel: '?',
    className: 'bg-slate-200 text-slate-800',
  },
};

export const EnvironmentStatusBadge: React.FC = () => {
  const [status, setStatus] = useState<EnvironmentStatus>('loading');

  useEffect(() => {
    let isMounted = true;

    void HealthApi.getStatus()
      .then(({ dataEnvironment }) => {
        if (isMounted) {
          setStatus(parseDataEnvironment(dataEnvironment));
        }
      })
      .catch(() => {
        if (isMounted) {
          setStatus('unavailable');
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const presentation = PRESENTATION[status];

  return (
    <span
      role="status"
      aria-live="polite"
      aria-label={`Entorno de datos: ${presentation.label}`}
      title={`Entorno de datos informado por la API: ${presentation.label}`}
      className={`inline-flex items-center gap-1 rounded px-1.5 py-1 text-[10px] font-bold sm:px-2 sm:text-xs ${presentation.className}`}
    >
      <Database aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
      <span className="hidden sm:inline">{presentation.label}</span>
      <span aria-hidden="true" className="sm:hidden">
        {presentation.shortLabel}
      </span>
    </span>
  );
};

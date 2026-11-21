import React, { useEffect, useState } from 'react';
import { CheckCircle2, Lock, Mail } from 'lucide-react';
import { COMMON_DOMAINS } from '../constants/crm.constants';
import {
  composeEmail,
  isValidEmail,
  splitEmailParts,
} from '../utils/email-builder';

interface CustomerEmailFieldProps {
  isOpen: boolean;
  isEditing: boolean;
  editingEmail?: string;
  formEmail: string;
  setFormEmail: (val: string) => void;
}

export const CustomerEmailField: React.FC<CustomerEmailFieldProps> = ({
  isOpen,
  isEditing,
  editingEmail,
  formEmail,
  setFormEmail,
}) => {
  const [emailUsername, setEmailUsername] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<string>('@gmail.com');
  const [customDomain, setCustomDomain] = useState('');

  // Sincronizar estado inicial al abrir modal o cambiar cliente en edición
  useEffect(() => {
    if (!isOpen) return;

    if (isEditing) {
      setEmailUsername(editingEmail || '');
      return;
    }

    if (formEmail && formEmail.includes('@')) {
      const parts = splitEmailParts(formEmail);
      setEmailUsername(parts.username);
      setSelectedDomain(parts.selectedDomain);
      setCustomDomain(parts.customDomain);
    } else {
      setEmailUsername(formEmail || '');
      setSelectedDomain('@gmail.com');
      setCustomDomain('');
      if (formEmail) {
        setFormEmail(composeEmail(formEmail, '@gmail.com', ''));
      }
    }
  }, [isOpen, isEditing, editingEmail]);

  const handleUsernameChange = (val: string) => {
    // Detección inteligente si el usuario pega un correo completo con @
    if (val.includes('@')) {
      const parts = splitEmailParts(val);
      setEmailUsername(parts.username);
      setSelectedDomain(parts.selectedDomain);
      setCustomDomain(parts.customDomain);
      setFormEmail(
        composeEmail(parts.username, parts.selectedDomain, parts.customDomain),
      );
    } else {
      setEmailUsername(val);
      setFormEmail(composeEmail(val, selectedDomain, customDomain));
    }
  };

  const handleDomainChange = (newDomain: string) => {
    setSelectedDomain(newDomain);
    setFormEmail(composeEmail(emailUsername, newDomain, customDomain));
  };

  const handleCustomDomainChange = (newCustomDomain: string) => {
    setCustomDomain(newCustomDomain);
    setFormEmail(composeEmail(emailUsername, 'OTRO', newCustomDomain));
  };

  return (
    <div>
      <label className="block text-xs font-bold text-[#1B5E91] dark:text-sky-300 mb-1 flex items-center justify-between">
        <span className="flex items-center gap-1">
          <Mail className="h-3.5 w-3.5 text-[#1B5E91] dark:text-sky-400" />
          Correo Electrónico (Email) *:
        </span>
        {!isEditing && (
          <span className="text-[10px] text-slate-500 font-normal">
            Nombre + Dominio Enum
          </span>
        )}
      </label>

      {isEditing ? (
        <input
          type="text"
          disabled
          value={formEmail}
          className="justi-input w-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono text-xs cursor-not-allowed"
        />
      ) : (
        <div className="space-y-1.5">
          {/* Fila: Nombre del Correo + Dropdown de Dominios Comunes */}
          <div className="grid grid-cols-12 gap-1.5">
            <div className="col-span-7">
              <input
                type="text"
                required
                value={emailUsername}
                onChange={(e) => handleUsernameChange(e.target.value)}
                placeholder="Ej: alejandro.briozzo"
                className="justi-input w-full text-xs font-medium"
              />
            </div>
            <div className="col-span-5">
              <select
                value={selectedDomain}
                onChange={(e) => handleDomainChange(e.target.value)}
                className="justi-select w-full text-xs font-bold text-[#1B5E91] dark:text-sky-300"
              >
                {COMMON_DOMAINS.map((dom) => (
                  <option key={dom} value={dom}>
                    {dom === 'OTRO' ? 'Otro dominio...' : dom}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Si seleccionó OTRO dominio, input complementario */}
          {selectedDomain === 'OTRO' && (
            <div>
              <input
                type="text"
                value={customDomain}
                onChange={(e) => handleCustomDomainChange(e.target.value)}
                placeholder="Escriba el dominio (ej: @miempresa.com o @arnet.com.ar)"
                className="justi-input w-full text-xs"
              />
            </div>
          )}

          {/* Campo Bloqueado / Read-Only con el Correo Unificado y Concatenado */}
          <div className="rounded border border-[#9CC2E5] dark:border-slate-700 bg-white dark:bg-slate-800/80 p-2 space-y-1 shadow-xs">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <Lock className="h-3 w-3 text-slate-500" />
                Correo Unificado (Registrado en el Sistema):
              </span>
              {isValidEmail(formEmail) && (
                <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-0.5 text-[10px]">
                  <CheckCircle2 className="h-3 w-3" /> Formato Válido
                </span>
              )}
            </div>
            <input
              type="text"
              readOnly
              tabIndex={-1}
              value={formEmail}
              placeholder="Complete el nombre para ver el correo concatenado..."
              className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded px-2.5 py-1 text-xs font-mono font-bold text-[#1B5E91] dark:text-sky-300 cursor-not-allowed select-all"
            />
          </div>
        </div>
      )}
    </div>
  );
};

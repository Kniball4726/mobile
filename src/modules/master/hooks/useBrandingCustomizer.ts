import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useBranding } from '../../../context/BrandingContext';
import { MasterApi } from '../../../services/api';
import { getErrorMessage } from '../../../utils/error-handler';

export function useBrandingCustomizer(token: string) {
  const { branding, setBranding, reloadBranding } = useBranding();

  const [companyName, setCompanyName] = useState(branding.companyName);
  const [legalName, setLegalName] = useState(branding.legalName);
  const [slogan, setSlogan] = useState(branding.slogan);
  const [selectedLogoUrl, setSelectedLogoUrl] = useState(branding.logoUrl);
  const [customLogoInput, setCustomLogoInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const successTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setCompanyName(branding.companyName);
    setLegalName(branding.legalName);
    setSlogan(branding.slogan);
    setSelectedLogoUrl(branding.logoUrl);
    setCustomLogoInput('');
    setError(null);
    setSuccess(null);
  }, [
    branding.companyId,
    branding.companyName,
    branding.legalName,
    branding.slogan,
    branding.logoUrl,
  ]);

  useEffect(() => {
    return () => {
      if (successTimeoutRef.current) clearTimeout(successTimeoutRef.current);
    };
  }, []);

  const currentPreviewLogo = customLogoInput.trim() || selectedLogoUrl;

  const handleSelectPreset = useCallback((url: string) => {
    setSelectedLogoUrl(url);
    setCustomLogoInput('');
  }, []);

  const handleSave = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setSaving(true);
      setError(null);
      setSuccess(null);

      try {
        const updated = await MasterApi.updateBranding(token, {
          companyName: companyName.trim(),
          legalName: legalName.trim(),
          slogan: slogan.trim(),
          logoUrl: currentPreviewLogo,
        });

        setBranding(updated);
        setSuccess(
          '¡Identidad visual y logotipo actualizados con éxito en toda la aplicación!',
        );
        if (successTimeoutRef.current) clearTimeout(successTimeoutRef.current);
        successTimeoutRef.current = setTimeout(() => setSuccess(null), 4000);
      } catch (err: unknown) {
        setError(
          getErrorMessage(
            err,
            'Error al guardar la configuración de identidad visual.',
          ),
        );
      } finally {
        setSaving(false);
      }
    },
    [token, companyName, legalName, slogan, currentPreviewLogo, setBranding],
  );

  return {
    companyName,
    setCompanyName,
    legalName,
    setLegalName,
    slogan,
    setSlogan,
    selectedLogoUrl,
    customLogoInput,
    setCustomLogoInput,
    currentPreviewLogo,
    saving,
    error,
    success,
    handleSelectPreset,
    handleSave,
    reloadBranding,
  };
}

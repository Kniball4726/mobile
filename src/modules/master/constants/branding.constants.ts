export interface PresetLogoOption {
  id: string;
  label: string;
  url: string;
  type: string;
}

export const PRESET_LOGOS: PresetLogoOption[] = [
  {
    id: 'justi-svg',
    label: 'JustiMobile POS — Logotipo Oficial (SVG)',
    url: '/justi-logo.svg',
    type: 'svg',
  },
  {
    id: 'gold-svg',
    label: 'Vector Dorado Alternativo (SVG)',
    url: '/ultratech-carreras-logo.svg',
    type: 'svg',
  },
];

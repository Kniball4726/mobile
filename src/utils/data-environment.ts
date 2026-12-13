export type DataEnvironment = 'sandbox' | 'production' | 'unconfigured';

export function parseDataEnvironment(value: unknown): DataEnvironment {
  if (value === 'sandbox' || value === 'production') {
    return value;
  }
  return 'unconfigured';
}

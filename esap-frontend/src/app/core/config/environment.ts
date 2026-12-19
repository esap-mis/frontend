export const environment = {
  apiUrl: (typeof window !== 'undefined' && (window as any)['__API_URL__']) || 'http://localhost:8080',
  title: 'ЕСАП',
};

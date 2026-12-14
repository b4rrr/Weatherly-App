import { createContext, useContext } from 'react';

/** Shared application state – provided by <AppProvider>. */
export const AppContext = createContext(null);

/** Hook used by components to read the shared state. */
export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside <AppProvider>');
  return context;
}

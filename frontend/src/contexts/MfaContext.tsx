import React, { createContext, useContext, useState, ReactNode } from 'react';

interface MfaContextType {
  isMfaVerified: boolean;
  verifyMfa: () => void;
  resetMfa: () => void;
}

const MfaContext = createContext<MfaContextType | undefined>(undefined);

export const MfaProvider = ({ children }: { children: ReactNode }) => {
  const [isMfaVerified, setIsMfaVerified] = useState(false);

  const verifyMfa = () => setIsMfaVerified(true);
  const resetMfa = () => setIsMfaVerified(false);

  return (
    <MfaContext.Provider value={{ isMfaVerified, verifyMfa, resetMfa }}>
      {children}
    </MfaContext.Provider>
  );
};

export const useMfa = () => {
  const context = useContext(MfaContext);
  if (context === undefined) {
    throw new Error('useMfa must be used within a MfaProvider');
  }
  return context;
};

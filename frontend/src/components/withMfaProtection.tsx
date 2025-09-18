import React, { useState, ComponentType } from 'react';
import { useMfa } from '../contexts/MfaContext';
import { StepUpMfaModal } from './StepUpMfaModal';

export function withMfaProtection<P extends object>(
  WrappedComponent: ComponentType<P>
): React.FC<P> {
  return function WithMfaProtection(props: P) {
    const { isMfaVerified } = useMfa();
    const [isModalOpen, setIsModalOpen] = useState(!isMfaVerified);

    const handleSuccess = () => {
      setIsModalOpen(false);
    };

    if (!isMfaVerified) {
      return (
        <>
          {/* Optional: You can render a placeholder or a loading state here */}
          <div className="w-full h-full flex items-center justify-center p-8">
            <div className="text-center">
                <h2 className="text-xl font-semibold">Please Verify to Continue</h2>
                <p className="text-gray-600">Additional authentication is required to access this page.</p>
            </div>
          </div>
          <StepUpMfaModal 
            isOpen={isModalOpen}
            onClose={() => { /* User can't close this modal until verified */ }}
            onSuccess={handleSuccess}
          />
        </>
      );
    }

    return <WrappedComponent {...props} />;
  };
}

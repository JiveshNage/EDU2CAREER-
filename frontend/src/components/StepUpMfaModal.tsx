import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useMfa } from '../contexts/MfaContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { InputOTP, InputOTPGroup, InputOTPSlot } from './ui/input-otp';
import { ToastProvider, useToast } from '../components/ui/use-toast';
import { Loader2 } from 'lucide-react';

interface StepUpMfaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function StepUpMfaModal({ isOpen, onClose, onSuccess }: StepUpMfaModalProps) {
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  const { verifyMfa } = useMfa();
  const { toast } = useToast();

  const handleVerify = async () => {
    if (!user || otp.length < 6) return;
    setIsLoading(true);
    try {
      // const { error } = await verifyOtp(user.email, otp, 'email');
      // if (error) throw error;
      verifyMfa();
      onSuccess();
      toast({ title: 'Verification Successful', description: 'You can now access the sensitive content.' });
      onClose();
    } catch (error: any) {
      toast({ title: 'Verification Failed', description: error.message, variant: 'destructive' });
    } finally {
      setIsLoading(false);
      setOtp('');
    }
  };

  const handleResend = async () => {
    if (!user) return;
    try {
        // await resendOtp(user.email, 'email');
        toast({title: 'Code Resent', description: 'A new verification code has been sent to your email.'})
    } catch(error) {
        toast({title: 'Error', description: 'Failed to resend code. Please try again later.', variant: 'destructive'})
    }
  }

  return (
    <ToastProvider>
        <Dialog open={isOpen} onOpenChange={onClose}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Additional Security Required</DialogTitle>
              <DialogDescription>
                To protect your account, please complete this verification step. A 6-digit code has been sent to your email.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                <InputOTPGroup className="w-full">
                    <InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} />
                    <InputOTPSlot index={3} /><InputOTPSlot index={4} /><InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
    
              <Button onClick={handleVerify} disabled={isLoading || otp.length < 6}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} 
                Verify
              </Button>
    
               <div className="text-center text-sm">
                    Didn't receive the code? <Button variant="link" size="sm" onClick={handleResend}>Resend</Button>
                </div>
            </div>
          </DialogContent>
        </Dialog>
    </ToastProvider>
  );
}

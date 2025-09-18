import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, GraduationCap, Mail, Lock, User, Phone, MapPin, Loader2, KeyRound } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { InputOTP, InputOTPGroup, InputOTPSlot } from './ui/input-otp';


const districts = [
    'Srinagar', 'Jammu', 'Baramulla', 'Budgam', 'Anantnag', 'Kupwara', 'Kulgam', 'Shopian',
    'Pulwama', 'Ganderbal', 'Bandipora', 'Kathua', 'Udhampur', 'Doda', 'Ramban', 'Kishtwar',
    'Poonch', 'Rajouri', 'Reasi', 'Samba'
  ];

export function AuthPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [authStep, setAuthStep] = useState('login'); // login, register, otp, forgot
  const { signIn, signUp, forgotPassword } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
      email: '',
      password: '',
      name: '',
      phone: '',
      district: '',
      currentClass: '',
      stream: '',
      otp: ''
  });

  const handleInputChange = (e) => {
      const { id, value } = e.target;
      setForm(prev => ({ ...prev, [id]: value }));
  }
  
  const handleSelectChange = (id, value) => {
      setForm(prev => ({...prev, [id]: value}))
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signIn(form.email, form.password);
      // Assuming successful sign-in needs OTP verification
      setAuthStep('otp');
    } catch (error) {
      alert(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e) => {
      e.preventDefault();
      setIsLoading(true);
      try {
          await signUp(form.email, form.password, { name: form.name, phone: form.phone, district: form.district, currentClass: form.currentClass, stream: form.stream });
          alert('Registration successful! Please check your email to verify your account.');
          setAuthStep('login');
      } catch(error) {
          alert(error.message)
      } finally {
          setIsLoading(false);
      }
  }

  const handleOtpSubmit = async () => {
    setIsLoading(true);
    try {
      // const { error } = await verifyOtp(form.email, form.otp, 'email');
      // if (error) throw error;
      navigate('/dashboard');
    } catch (error) {
      alert(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gray-100 p-4 font-sans">
         <div className="w-full max-w-md">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-6">
                 <div className="inline-block p-3 bg-blue-600 text-white rounded-lg mb-4">
                    <GraduationCap className="w-8 h-8" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900">Edu2Career J&K</h1>
                <p className="text-gray-600">Your one-stop career guidance platform.</p>
            </motion.div>

            <AnimatePresence mode="wait">
            <motion.div key={authStep} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}>
                {authStep === 'otp' ? (
                    <Card>
                        <CardHeader>
                            <CardTitle>Enter Verification Code</CardTitle>
                            <CardDescription>A 6-digit code was sent to {form.email}.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                             <InputOTP maxLength={6} value={form.otp} onChange={(value) => setForm(prev => ({...prev, otp: value}))}>
                                <InputOTPGroup className="w-full">
                                    <InputOTPSlot index={0} />
                                    <InputOTPSlot index={1} />
                                    <InputOTPSlot index={2} />
                                    <InputOTPSlot index={3} />
                                    <InputOTPSlot index={4} />
                                    <InputOTPSlot index={5} />
                                </InputOTPGroup>
                            </InputOTP>
                            <Button onClick={handleOtpSubmit} className="w-full" disabled={isLoading || form.otp.length < 6}>{isLoading ? <><Loader2 className="animate-spin mr-2"/>Verifying...</> : 'Verify'}</Button>
                             <div className="text-center text-sm">
                                Didn't receive the code? <Button variant="link" size="sm" >Resend</Button> | <Button variant="link" size="sm" onClick={() => setAuthStep('login')}>Back to Login</Button>
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                <Tabs defaultValue={authStep} onValueChange={(val) => setAuthStep(val)} className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="login">Sign In</TabsTrigger>
                        <TabsTrigger value="register">Sign Up</TabsTrigger>
                    </TabsList>
                    <TabsContent value="login">
                        <Card className="border-t-0 rounded-t-none">
                            <CardHeader><CardTitle>Welcome Back</CardTitle><CardDescription>Sign in to access your dashboard.</CardDescription></CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-1"><Label htmlFor="email">Email</Label><Input id="email" placeholder="your@email.com" value={form.email} onChange={handleInputChange}/></div>
                                <div className="space-y-1"><Label htmlFor="password">Password</Label><Input id="password" type="password" placeholder="Your password" value={form.password} onChange={handleInputChange}/></div>
                                <Button onClick={handleLogin} className="w-full" disabled={isLoading}>{isLoading ? <><Loader2 className="animate-spin mr-2"/>Signing In...</> : 'Sign In'}</Button>
                                <Button variant="link" size="sm" className="w-full" onClick={() => setAuthStep('forgot')}>Forgot password?</Button>
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="register">
                        <Card className="border-t-0 rounded-t-none">
                            <CardHeader><CardTitle>Create an Account</CardTitle><CardDescription>It's free and only takes a minute.</CardDescription></CardHeader>
                            <CardContent className="space-y-4">
                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1"><Label htmlFor="name">Full Name</Label><Input id="name" placeholder="Your Name" value={form.name} onChange={handleInputChange}/></div>
                                    <div className="space-y-1"><Label htmlFor="phone">Phone</Label><Input id="phone" placeholder="+91..." value={form.phone} onChange={handleInputChange}/></div>
                                </div>
                                <div className="space-y-1"><Label htmlFor="email">Email</Label><Input id="email" placeholder="your@email.com" value={form.email} onChange={handleInputChange}/></div>
                                <div className="space-y-1"><Label htmlFor="password">Password</Label><Input id="password" type="password" placeholder="Create a strong password" value={form.password} onChange={handleInputChange}/></div>
                                <div className="space-y-1">
                                     <Label htmlFor="district">District</Label>
                                     <Select onValueChange={(val) => handleSelectChange('district', val)}><SelectTrigger><SelectValue placeholder="Select your district" /></SelectTrigger><SelectContent>{districts.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent></Select>
                                </div>
                                <Button onClick={handleRegister} className="w-full" disabled={isLoading}>{isLoading ? <><Loader2 className="animate-spin mr-2"/>Creating Account...</> : 'Create Account'}</Button>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
                )}
            </motion.div>
            </AnimatePresence>
         </div>
    </div>
  );
}
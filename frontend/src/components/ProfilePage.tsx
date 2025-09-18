import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { User, Save, Edit2, Camera, Loader2, AlertTriangle, ShieldOff } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { ToastProvider, useToast } from '../components/ui/use-toast';
import { withMfaProtection } from './withMfaProtection';

// Error types
const ErrorNotAuthorized = "ErrorNotAuthorized";
const ErrorRetryLimitExceeded = "ErrorRetryLimitExceeded";

const districts = [
    'Srinagar', 'Jammu', 'Baramulla', 'Budgam', 'Anantnag', 'Kupwara', 'Kulgam', 'Shopian',
    'Pulwama', 'Ganderbal', 'Bandipora', 'Kathua', 'Udhampur', 'Doda', 'Ramban', 'Kishtwar',
    'Poonch', 'Rajouri', 'Reasi', 'Samba'
];

interface ProfileData {
    name: string;
    email: string;
    phone: string;
    district: string;
    currentClass: string;
    stream: string;
    schoolCollege: string;
    dateOfBirth: string;
    address: string;
    pincode: string;
}

interface ProfileCardProps {
    children: React.ReactNode;
    title: string;
    description?: string;
}

const ProfileCard = ({ children, title, description }: ProfileCardProps) => (
    <Card>
        <CardHeader>
            <CardTitle>{title}</CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
        <CardContent>{children}</CardContent>
    </Card>
);

function ProfilePage() {
    const { user } = useAuth();
    const { toast } = useToast();
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);


    const [profileData, setProfileData] = useState<ProfileData>({
        name: user?.user_metadata?.name || '',
        email: user?.email || '',
        phone: user?.user_metadata?.phone || '',
        district: user?.user_metadata?.district || '',
        currentClass: user?.user_metadata?.currentClass || '',
        stream: user?.user_metadata?.stream || '',
        schoolCollege: user?.user_metadata?.schoolCollege || '',
        dateOfBirth: user?.user_metadata?.dateOfBirth || '',
        address: user?.user_metadata?.address || '',
        pincode: user?.user_metadata?.pincode || '',
    });

    const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            const file = event.target.files[0];
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };


    const calculateProfileCompletion = () => {
        const fields = Object.values(profileData);
        const completed = fields.filter(field => field && String(field).trim() !== '').length;
        return Math.round((completed / fields.length) * 100);
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            // This is where you would call your API to update user metadata
            await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call

            if (imageFile) {
                await handleImageUpload();
            }

            setIsEditing(false);
            toast({ title: "Profile Updated", description: "Your information has been saved successfully." });
        } catch (error) {
            // This catch block will now primarily handle non-image related errors
            toast({ title: "Error", description: "Failed to update profile. Please try again.", variant: "destructive" });
        } finally {
            setIsSaving(false);
            setImageFile(null);
            setImagePreview(null);
        }
    };

    const handleImageUpload = async () => {
        return new Promise((resolve, reject) => {
            // Simulate API call with random error
            setTimeout(() => {
                const random = Math.random();
                if (random < 0.4) {
                    // Simulate Not Authorized Error
                    toast({
                        title: "Upload Failed",
                        description: "You are not authorized to upload a profile picture.",
                        variant: "destructive",
                        icon: <ShieldOff className="h-5 w-5 text-red-500" />
                    });
                    reject(ErrorNotAuthorized);
                } else if (random < 0.8) {
                    // Simulate Retry Limit Exceeded Error
                    toast({
                        title: "Upload Failed",
                        description: "Retry limit exceeded. Please try again later.",
                        variant: "destructive",
                        icon: <AlertTriangle className="h-5 w-5 text-yellow-500" />
                    });
                    reject(ErrorRetryLimitExceeded);
                } else {
                    // Simulate success
                    resolve(true);
                }
            }, 1000);
        });
    };


    const completionPercentage = calculateProfileCompletion();

    return (
        <ToastProvider>
            <div className="min-h-screen bg-gray-50/50 p-4 md:p-6 space-y-6">
                <header className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">My Profile</h1>
                        <p className="text-gray-500">View and manage your personal details.</p>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Button variant={isEditing ? "outline" : "default"} onClick={() => isEditing ? handleSave() : setIsEditing(true)} disabled={isSaving}>
                            {isEditing ? (
                                isSaving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : <><Save className="mr-2 h-4 w-4" /> Save Changes</>
                            ) : (
                                <><Edit2 className="mr-2 h-4 w-4" /> Edit Profile</>
                            )}
                        </Button>
                        {isEditing && <Button variant="ghost" onClick={() => {
                            setIsEditing(false);
                            setImagePreview(null);
                            setImageFile(null);
                        }}>Cancel</Button>}
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                    <div className="lg:col-span-1 space-y-6">
                        <ProfileCard title="Profile Picture" description="Your profile picture">
                            <div className="flex flex-col items-center text-center">
                                <div className="relative mb-4">
                                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-4xl font-bold shadow-lg overflow-hidden">
                                        {imagePreview ? (
                                            <img src={imagePreview} alt="Profile Preview" className="w-full h-full object-cover" />
                                        ) : (
                                            profileData.name ? profileData.name.charAt(0).toUpperCase() : <User />
                                        )}
                                    </div>
                                    {isEditing && (
                                        <>
                                            <Input
                                                type="file"
                                                className="hidden"
                                                ref={fileInputRef}
                                                onChange={handleImageChange}
                                                accept="image/*"
                                            />
                                            <Button size="icon" variant="outline" className="absolute bottom-0 right-0 rounded-full h-8 w-8 bg-white" onClick={handleUploadClick}>
                                                <Camera className="h-4 w-4" />
                                            </Button>
                                        </>
                                    )}
                                </div>
                                <h2 className="text-xl font-semibold">{profileData.name}</h2>
                                <p className="text-gray-500 text-sm">{profileData.email}</p>
                            </div>
                        </ProfileCard>

                        <ProfileCard title="Profile Completion" description="Your profile completion">
                            <div className="flex items-center space-x-3">
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${completionPercentage}%` }}></div>
                                </div>
                                <span className="font-semibold text-blue-600">{completionPercentage}%</span>
                            </div>
                            <p className="text-xs text-gray-500 mt-2">Complete your profile for better recommendations.</p>
                        </ProfileCard>
                    </div>

                    <div className="lg:col-span-3 space-y-6">
                        <ProfileCard title="Personal Information" description="Basic details about you.">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1"><Label htmlFor="name">Full Name</Label><Input id="name" value={profileData.name} disabled={!isEditing} onChange={e => setProfileData({ ...profileData, name: e.target.value })} /></div>
                                <div className="space-y-1"><Label htmlFor="email">Email</Label><Input id="email" value={profileData.email} disabled /></div>
                                <div className="space-y-1"><Label htmlFor="phone">Phone</Label><Input id="phone" value={profileData.phone} disabled={!isEditing} onChange={e => setProfileData({ ...profileData, phone: e.target.value })} /></div>
                                <div className="space-y-1"><Label htmlFor="dob">Date of Birth</Label><Input id="dob" type="date" value={profileData.dateOfBirth} disabled={!isEditing} onChange={e => setProfileData({ ...profileData, dateOfBirth: e.target.value })} /></div>
                            </div>
                        </ProfileCard>

                        <ProfileCard title="Academic Details" description="Your educational background.">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1"><Label htmlFor="currentClass">Current Class</Label><Input id="currentClass" value={profileData.currentClass} disabled={!isEditing} onChange={e => setProfileData({ ...profileData, currentClass: e.target.value })} /></div>
                                <div className="space-y-1"><Label htmlFor="stream">Stream</Label><Input id="stream" value={profileData.stream} disabled={!isEditing} onChange={e => setProfileData({ ...profileData, stream: e.target.value })} /></div>
                                <div className="md:col-span-2 space-y-1"><Label htmlFor="schoolCollege">School/College Name</Label><Input id="schoolCollege" value={profileData.schoolCollege} disabled={!isEditing} onChange={e => setProfileData({ ...profileData, schoolCollege: e.target.value })} /></div>
                            </div>
                        </ProfileCard>

                        <ProfileCard title="Location Details" description="Where you live.">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <Label htmlFor="district">District</Label>
                                    <Select value={profileData.district} onValueChange={(value) => setProfileData({ ...profileData, district: value })} disabled={!isEditing}>
                                        <SelectTrigger><SelectValue placeholder="Select district" /></SelectTrigger>
                                        <SelectContent>{districts.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-1"><Label htmlFor="pincode">Pincode</Label><Input id="pincode" value={profileData.pincode} disabled={!isEditing} onChange={e => setProfileData({ ...profileData, pincode: e.target.value })} /></div>
                                <div className="md:col-span-2 space-y-1"><Label htmlFor="address">Full Address</Label><Textarea id="address" value={profileData.address} disabled={!isEditing} onChange={e => setProfileData({ ...profileData, address: e.target.value })} /></div>
                            </div>
                        </ProfileCard>
                    </div>

                </div>
            </div>
        </ToastProvider>
    );
}

export default withMfaProtection(ProfilePage);

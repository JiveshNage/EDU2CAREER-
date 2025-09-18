import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Eye, Edit2, Plus, Save, User, Mail, Phone, MapPin, Trash2 } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ResizablePanel, ResizablePanelGroup, ResizableHandle } from './ui/resizable';
import { useIsMobile } from './ui/use-mobile';
import { withMfaProtection } from './withMfaProtection';

interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  district: string;
}

interface Education {
  id: string;
  institution: string;
  degree: string;
  stream: string;
  year: string;
  percentage: string;
  achievements: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string;
  duration: string;
}

interface ResumeData {
  personalInfo: PersonalInfo;
  education: Education[];
  projects: Project[];
  skills: string[];
}

interface ResumePreviewProps {
  resumeData: ResumeData;
}

interface ResumeFormProps {
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
  addEducation: () => void;
  addProject: () => void;
  addSkill: (skill: string) => void;
  removeSkill: (skill: string) => void;
}

const initialResumeData: ResumeData = {
  personalInfo: {
    name: 'Your Name',
    email: 'your.email@example.com',
    phone: '123-456-7890',
    district: 'Srinagar',
  },
  education: [],
  projects: [],
  skills: [],
};

const ResumePreview = ({ resumeData }: ResumePreviewProps) => (
  <Card className="shadow-lg h-full overflow-y-auto">
    <CardContent className="p-6 md:p-8">
      {/* Header */}
      <div className="text-center border-b pb-4 mb-4">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{resumeData.personalInfo.name || 'Your Name'}</h1>
        <div className="flex flex-col md:flex-row flex-wrap justify-center gap-x-4 gap-y-1 text-gray-600 text-sm">
          <div className="flex items-center justify-center space-x-1"><Mail className="w-4 h-4" /><span>{resumeData.personalInfo.email}</span></div>
          <div className="flex items-center justify-center space-x-1"><Phone className="w-4 h-4" /><span>{resumeData.personalInfo.phone}</span></div>
          <div className="flex items-center justify-center space-x-1"><MapPin className="w-4 h-4" /><span>{resumeData.personalInfo.district}, J&K</span></div>
        </div>
      </div>
    </CardContent>
  </Card>
);

const ResumeForm = ({ resumeData, setResumeData, addEducation, addProject, addSkill, removeSkill }: ResumeFormProps) => (
  <div className="space-y-6 h-full overflow-y-auto pr-4">
    <Card>
      <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label>Name</Label>
          <Input value={resumeData.personalInfo.name} onChange={(e) => setResumeData({ ...resumeData, personalInfo: { ...resumeData.personalInfo, name: e.target.value } })} />
        </div>
      </CardContent>
    </Card>
     <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Education</CardTitle>
        <Button onClick={addEducation} size="sm" variant="outline"><Plus className="w-4 h-4 mr-2" />Add</Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {resumeData.education.map((edu, index) => (
          <div key={edu.id} className="p-4 border rounded-lg space-y-3 relative">
            <Button size="icon" variant="destructive" className="absolute top-2 right-2 w-6 h-6" onClick={() => setResumeData(prev => ({...prev, education: prev.education.filter(e => e.id !== edu.id)}))}>
                <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  </div>
);

function ResumeBuilder() {
  const { user } = useAuth();
  const isMobile = useIsMobile();
  const [resumeData, setResumeData] = useState<ResumeData>(initialResumeData);

  const addEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      institution: '',
      degree: '',
      stream: '',
      year: '',
      percentage: '',
      achievements: ''
    };
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, newEducation]
    }));
  };

  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: '',
      description: '',
      technologies: '',
      duration: ''
    };
    setResumeData(prev => ({
      ...prev,
      projects: [...prev.projects, newProject]
    }));
  };

  const addSkill = (skill: string) => {
    if (skill.trim() && !resumeData.skills.includes(skill.trim())) {
      setResumeData(prev => ({
        ...prev,
        skills: [...prev.skills, skill.trim()]
      }));
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };


  const downloadResume = () => alert('Resume download functionality will be available soon!');

  if (isMobile) {
    return (
      <div className="p-4 space-y-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Resume Builder</h1>
          <p className="text-gray-600">Create and preview your resume.</p>
        </div>
        <Tabs defaultValue="edit" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="edit">Edit</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>
          <TabsContent value="edit" className="pt-4">
            <ResumeForm {...{ resumeData, setResumeData, addEducation, addProject, addSkill, removeSkill }} />
          </TabsContent>
          <TabsContent value="preview" className="pt-4">
            <ResumePreview resumeData={resumeData} />
          </TabsContent>
        </Tabs>
         <Button onClick={downloadResume} className="w-full mt-4 flex items-center space-x-2 bg-green-600 hover:bg-green-700">
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
        </Button>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col p-4 md:p-6 space-y-4 bg-gray-50/50">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Resume Builder</h1>
        <Button onClick={downloadResume} className="flex items-center space-x-2 bg-green-600 hover:bg-green-700">
          <Download className="w-4 h-4" />
          <span>Download PDF</span>
        </Button>
      </div>
      <ResizablePanelGroup direction="horizontal" className="flex-1 rounded-lg border bg-white shadow-sm">
        <ResizablePanel defaultSize={50}>
          <div className="h-full p-4 md:p-6">
            <ResumeForm {...{ resumeData, setResumeData, addEducation, addProject, addSkill, removeSkill }} />
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={50}>
          <div className="h-full p-4 md:p-6">
            <ResumePreview resumeData={resumeData} />
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}

export default withMfaProtection(ResumeBuilder);

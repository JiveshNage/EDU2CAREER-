
import React from 'react';
import { motion } from 'framer-motion';
import { Award, BarChart2, Briefcase, RefreshCw, UserCheck } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend, Tooltip } from 'recharts';

// Define types for our data
interface Aptitude {
  R: number;
  I: number;
  A: number;
  S: number;
  E: number;
  C: number;
}

interface Recommendation {
  career: string;
  reason: string;
}

interface QuizResultsProps {
  results: {
    aptitude: Aptitude;
    detailed_recommendations?: Recommendation[];
  };
  onRetake: () => void;
}

// Define RIASEC descriptions
const riasecDescriptions = {
  R: { name: 'Realistic', description: 'Practical, hands-on, and tool-oriented. They enjoy building, fixing, or working outdoors.' },
  I: { name: 'Investigative', description: 'Analytical, curious, and observant. They enjoy solving complex problems and working with ideas.' },
  A: { name: 'Artistic', description: 'Creative, imaginative, and expressive. They enjoy working in unstructured situations using their creativity.' },
  S: { name: 'Social', description: 'Helpful, friendly, and trustworthy. They enjoy working with people to enlighten, help, train, or cure them.' },
  E: { name: 'Enterprising', description: 'Ambitious, persuasive, and energetic. They enjoy leading people and making decisions for economic gain.' },
  C: { name: 'Conventional', description: 'Organized, detail-oriented, and efficient. They enjoy working with data and carrying things out in detail.' },
};

const getPrimaryType = (aptitude: Aptitude): keyof Aptitude => {
    if (!aptitude || Object.keys(aptitude).length === 0) return 'R'; // Default
    return Object.keys(aptitude).reduce((a, b) => aptitude[a as keyof Aptitude] > aptitude[b as keyof Aptitude] ? a : b) as keyof Aptitude;
}

export function QuizResults({ results, onRetake }: QuizResultsProps) {
  const { aptitude, detailed_recommendations } = results;
  const recommendations = detailed_recommendations ?? [];

  const primaryType = getPrimaryType(aptitude);
  const primaryTypeInfo = riasecDescriptions[primaryType];

  const chartData = Object.keys(riasecDescriptions).map(key => ({
    subject: riasecDescriptions[key as keyof typeof riasecDescriptions].name,
    score: aptitude[key as keyof Aptitude] || 0,
    fullMark: 25, // Assuming max score per category is 25 (5 questions * 5 points)
  }));
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4 sm:p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-10"
        >
          <Award className="w-20 h-20 text-yellow-400 mx-auto mb-4 animate-pulse" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Quiz Complete! Here are your results.</h1>
          <p className="text-xl text-gray-300">Your primary interest area is: <strong className="text-yellow-400">{primaryTypeInfo.name}</strong></p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Radar Chart & Profile */}
            <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
                className="lg:col-span-2 bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6"
            >
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><BarChart2 className="mr-3 text-blue-400"/>Your RIASEC Profile</h2>
                <ResponsiveContainer width="100%" height={400}>
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                        <defs>
                            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <PolarGrid stroke="rgba(255, 255, 255, 0.2)" />
                        <PolarAngleAxis dataKey="subject" stroke="#fff" tick={{ fill: '#fff' }} />
                        <PolarRadiusAxis angle={30} domain={[0, 25]} stroke="rgba(255, 255, 255, 0.2)" tick={{ fill: 'rgba(255, 255, 255, 0.7)' }}/>
                        <Radar name="Your Score" dataKey="score" stroke="#8884d8" fill="url(#colorUv)" fillOpacity={0.6} strokeWidth={2}/>
                        <Tooltip contentStyle={{ backgroundColor: '#2d3748', border: '1px solid #4a5568' }} labelStyle={{ color: '#fff' }}/>
                        <Legend wrapperStyle={{ color: 'white' }} />
                    </RadarChart>
                </ResponsiveContainer>
            </motion.div>

            {/* Right Column: Top Career Recommendations */}
            <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
                className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6"
            >
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><Briefcase className="mr-3 text-green-400"/>Top Career Matches</h2>
                <div className="space-y-4">
                    {recommendations.slice(0, 3).map((rec, index) => (
                        <motion.div 
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                            className="bg-black/20 p-4 rounded-xl border border-white/10 hover:border-green-400 transition-colors"
                        >
                            <h3 className="text-lg font-bold text-green-300">{rec.career}</h3>
                            <p className="text-sm text-gray-300">{rec.reason.substring(0, 100)}...</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
        
        {/* RIASEC Descriptions Section */}
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease: 'easeOut' }}
            className="mt-10"
        >
            <h2 className="text-3xl font-bold text-white text-center mb-8 flex items-center justify-center"><UserCheck className="mr-3 text-purple-400"/>Understanding Your Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(riasecDescriptions).map(([key, { name, description }]) => (
                    <div key={key} className={`bg-white/5 p-6 rounded-2xl border ${key === primaryType ? 'border-yellow-400' : 'border-white/10'}`}>
                         <h3 className="text-xl font-bold text-white mb-2">{name} ({key})</h3>
                         <p className="text-gray-300">{description}</p>
                    </div>
                ))}
            </div>
        </motion.div>

        {/* Retake Button */}
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center mt-12"
        >
            <button
                onClick={onRetake}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center mx-auto"
            >
                <RefreshCw className="mr-2" />
                Retake Quiz
            </button>
        </motion.div>
      </div>
    </div>
  );
}

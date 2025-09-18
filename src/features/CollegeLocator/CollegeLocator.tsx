
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Search, Star, X, ArrowRight, Building, BookOpen, Percent, BarChart2, DollarSign, Map, School } from 'lucide-react';

// --- MOCK DATA & INTERFACES ---

interface College {
  id: number;
  name: string;
  district: string;
  coursesOffered: string[];
  fees: number;
  naacGrade: 'A++' | 'A+' | 'A' | 'B++' | 'B+' | 'B' | 'C' | 'D';
  placementPercentage: number;
  distance: number; // in km
  latitude: number;
  longitude: number;
  image: string;
}

const mockColleges: College[] = [
    { id: 1, name: 'GDC Bemina', district: 'Srinagar', coursesOffered: ['B.A', 'B.Sc', 'B.Com'], fees: 15000, naacGrade: 'A', placementPercentage: 75, distance: 5.2, latitude: 34.0853, longitude: 74.7973, image: '/placeholder.svg' },
    { id: 2, name: 'Amar Singh College', district: 'Srinagar', coursesOffered: ['B.A (Hons)', 'B.Sc (Hons)', 'BCA'], fees: 18000, naacGrade: 'A+', placementPercentage: 82, distance: 2.1, latitude: 34.0624, longitude: 74.8279, image: '/placeholder.svg' },
    { id: 3, name: 'GDC Anantnag', district: 'Anantnag', coursesOffered: ['B.Sc', 'B.Com', 'BBA'], fees: 12000, naacGrade: 'B++', placementPercentage: 68, distance: 58.3, latitude: 33.7313, longitude: 75.1483, image: '/placeholder.svg' },
    { id: 4, name: 'GDC Baramulla', district: 'Baramulla', coursesOffered: ['B.A', 'B.Sc', 'B.Voc'], fees: 13500, naacGrade: 'A', placementPercentage: 72, distance: 55.7, latitude: 34.1978, longitude: 74.3524, image: '/placeholder.svg' },
    { id: 5, name: 'GDC Jammu', district: 'Jammu', coursesOffered: ['B.A', 'B.Sc (Hons)', 'B.Com (Hons)'], fees: 20000, naacGrade: 'A++', placementPercentage: 88, distance: 290.0, latitude: 32.7266, longitude: 74.8570, image: '/placeholder.svg' },
    { id: 6, name: 'SPMR College of Commerce', district: 'Jammu', coursesOffered: ['B.Com', 'BBA', 'M.Com'], fees: 16500, naacGrade: 'A+', placementPercentage: 85, distance: 292.5, latitude: 32.7471, longitude: 74.8683, image: '/placeholder.svg' },
];

// --- HELPER COMPONENTS ---

const GlowingPin = ({ isSelected }: { isSelected: boolean }) => (
  <motion.div
    className={`absolute w-4 h-4 rounded-full bg-orange-400 border-2 border-white`}
    animate={{
      scale: isSelected ? [1.2, 1.5, 1.2] : [1, 1.2, 1],
      boxShadow: isSelected
        ? '0 0 12px 3px rgba(251, 146, 60, 0.7)'
        : '0 0 8px 2px rgba(251, 146, 60, 0.5)',
    }}
    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
  />
);

const UserMarker = () => (
    <div className="relative w-5 h-5">
        <div className="absolute inset-0 bg-blue-500 rounded-full animate-pulse-slow opacity-50"></div>
        <div className="relative w-full h-full bg-blue-500 rounded-full border-2 border-white"></div>
    </div>
);


const CollegeCard = ({ college, onCompare, isComparing }: { college: College, onCompare: (id: number) => void, isComparing: boolean }) => (
    <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-4 flex flex-col hover:border-white/30 transition-colors duration-300"
    >
        <div className="flex items-start justify-between">
            <h3 className="text-lg font-bold text-white mb-1">{college.name}</h3>
            <div className="flex items-center gap-2">
                <span className={`text-sm font-bold ${getNAACColor(college.naacGrade)}`}>{college.naacGrade}</span>
                <button onClick={() => onCompare(college.id)} className={`p-1.5 rounded-full transition-colors ${isComparing ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}>
                    {isComparing ? <X size={14} /> : <ArrowRight size={14} />}
                </button>
            </div>
        </div>
        <p className="text-xs text-white/50 flex items-center gap-1 mb-3">
            <MapPin size={12} /> {college.district} - {college.distance.toFixed(1)}km away
        </p>

        <div className="flex-grow space-y-3 text-sm">
            <div className="flex items-center justify-between text-white/90">
                <span className="flex items-center gap-2"><BookOpen size={14} className="text-blue-400"/> Courses</span>
                <span className="font-semibold">{college.coursesOffered.join(', ')}</span>
            </div>
            <div className="flex items-center justify-between text-white/90">
                <span className="flex items-center gap-2"><DollarSign size={14} className="text-green-400"/> Approx. Fees</span>
                <span className="font-semibold">₹{college.fees.toLocaleString()}/year</span>
            </div>
            <div className="flex items-center justify-between text-white/90">
                <span className="flex items-center gap-2"><Percent size={14} className="text-orange-400"/> Placements</span>
                <span className="font-semibold">{college.placementPercentage}%</span>
            </div>
        </div>
    </motion.div>
);

const ComparisonCard = ({ college, onRemove }: { college: College, onRemove: (id: number) => void }) => (
    <motion.div
        layoutId={`compare-${college.id}`}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-4 w-full flex-shrink-0"
    >
        <div className="flex items-start justify-between mb-3">
            <div>
                <h3 className="text-xl font-bold text-white">{college.name}</h3>
                <p className="text-xs text-white/60 flex items-center gap-1">
                    <MapPin size={12} /> {college.district}
                </p>
            </div>
            <button onClick={() => onRemove(college.id)} className="p-1.5 rounded-full bg-white/10 text-white/70 hover:bg-white/20">
                <X size={16} />
            </button>
        </div>

        <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between text-white/90 p-2 rounded-lg bg-black/10">
                <span className="flex items-center gap-2 font-semibold"><Star size={14} className="text-yellow-400"/> NAAC Grade</span>
                <span className={`font-bold text-lg ${getNAACColor(college.naacGrade)}`}>{college.naacGrade}</span>
            </div>
            <div className="flex items-center justify-between text-white/90 p-2 rounded-lg bg-black/10">
                <span className="flex items-center gap-2 font-semibold"><BookOpen size={14} className="text-blue-400"/> Courses</span>
                <span className="font-semibold text-right">{college.coursesOffered.join(', ')}</span>
            </div>
            <div className="flex items-center justify-between text-white/90 p-2 rounded-lg bg-black/10">
                <span className="flex items-center gap-2 font-semibold"><DollarSign size={14} className="text-green-400"/> Approx. Fees</span>
                <span className="font-semibold">₹{college.fees.toLocaleString()}/year</span>
            </div>
            <div className="flex items-center justify-between text-white/90 p-2 rounded-lg bg-black/10">
                <span className="flex items-center gap-2 font-semibold"><Percent size={14} className="text-orange-400"/> Placements</span>
                <span className="font-semibold">{college.placementPercentage}%</span>
            </div>
            <div className="flex items-center justify-between text-white/90 p-2 rounded-lg bg-black/10">
                <span className="flex items-center gap-2 font-semibold"><Map size={14} className="text-purple-400"/> Distance</span>
                <span className="font-semibold">{college.distance.toFixed(1)} km</span>
            </div>
        </div>
    </motion.div>
);


// --- UTILITY FUNCTIONS ---

const getNAACColor = (grade: string) => {
    if (grade.startsWith('A')) return 'text-green-400';
    if (grade.startsWith('B')) return 'text-blue-400';
    if (grade.startsWith('C')) return 'text-orange-400';
    return 'text-gray-400';
};


// --- MAIN COMPONENT ---

export function CollegeLocator() {
  const [colleges] = useState<College[]>(mockColleges);
  const [userLocation] = useState({ latitude: 34.08, longitude: 74.80 }); // Mock user location in Srinagar
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCollege, setSelectedCollege] = useState<number | null>(null);
  const [compareList, setCompareList] = useState<number[]>([]);

  const filteredColleges = useMemo(() =>
    colleges
      .filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => a.distance - b.distance),
    [colleges, searchTerm]
  );
  
  const comparisonColleges = useMemo(() =>
    compareList.map(id => colleges.find(c => c.id === id)).filter(Boolean) as College[],
    [compareList, colleges]
  );

  const handleCompareToggle = (id: number) => {
    setCompareList(prev =>
      prev.includes(id) ? prev.filter(cid => cid !== id) : [...prev, id]
    );
  };
  
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col lg:flex-row font-sans overflow-hidden">
        {/* --- LEFT PANEL: MAP --- */}
        <div className="relative w-full lg:w-1/2 h-64 lg:h-screen">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900">
                {/* This would be a real map component like Mapbox or Google Maps */}
                <div className="w-full h-full opacity-30" style={{ backgroundImage: 'url("https://www.google.com/maps/vt/data=RfCSdfNZ0LFPrHSm0ubl3-SgY3_pB-I_2oB_1lHj_5vQ9w4L1sM7Tca8gfwYpB1sT8-2e_dM-g")', backgroundSize: 'cover' }}></div>
            </div>
            
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full p-4 relative">
                    {/* User's Location */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        style={{
                            position: 'absolute',
                            left: `${(userLocation.longitude - 74.3) / (75.2 - 74.3) * 100}%`,
                            top: `${(34.2 - userLocation.latitude) / (34.2 - 33.7) * 100}%`,
                            transform: 'translate(-50%, -50%)',
                        }}
                    >
                        <UserMarker />
                    </motion.div>

                    {/* College Pins */}
                    {colleges.map(college => (
                        <motion.div
                            key={college.id}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.2 + college.id * 0.1 }}
                            style={{
                                position: 'absolute',
                                left: `${(college.longitude - 74.3) / (75.2 - 74.3) * 100}%`,
                                top: `${(34.2 - college.latitude) / (34.2 - 33.7) * 100}%`,
                                transform: 'translate(-50%, -50%)',
                            }}
                            onMouseEnter={() => setSelectedCollege(college.id)}
                            onMouseLeave={() => setSelectedCollege(null)}
                            className="cursor-pointer"
                        >
                            <GlowingPin isSelected={selectedCollege === college.id || compareList.includes(college.id)} />
                        </motion.div>
                    ))}
                </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4 bg-black/30 backdrop-blur-md p-3 rounded-xl border border-white/10">
                <p className="text-center text-sm text-white/80">
                    <MapPin size={14} className="inline mr-2" /> Live map showing colleges near you. Hover over pins for details.
                </p>
            </div>
        </div>

        {/* --- RIGHT PANEL: CONTENT --- */}
        <div className="w-full lg:w-1/2 flex flex-col">
            <div className="p-6 flex-shrink-0">
                <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-2"><School size={30} className="text-blue-400"/>College Comparator</h1>
                <p className="text-white/60">Find and compare government colleges in J&K.</p>
                
                <div className="relative mt-6">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                    <input
                        type="text"
                        placeholder="Search for a college..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-black/20 border border-white/10 rounded-full py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                </div>
            </div>

            <div className="flex-grow overflow-y-auto p-6 pt-0">
                <AnimatePresence>
                    {comparisonColleges.length > 0 && (
                        <motion.div layout className="mb-8">
                            <h2 className="text-xl font-bold text-white mb-4">Comparison ({comparisonColleges.length}/3)</h2>
                            <div className="flex flex-col md:flex-row gap-4">
                                {comparisonColleges.map(college => (
                                    <ComparisonCard key={college.id} college={college} onRemove={handleCompareToggle} />
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.div layout>
                    <h2 className="text-xl font-bold text-white mb-4">Nearby Colleges</h2>
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                        <AnimatePresence>
                            {filteredColleges.map(college => (
                                <CollegeCard 
                                    key={college.id} 
                                    college={college} 
                                    onCompare={handleCompareToggle}
                                    isComparing={compareList.includes(college.id)}
                                />
                            ))}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
        </div>
    </div>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { Book, GraduationCap, Microscope, Laptop, Building, School, LucideIcon } from 'lucide-react';
import { useIsMobile } from '../../components/ui/use-mobile';

// Type definitions for our data structures
type Position = { x: number; y: number };

type JourneyNode = {
  id: string;
  label: string;
  icon: LucideIcon;
  position: Position;
  mobilePosition: Position;
};

type JourneyPath = {
  from: string;
  to: string;
  color: 'blue' | 'green' | 'orange';
};

type JourneyData = {
  nodes: JourneyNode[];
  paths: JourneyPath[];
};

const journeyData: JourneyData = {
  nodes: [
    { id: '10th', label: '10th Grade', icon: School, position: { x: 50, y: 300 }, mobilePosition: { x: 150, y: 50 } },
    { id: '12th', label: '12th Science', icon: Book, position: { x: 250, y: 300 }, mobilePosition: { x: 150, y: 150 } },
    { id: 'bsc', label: 'B.Sc Physics', icon: GraduationCap, position: { x: 450, y: 300 }, mobilePosition: { x: 150, y: 250 } },
    { id: 'msc', label: 'M.Sc Physics', icon: GraduationCap, position: { x: 650, y: 150 }, mobilePosition: { x: 50, y: 350 } },
    { id: 'research', label: 'Research Scientist', icon: Microscope, position: { x: 850, y: 150 }, mobilePosition: { x: 50, y: 450 } },
    { id: 'data', label: 'Data Analyst', icon: Laptop, position: { x: 650, y: 450 }, mobilePosition: { x: 250, y: 350 } },
    { id: 'pm', label: 'Product Manager', icon: Building, position: { x: 850, y: 450 }, mobilePosition: { x: 250, y: 450 } },
  ],
  paths: [
    { from: '10th', to: '12th', color: 'blue' },
    { from: '12th', to: 'bsc', color: 'blue' },
    { from: 'bsc', to: 'msc', color: 'green' },
    { from: 'msc', to: 'research', color: 'green' },
    { from: 'bsc', to: 'data', color: 'orange' },
    { from: 'data', to: 'pm', color: 'orange' },
  ]
};

const nodeColors: Record<JourneyPath['color'], string> = {
  blue: 'bg-blue-900/50 border-blue-500 shadow-blue-500/50',
  green: 'bg-green-900/50 border-green-500 shadow-green-500/50',
  orange: 'bg-orange-900/50 border-orange-500 shadow-orange-500/50',
};

const pathColors: Record<JourneyPath['color'], string> = {
  blue: 'stroke-blue-500',
  green: 'stroke-green-500',
  orange: 'stroke-orange-500',
}

const Path = ({ d, color }: { d: string; color: JourneyPath['color'] }) => (
  <motion.path
    d={d}
    fill="none"
    className={`${pathColors[color]}`}
    strokeWidth="2"
    strokeLinecap="round"
    initial={{ pathLength: 0 }}
    animate={{ pathLength: 1 }}
    transition={{ duration: 1, ease: "easeInOut" }}
  />
);

export function CareerJourneyMap() {
  const isMobile = useIsMobile();
  const getNode = (id: string): JourneyNode | undefined => journeyData.nodes.find(n => n.id === id);

  const getPathD = (fromNode: JourneyNode, toNode: JourneyNode): string => {
    const fromPos = isMobile ? fromNode.mobilePosition : fromNode.position;
    const toPos = isMobile ? toNode.mobilePosition : toNode.position;
    
    if (isMobile) {
      if (fromPos.x === toPos.x) {
        return `M${fromPos.x},${fromPos.y} V ${toPos.y}`;
      }
      return `M${fromPos.x},${fromPos.y} C ${fromPos.x},${fromPos.y + 40} ${toPos.x},${toPos.y - 40} ${toPos.x},${toPos.y}`;
    }
    
    return `M${fromPos.x},${fromPos.y} C ${fromPos.x + 100},${fromPos.y} ${toPos.x - 100},${toPos.y} ${toPos.x},${toPos.y}`;
  }

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center p-4 md:p-8 font-sans">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl md:text-4xl font-bold mb-4 text-center"
      >
        Your Educational & Career Journey
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-md md:text-lg text-gray-400 mb-8 md:mb-12 text-center max-w-2xl"
      >
        Visualize your path from school to your dream career. This map is interactive!
      </motion.p>
      
      <div className="relative w-full max-w-5xl aspect-[16/10] md:aspect-[16/9] bg-black/20 rounded-xl border border-white/10 shadow-2xl">
        <svg width="100%" height="100%" viewBox={isMobile ? "0 0 300 500" : "0 0 1000 600"} preserveAspectRatio="xMidYMid meet" className="absolute inset-0">
          <defs>
            {(Object.keys(pathColors) as Array<keyof typeof pathColors>).map(color => (
              <filter key={color} id={`glow-${color}`}>
                <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            ))}
          </defs>
          <g>
            {journeyData.paths.map((path, i) => {
              const fromNode = getNode(path.from);
              const toNode = getNode(path.to);
              if (!fromNode || !toNode) return null; // Ensure nodes exist
              const d = getPathD(fromNode, toNode);
              return <g key={i} style={{ filter: `url(#glow-${path.color})` }}><Path d={d} color={path.color} /></g>
            })}
          </g>
        </svg>

        {journeyData.nodes.map((node, i) => {
          const Icon = node.icon;
          const color = journeyData.paths.find(p => p.to === node.id)?.color || 'blue';
          const position = isMobile ? node.mobilePosition : node.position;
          const nodeWidth = isMobile ? 130 : 180;
          const nodeHeight = isMobile ? 60 : 60;
          return (
            <motion.div
              key={node.id}
              className={`absolute flex items-center justify-center p-2 md:p-4 border rounded-xl backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:shadow-2xl cursor-pointer ${nodeColors[color]}`}
              style={{
                left: position.x - (nodeWidth / 2),
                top: position.y - (nodeHeight / 2),
                width: nodeWidth,
                height: nodeHeight
              }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Icon className="w-5 h-5 md:w-6 md:h-6 mr-2" />
              <span className="font-semibold text-xs md:text-sm">{node.label}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

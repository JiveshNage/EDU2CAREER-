import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  TrendingUp, 
  MapPin, 
  Award, 
  FileText, 
  Bell,
  Target,
  Users,
  BookOpen,
  Calendar,
  ChevronRight,
  Star,
  Network,
  User as UserIcon
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';

interface DashboardProps {
  quizResults: any;
}

export function Dashboard({ quizResults }: DashboardProps) {
  const { user } = useAuth();

  const quickActions = [
    {
      title: "Take Career Quiz",
      description: "Discover your interests & aptitude",
      icon: <Target className="w-6 h-6" />,
      link: "/quiz",
      color: "bg-blue-500",
      completed: !!quizResults
    },
    {
      title: "Career Journey Map",
      description: "Visualize your future career path",
      icon: <Network className="w-6 h-6" />,
      link: "/career-journey",
      color: "bg-indigo-500",
      completed: false
    },
    {
      title: "Find Colleges",
      description: "142 J&K Govt colleges",
      icon: <MapPin className="w-6 h-6" />,
      link: "/colleges",
      color: "bg-green-500",
      completed: false
    },
    {
      title: "Check Scholarships",
      description: "PMSSS, NSP & state schemes",
      icon: <Award className="w-6 h-6" />,
      link: "/scholarships",
      color: "bg-orange-500",
      completed: false
    },
    {
      title: "Build Resume",
      description: "Auto-generate professional resume",
      icon: <FileText className="w-6 h-6" />,
      link: "/resume",
      color: "bg-purple-500",
      completed: false
    },
    {
      title: "Track Applications",
      description: "Manage your college applications",
      icon: <Calendar className="w-6 h-6" />,
      link: "/applications",
      color: "bg-pink-500",
      completed: false
    }
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const profileCompletion = () => {
    const fields = [
      user?.user_metadata?.name,
      user?.email,
      user?.user_metadata?.phone,
      user?.user_metadata?.district,
      user?.user_metadata?.currentClass,
      user?.user_metadata?.stream
    ];
    const completed = fields.filter(field => field).length;
    return Math.round((completed / fields.length) * 100);
  };
  
  const completionPercentage = profileCompletion();

  return (
    <div className="p-4 md:p-6 space-y-6 bg-gray-50/50 min-h-screen">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6 md:mb-8"
      >
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            {getGreeting()}, {user?.user_metadata?.name?.split(' ')[0] || 'Student'}! 👋
          </h1>
          <p className="text-gray-500 mt-1 text-sm md:text-base">
            Let's conquer your career goals today.
          </p>
        </div>
        <Link to="/profile">
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xl md:text-2xl font-bold shadow-lg cursor-pointer transform hover:scale-110 transition-transform">
            {user?.user_metadata?.name ? user.user_metadata.name.charAt(0).toUpperCase() : <UserIcon />}
          </div>
        </Link>
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left column */}
        <div className="lg:col-span-1 space-y-6">
          {/* Profile Completion */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
                <CardTitle className="flex items-center justify-between text-md md:text-lg">
                  <span>Profile Completion</span>
                  <Badge className={`${completionPercentage === 100 ? 'bg-green-500' : 'bg-blue-500'} text-white`}>
                    {completionPercentage}%
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <Progress value={completionPercentage} />
                {completionPercentage < 100 && (
                  <Link to="/profile">
                    <Button variant="outline" size="sm" className="w-full">
                      Complete Profile <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Career Recommendations */}
          {quizResults && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card className="shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-md md:text-lg">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    <span>Top Recommendations</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {quizResults.topCareerPaths?.slice(0, 3).map((career: any, index: number) => (
                    <div key={index} className="p-3 bg-gray-100/60 rounded-lg">
                      <h4 className="font-semibold text-gray-700 text-sm">{career.title}</h4>
                    </div>
                  )) || <p className="text-gray-500 text-sm">Take the quiz to get recommendations!</p>}
                  <Link to="/quiz-results">
                    <Button variant="secondary" size="sm" className="w-full mt-2">
                      View All Recommendations
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>

        {/* Right column: Quick Actions */}
        <div className="lg:col-span-2">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <h2 className="text-xl font-semibold mb-4 text-gray-700">Quick Actions</h2>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {quickActions.map((action, index) => (
                <motion.div key={index} whileHover={{ y: -4, scale: 1.03 }} className="h-full">
                  <Link to={action.link} className="block h-full">
                    <Card className="relative overflow-hidden h-full transition-all duration-300 hover:shadow-xl group">
                      <CardContent className="p-4 md:p-5 flex flex-col justify-between h-full">
                        <div>
                          <div className={`p-3 inline-block rounded-lg ${action.color} text-white shadow-md mb-3`}>
                            {action.icon}
                          </div>
                           {action.completed && (
                              <Badge variant="default" className="absolute top-3 right-3 bg-green-100 text-green-800 border-green-300">Done</Badge>
                            )}
                          <h3 className="font-semibold text-sm md:text-md mb-1 text-gray-800">{action.title}</h3>
                        </div>
                        <div className="flex items-center text-blue-600 text-sm mt-3 font-medium transition-transform group-hover:translate-x-1">
                          <span>{action.completed ? 'View' : 'Start'}</span>
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

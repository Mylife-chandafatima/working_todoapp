'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { 
  Shield, 
  Smartphone,
  ArrowRight,
  BarChart3,
  Calendar,
  Target,
  Heart,
  Rocket,
  BookOpen,
  Library,
  Sun,
  Moon,
  Quote,
  ChevronDown,
  Users,
  MessageSquare,
  CheckCircle,
  Folder
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

// Inspirational Tips for Productivity (for landing page)
const productivityTips = [
  {
    tip: "Break large tasks into smaller, manageable chunks",
    translation: "Divide and conquer your to-do list",
    source: "Productivity Experts",
    author: "Time Management Wisdom"
  },
  {
    tip: "Prioritize tasks using the Eisenhower Matrix",
    translation: "Urgent vs Important - focus on what matters",
    source: "Task Management",
    author: "Dwight D. Eisenhower"
  },
  {
    tip: "Set realistic deadlines and stick to them",
    translation: "Consistency builds momentum",
    source: "Project Management",
    author: "Professional Organizers"
  },
  {
    tip: "Review your tasks daily and adjust priorities",
    translation: "Flexibility leads to success",
    source: "Daily Planning",
    author: "Productivity Coaches"
  },
  {
    tip: "Celebrate small wins to maintain motivation",
    translation: "Progress is progress, no matter how small",
    source: "Motivation",
    author: "Success Psychology"
  },
  {
    tip: "Focus on one task at a time for maximum efficiency",
    translation: "Multitasking reduces productivity",
    source: "Focus Techniques",
    author: "Cognitive Science"
  }
];

// All tips moved to separate pages - this will be used in /tips page

export default function HomePage() {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [darkMode, setDarkMode] = useState(false);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [libraryDropdownOpen, setLibraryDropdownOpen] = useState(false);
  // Show all tips on landing page (5-6 tips)
  const displayedTips = productivityTips;

  // Auto-change tips every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTipIndex((prevIndex) => (prevIndex + 1) % displayedTips.length);
    }, 5000); // Change tip every 5 seconds

    return () => clearInterval(interval);
  }, [displayedTips.length]);

  useEffect(() => {
    // Initialize theme
    if (typeof window !== 'undefined') {
      const theme = localStorage.getItem('theme');
      const isDark = theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
      setDarkMode(isDark);
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }, []);


  const toggleTheme = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  useEffect(() => {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            setVisibleSections((prev) => new Set(prev).add(sectionId));
          }
        });
      },
      { 
        threshold: 0.15,
        rootMargin: '-50px 0px -50px 0px'
      }
    );

    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      const sections = document.querySelectorAll('section[id]');
      sections.forEach((section) => {
        if (section.id) {
          observer.observe(section);
        }
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      const sections = document.querySelectorAll('section[id]');
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm border-b border-slate-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-300 to-purple-400 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <img 
                  src="/image.png" 
                  alt="TaskFlow" 
                  className="relative w-10 h-10 object-contain bg-transparent transform group-hover:scale-110 transition-transform" 
                />
            </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-purple-500 bg-clip-text text-transparent font-playfair underline-gradient">
                TaskFlow
              </span>
            </Link>
            
            {/* Center Navigation Links */}
            <div className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
              <Link
                href="#features"
                className="text-sm font-semibold text-slate-700 hover:text-purple-400 dark:text-slate-200 dark:hover:text-purple-300 transition-colors relative group"
              >
                Features
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-400 dark:bg-purple-300 group-hover:w-full transition-all duration-300"></span>
              </Link>
              {/* Tasks Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setLibraryDropdownOpen(true)}
                onMouseLeave={() => setLibraryDropdownOpen(false)}
              >
                <button className="text-sm font-semibold text-slate-700 hover:text-purple-400 dark:text-slate-200 dark:hover:text-purple-300 transition-colors relative group flex items-center gap-1">
                  Tasks
                  <ChevronDown className={`w-4 h-4 transition-transform ${libraryDropdownOpen ? 'rotate-180' : ''}`} />
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-400 dark:bg-purple-300 group-hover:w-full transition-all duration-300"></span>
                </button>
                {libraryDropdownOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-48 bg-white dark:bg-zinc-900 rounded-lg shadow-xl border border-slate-200 dark:border-zinc-800 py-2 z-50">
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white dark:bg-zinc-900 border-l border-t border-slate-200 dark:border-zinc-800 rotate-45"></div>
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-purple-950/20 transition-colors relative z-10"
                      onClick={() => setLibraryDropdownOpen(false)}
                    >
                      <Target className="w-4 h-4 text-purple-400" />
                      Dashboard
                    </Link>
                    <Link
                      href="/tasks"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-purple-950/20 transition-colors relative z-10"
                      onClick={() => setLibraryDropdownOpen(false)}
                    >
                      <CheckCircle className="w-4 h-4 text-purple-400" />
                      My Tasks
                    </Link>
                    <Link
                      href="/projects"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-purple-950/20 transition-colors relative z-10"
                      onClick={() => setLibraryDropdownOpen(false)}
                    >
                      <Folder className="w-4 h-4 text-purple-400" />
                      Projects
                    </Link>
                  </div>
                )}
              </div>
              <Link
                href="#about"
                className="text-sm font-semibold text-slate-700 hover:text-purple-400 dark:text-slate-200 dark:hover:text-purple-300 transition-colors relative group"
              >
                About
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-400 dark:bg-purple-300 group-hover:w-full transition-all duration-300"></span>
              </Link>
            </div>
            
            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
                aria-label="Toggle theme"
              >
                {darkMode ? <Sun className="w-5 h-5 text-slate-700 dark:text-slate-300" /> : <Moon className="w-5 h-5 text-slate-700 dark:text-slate-300" />}
              </button>
              <Link href="/signin">
                <Button 
                  variant="ghost"
                  className="text-sm font-semibold text-slate-700 hover:text-purple-400 dark:text-slate-200 dark:hover:text-purple-300 hidden sm:block"
                >
                  Sign In
                </Button>
              </Link>
              <Link href="/signin">
                <Button className="bg-gradient-to-r from-purple-400 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white shadow-lg">
                Get Started
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Animated Background - Pastel Purple */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-purple-100/50 to-purple-50 dark:from-zinc-900 dark:via-purple-950/30 dark:to-zinc-950"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-200/60 dark:bg-purple-900/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-200/50 dark:bg-purple-900/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-200/40 dark:bg-purple-900/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm rounded-full border border-slate-200 dark:border-zinc-800 mb-8 shadow-lg animate-scale-in">
                <Target className="w-4 h-4 text-purple-400 dark:text-purple-300 animate-pulse" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Your Productivity Companion & Task Manager
                </span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight mb-6 animate-fade-in-up animate-delay-100 font-playfair">
                Organize Your Tasks,
                <span className="block bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600 bg-clip-text text-transparent mt-2 underline-gradient">
                  Boost Your Productivity
                </span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-slate-600 dark:text-slate-400 mb-8 leading-relaxed animate-fade-in-up animate-delay-200">
                Manage your tasks with{' '}
                <span className="font-semibold text-slate-900 dark:text-white underline-purple">beautiful simplicity</span>.
                Track progress, organize projects, and never lose sight of your goals.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12 animate-fade-in-up animate-delay-300">
                <Link href="/signin">
                  <Button 
                    size="lg"
                    className="bg-gradient-to-r from-purple-400 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white shadow-xl hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 transition-all text-lg px-8 py-6"
                  >
                    Start Productivity Journey
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="#features">
                  <Button 
                    size="lg"
                    variant="outline"
                    className="px-8 py-6 text-lg font-semibold text-slate-700 dark:text-slate-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all border-purple-200 dark:border-purple-800 hover:border-purple-300 dark:hover:border-purple-500"
                  >
                    Learn More
                  </Button>
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 animate-fade-in-up animate-delay-400">
                <div className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm rounded-xl p-4 border border-slate-200 dark:border-zinc-800 shadow-lg transform hover:scale-105 transition-transform">
                  <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-400 to-purple-500 bg-clip-text text-transparent">98%</div>
                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">Tasks Completed</div>
                </div>
                <div className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm rounded-xl p-4 border border-slate-200 dark:border-zinc-800 shadow-lg transform hover:scale-105 transition-transform">
                  <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-400 to-purple-500 bg-clip-text text-transparent">24</div>
                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">Pending Tasks</div>
                </div>
                <div className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm rounded-xl p-4 border border-slate-200 dark:border-zinc-800 shadow-lg transform hover:scale-105 transition-transform">
                  <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-400 to-purple-500 bg-clip-text text-transparent">5</div>
                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">Active Projects</div>
                </div>
              </div>
            </div>

            {/* Right Visual - Task Card */}
            <div className="relative hidden lg:block animate-fade-in-right animate-delay-200">
              <div className="relative animate-float">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-300/20 to-purple-400/20 rounded-2xl blur-xl"></div>
                
                {/* Task Card */}
                <div className="relative bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-slate-200 dark:border-zinc-800 shadow-2xl backdrop-blur-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Today's Priority</h3>
                    <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs rounded-full">
                      High Priority
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 w-5 h-5 rounded border border-slate-300 dark:border-zinc-700 flex items-center justify-center">
                        <div className="w-3 h-3 bg-purple-400 rounded"></div>
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">Complete project proposal</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Due: Today, 5:00 PM</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="mt-1 w-5 h-5 rounded border border-slate-300 dark:border-zinc-700 flex items-center justify-center">
                        
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">Team meeting preparation</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Due: Tomorrow, 9:00 AM</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="mt-1 w-5 h-5 rounded border border-slate-300 dark:border-zinc-700 flex items-center justify-center">
                        
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">Review quarterly reports</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Due: Friday, 11:00 AM</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-slate-200 dark:border-zinc-800">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Progress</span>
                      <span className="text-sm font-medium text-slate-900 dark:text-white">67%</span>
                    </div>
                    <div className="mt-2 w-full bg-slate-200 dark:bg-zinc-800 rounded-full h-2">
                      <div className="bg-gradient-to-r from-purple-400 to-purple-500 h-2 rounded-full w-2/3"></div>
                    </div>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-purple-400/20 dark:bg-purple-500/20 rounded-full blur-md animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-purple-300/10 dark:bg-purple-600/10 rounded-full blur-lg animate-pulse" style={{ animationDelay: '1s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 sm:py-32 bg-white dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4 font-playfair">
              Powerful Task Management
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              Everything you need to organize your work and boost productivity
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className={`p-6 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 backdrop-blur-sm transition-all duration-500 ${
              visibleSections.has('features') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Task Tracking</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Easily create, assign, and track tasks with real-time updates and progress indicators.
              </p>
            </div>
            
            {/* Feature 2 */}
            <div className={`p-6 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 backdrop-blur-sm transition-all duration-500 delay-100 ${
              visibleSections.has('features') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Calendar Integration</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Sync your tasks with your calendar for better time management and scheduling.
              </p>
            </div>
            
            {/* Feature 3 */}
            <div className={`p-6 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 backdrop-blur-sm transition-all duration-500 delay-200 ${
              visibleSections.has('features') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Productivity Analytics</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Gain insights into your productivity patterns and optimize your workflow.
              </p>
            </div>
            
            {/* Feature 4 */}
            <div className={`p-6 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 backdrop-blur-sm transition-all duration-500 ${
              visibleSections.has('features') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Secure & Private</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Your tasks and data are encrypted and stored securely with end-to-end protection.
              </p>
            </div>
            
            {/* Feature 5 */}
            <div className={`p-6 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 backdrop-blur-sm transition-all duration-500 delay-100 ${
              visibleSections.has('features') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Mobile Friendly</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Access and manage your tasks from anywhere with our responsive mobile interface.
              </p>
            </div>
            
            {/* Feature 6 */}
            <div className={`p-6 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 backdrop-blur-sm transition-all duration-500 delay-200 ${
              visibleSections.has('features') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Team Collaboration</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Collaborate seamlessly with your team members on shared projects and tasks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cards Section */}
      <section className="py-20 sm:py-32 bg-slate-50 dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4 font-playfair">
              Everything You Need
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              Comprehensive tools to manage your tasks and projects efficiently
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Dashboard Card */}
            <div className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-400 to-purple-500 p-6 text-white transition-all duration-500 ${
              visibleSections.has('cards') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Dashboard</h3>
                <p className="text-purple-100 mb-4">
                  Overview of your tasks, projects, and productivity metrics
                </p>
                <div className="flex items-center text-sm font-medium">
                  <span>View Overview</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </div>
            </div>
            
            {/* My Tasks Card */}
            <div className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-400 to-blue-500 p-6 text-white transition-all duration-500 delay-100 ${
              visibleSections.has('cards') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">My Tasks</h3>
                <p className="text-blue-100 mb-4">
                  Manage your personal tasks with priority levels and due dates
                </p>
                <div className="flex items-center text-sm font-medium">
                  <span>Manage Tasks</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </div>
            </div>
            
            {/* Project Overview Card */}
            <div className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-400 to-green-500 p-6 text-white transition-all duration-500 delay-200 ${
              visibleSections.has('cards') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                  <Folder className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Projects</h3>
                <p className="text-green-100 mb-4">
                  Organize tasks into projects and track team progress
                </p>
                <div className="flex items-center text-sm font-medium">
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </div>
            </div>
            
            {/* Insights Card */}
            <div className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-400 to-orange-500 p-6 text-white transition-all duration-500 delay-300 ${
              visibleSections.has('cards') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                  <Rocket className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Insights</h3>
                <p className="text-orange-100 mb-4">
                  Detailed analytics and productivity reports
                </p>
                <div className="flex items-center text-sm font-medium">
                  <span>View Insights</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-20 sm:py-32 bg-white dark:bg-zinc-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4 font-playfair">
              Productivity Tips
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Expert advice to maximize your efficiency
            </p>
          </div>
          
          <div className="relative h-64 overflow-hidden rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 dark:from-zinc-900 dark:to-zinc-950 border border-slate-200 dark:border-zinc-800 p-8 flex items-center justify-center">
            <div className="text-center max-w-2xl">
              <Quote className="w-8 h-8 text-purple-400 mx-auto mb-4" />
              <blockquote className="text-2xl font-medium text-slate-900 dark:text-white mb-4 transition-opacity duration-500">
                "{displayedTips[currentTipIndex].tip}"
              </blockquote>
              <cite className="text-slate-600 dark:text-slate-400 italic">
                — {displayedTips[currentTipIndex].author}
              </cite>
            </div>
            
            {/* Navigation dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
              {displayedTips.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTipIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTipIndex ? 'bg-purple-400' : 'bg-slate-300 dark:bg-zinc-700'
                  }`}
                  aria-label={`Go to tip ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-zinc-900 dark:to-zinc-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-6 font-playfair">
              Ready to Boost Your Productivity?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
              Join thousands of users who have transformed their task management and increased their productivity with TaskFlow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-purple-400 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white shadow-xl hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 transition-all text-lg px-8 py-6"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/demo">
                <Button 
                  size="lg"
                  variant="outline"
                  className="px-8 py-6 text-lg font-semibold text-slate-700 dark:text-slate-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all border-purple-200 dark:border-purple-800 hover:border-purple-300 dark:hover:border-purple-500"
                >
                  Watch Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <img 
                src="/image.png" 
                alt="TaskFlow" 
                className="w-8 h-8 object-contain" 
              />
              <span className="text-xl font-bold text-white">TaskFlow</span>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm">
                © 2025 TaskFlow. All rights reserved.
              </p>
              <p className="text-xs mt-1">
                Your productivity companion for managing tasks efficiently
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
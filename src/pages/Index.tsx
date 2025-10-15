import { Button } from "@/components/ui/button";
import { FeatureCard } from "@/components/FeatureCard";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { 
  Brain, 
  Zap, 
  Target, 
  Users, 
  ArrowRight,
  Upload,
  MessageSquare,
  BarChart3,
  Video,
  Linkedin,
  LogIn,
  UserPlus
} from "lucide-react";

// Import images
import heroImage from "@/assets/hero-ai-interview.jpg";
import cvOptimizationImage from "@/assets/cv-optimization.jpg";
import interviewCoachingImage from "@/assets/interview-coaching.jpg";
import cvAnalysisImage from "@/assets/cv-analysis.jpg";
import interviewSimulationImage from "@/assets/interview-simulation.jpg";
import linkedinAgentImage from "@/assets/linkedin-agent.jpg";

const Index = () => {
  const navigate = useNavigate();
  
  const handleCtaClick = (feature: string) => {
    console.log(`CTA clicked for: ${feature}`);
    
    // Navigate to specific pages based on feature
    if (feature === "CV Building & Optimization") {
      navigate("/cv-upload");
    } else {
      // Add other feature navigation logic here
      console.log(`Feature "${feature}" clicked - add navigation logic`);
    }
  };

  const features = [
    {
      title: "CV Building & Optimization",
      description: "Transform your resume with AI-powered optimization that ensures ATS compatibility and maximizes your job match potential.",
      image: cvOptimizationImage,
      logicFlow: [
        "User uploads CV → AI extracts skills/experience",
        "Compares with job description requirements", 
        "Suggests improvements and missing keywords",
        "User accepts/edits → Optimized CV generated"
      ],
      promptExample: `You are an AI CV Optimization Assistant. 

Input: {CV_text} + {Job_description}

Task: Extract skills and experiences, match against the job, suggest missing keywords, rewrite bullet points with action verbs, ensure ATS-friendly formatting. 

Output: Optimized CV draft with improvement suggestions.`,
      ctaText: "Upload Your CV",
      icon: Upload
    },
    {
      title: "Interview Practice & Coaching",
      description: "Practice with our AI coach that provides real-time feedback on your voice, tone, and confidence during mock interviews.",
      image: interviewCoachingImage,
      logicFlow: [
        "AI generates job-specific interview questions",
        "User answers via voice or text input",
        "AI analyzes clarity, tone, and STAR method usage",
        "Provides structured feedback + improved responses"
      ],
      promptExample: `You are an AI Interview Coach. 

Input: Candidate's spoken/text answer + Job Role

Task: Analyze clarity, tone, and relevance. Score performance 1–10. Suggest improved STAR-structured response. 

Output: Feedback + Better Answer with specific improvements.`,
      ctaText: "Start Interview Practice",
      icon: MessageSquare
    },
    {
      title: "AI-Powered CV Analysis",
      description: "Get deep insights into your CV with advanced NLP analysis that identifies strengths, weaknesses, and missing skills.",
      image: cvAnalysisImage,
      logicFlow: [
        "CV uploaded → AI parsing with NLP/LLM",
        "Categorizes skills, education, and experience",
        "Compares with industry and job standards",
        "Generates actionable insights dashboard"
      ],
      promptExample: `You are an AI CV Analyst. 

Input: {CV_text}

Task: Extract Education, Skills, Experience. Identify industry keywords, highlight strong vs weak areas, suggest top 5 matching roles. 

Output: JSON with Strengths, Weaknesses, Missing Skills, Suggested Roles.`,
      ctaText: "Analyze My CV",
      icon: BarChart3
    },
    {
      title: "Real-Time Interview Simulation",
      description: "Experience realistic interview scenarios with our human-like AI interviewer that adapts to your responses.",
      image: interviewSimulationImage,
      logicFlow: [
        "AI asks job-relevant opening question",
        "User answers → AI analyzes response quality",
        "Generates logical follow-up questions",
        "Continues for 5 rounds → Final performance report"
      ],
      promptExample: `You are an AI Interviewer. 

Context: {Job_role}

Task: Ask a question, listen to candidate's response, generate logical follow-up, continue 5 rounds, then provide feedback report. 

Output: Conversation Flow + Performance Analysis (strengths, weaknesses, improvement tips).`,
      ctaText: "Try Live Interview",
      icon: Video
    },
    {
      title: "LinkedIn AI Agent",
      description: "Never miss the perfect opportunity. Our AI monitors LinkedIn jobs 24/7 and matches them to your profile.",
      image: linkedinAgentImage,
      logicFlow: [
        "AI scrapes LinkedIn jobs in real-time",
        "Extracts required skills from job posts",
        "Compares with your CV profile data",
        "Generates match score → Notifies if >70%"
      ],
      promptExample: `You are an AI Job Matching Agent. 

Input: {User_CV_Profile} + {LinkedIn_Job_Post}

Task: Extract required skills, compare with user CV, generate match score (0–100%), notify if >70%, recommend improvements. 

Output: Job Title + Match Score + Missing Skills + Recommendation.`,
      ctaText: "Get Job Matches",
      icon: Linkedin
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden gradient-hero">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 opacity-50" />
        
        {/* Authentication Buttons */}
        <div className="absolute top-6 right-6 z-10">
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => navigate("/login")}
              className="bg-background/80 backdrop-blur-sm border-border/50 hover:bg-background/90"
            >
              <LogIn className="w-4 h-4 mr-2" />
              Login
            </Button>
            <Button 
              variant="default" 
              size="sm"
              onClick={() => navigate("/signup")}
              className="bg-primary hover:bg-primary/90"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Sign Up
            </Button>
          </div>
        </div>
        
        <div className="container mx-auto max-w-6xl relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="space-y-4">
                <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                  <Brain className="w-3 h-3 mr-2" />
                  Next-Gen AI Platform
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  Master Your 
                  <span className="text-primary block">Interview Game</span>
                  with AI
                </h1>
                <p className="text-xl text-foreground-muted max-w-lg">
                  Transform your career with our comprehensive AI-powered interview assistant. 
                  From CV optimization to real-time coaching.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  variant="hero" 
                  size="lg" 
                  onClick={() => handleCtaClick('get-started')}
                  className="group"
                >
                  Get Started Free
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => handleCtaClick('watch-demo')}
                >
                  Watch Demo
                </Button>
              </div>

              <div className="flex items-center gap-8 text-sm text-foreground-muted">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-accent" />
                  <span>ATS Optimized</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-accent" />
                  <span>Real-time AI</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-accent" />
                  <span>10k+ Users</span>
                </div>
              </div>
            </div>
            
            <div className="relative animate-float">
              <img 
                src={heroImage} 
                alt="AI Interview Assistant Platform"
                className="w-full h-auto rounded-2xl shadow-card-custom glow-primary"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent rounded-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-4 mb-16 animate-fade-in-up">
            <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
              <Zap className="w-3 h-3 mr-2" />
              AI-Powered Features
            </Badge>
            <h2 className="text-4xl font-bold">
              Five Game-Changing
              <span className="text-primary block">AI Features</span>
            </h2>
            <p className="text-xl text-foreground-muted max-w-2xl mx-auto">
              Each feature is powered by advanced AI with transparent prompt engineering
            </p>
          </div>

          <div className="space-y-24">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                title={feature.title}
                description={feature.description}
                image={feature.image}
                logicFlow={feature.logicFlow}
                promptExample={feature.promptExample}
                ctaText={feature.ctaText}
                onCtaClick={() => handleCtaClick(feature.title)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 gradient-feature">
        <div className="container mx-auto max-w-4xl text-center">
          <Card className="bg-card/50 border-border-accent p-12 space-y-8 backdrop-blur-sm">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold">
                Ready to Transform Your
                <span className="text-primary block">Interview Success?</span>
              </h2>
              <p className="text-xl text-foreground-muted">
                Join thousands of professionals who've already mastered their interview game with AI
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="hero" 
                size="lg"
                onClick={() => handleCtaClick('start-free-trial')}
                className="group"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="accent" 
                size="lg"
                onClick={() => handleCtaClick('book-demo')}
              >
                Book a Demo
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;
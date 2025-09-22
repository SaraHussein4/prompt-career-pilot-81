import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";

interface FeatureCardProps {
  title: string;
  description: string;
  image: string;
  logicFlow: string[];
  promptExample: string;
  ctaText: string;
  onCtaClick: () => void;
}

export const FeatureCard = ({ 
  title, 
  description, 
  image, 
  logicFlow, 
  promptExample, 
  ctaText, 
  onCtaClick 
}: FeatureCardProps) => {
  return (
    <div className="grid lg:grid-cols-2 gap-8 items-center animate-fade-in-up">
      <div className="space-y-6">
        <div className="space-y-4">
          <Badge variant="secondary" className="bg-secondary/20 text-secondary-glow border-secondary/30">
            <Zap className="w-3 h-3 mr-2" />
            AI-Powered
          </Badge>
          <h3 className="text-3xl font-bold text-foreground">{title}</h3>
          <p className="text-lg text-foreground-muted">{description}</p>
        </div>
        
        <div className="space-y-4">
          <h4 className="text-xl font-semibold text-accent">How It Works</h4>
          <div className="space-y-2">
            {logicFlow.map((step, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold mt-0.5">
                  {index + 1}
                </div>
                <p className="text-foreground-muted">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <Card className="bg-muted/20 border-border-accent p-6 space-y-3">
          <h5 className="font-semibold text-accent flex items-center gap-2">
            <Zap className="w-4 h-4" />
            How Our AI Thinks
          </h5>
          <code className="text-sm text-foreground-muted block whitespace-pre-wrap bg-background/50 p-4 rounded-lg">
            {promptExample}
          </code>
        </Card>

        <Button variant="hero" size="lg" onClick={onCtaClick} className="group">
          {ctaText}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
      
      <div className="relative">
        <img 
          src={image} 
          alt={title}
          className="w-full h-auto rounded-xl shadow-card-custom hover-glow transition-smooth"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent rounded-xl" />
      </div>
    </div>
  );
};
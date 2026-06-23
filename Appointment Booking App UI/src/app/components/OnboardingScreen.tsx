import { useState } from "react";
import { Button } from "./ui/button";
import { Sparkles, Calendar, Clock, Check } from "lucide-react";

interface OnboardingScreenProps {
  onComplete: () => void;
}

const onboardingSlides = [
  {
    icon: Sparkles,
    title: "Welcome to Luxe Salon",
    description: "Your beauty and wellness destination. Book appointments with ease and enjoy premium services.",
    color: "text-pink-500"
  },
  {
    icon: Calendar,
    title: "Easy Scheduling",
    description: "Browse services, choose your preferred specialist, and pick a time that works for you.",
    color: "text-purple-500"
  },
  {
    icon: Clock,
    title: "Save Time",
    description: "No more phone calls or waiting. Book instantly and get reminders for your appointments.",
    color: "text-blue-500"
  }
];

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < onboardingSlides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const slide = onboardingSlides[currentSlide];
  const Icon = slide.icon;

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Skip Button */}
      <div className="flex justify-end p-6">
        {currentSlide < onboardingSlides.length - 1 && (
          <Button variant="ghost" onClick={handleSkip}>
            Skip
          </Button>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div className={`mb-8 ${slide.color}`}>
          <Icon className="w-24 h-24" strokeWidth={1.5} />
        </div>
        
        <h1 className="text-3xl font-bold mb-4 text-gray-900">
          {slide.title}
        </h1>
        
        <p className="text-lg text-gray-600 mb-12 max-w-sm">
          {slide.description}
        </p>
      </div>

      {/* Indicators & Button */}
      <div className="p-8">
        <div className="flex justify-center gap-2 mb-6">
          {onboardingSlides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide 
                  ? "w-8 bg-pink-500" 
                  : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>

        <Button 
          className="w-full h-14 text-lg rounded-full"
          onClick={handleNext}
        >
          {currentSlide === onboardingSlides.length - 1 ? "Get Started" : "Next"}
        </Button>
      </div>
    </div>
  );
}

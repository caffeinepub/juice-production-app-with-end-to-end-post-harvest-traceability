import { Sprout, Factory, Package } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function PublicTraceLoadingProgress() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % 3);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  const steps = [
    { icon: Sprout, label: 'Sourcing', color: 'text-chart-4' },
    { icon: Factory, label: 'Processing', color: 'text-chart-2' },
    { icon: Package, label: 'Final Product', color: 'text-primary' },
  ];

  return (
    <div className="flex flex-col items-center justify-center py-16 space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Loading Traceability Details</h2>
        <p className="text-muted-foreground">Gathering information from farm to final product...</p>
      </div>

      <div className="flex items-center gap-8">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === currentStep;
          const isPast = index < currentStep;

          return (
            <div key={step.label} className="flex flex-col items-center gap-3">
              <div
                className={`
                  relative flex items-center justify-center w-20 h-20 rounded-full border-4 transition-all duration-500
                  ${isActive ? `${step.color} border-current bg-current/10 scale-110` : ''}
                  ${isPast ? 'border-muted-foreground/30 text-muted-foreground' : ''}
                  ${!isActive && !isPast ? 'border-muted text-muted-foreground/50' : ''}
                `}
              >
                <Icon className={`h-8 w-8 ${isActive ? 'animate-pulse' : ''}`} />
                {isActive && (
                  <span className="absolute inset-0 rounded-full border-4 border-current animate-ping opacity-20" />
                )}
              </div>
              <span
                className={`
                  text-sm font-medium transition-colors duration-300
                  ${isActive ? step.color : 'text-muted-foreground'}
                `}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex gap-2 mt-4">
        {steps.map((_, index) => (
          <div
            key={index}
            className={`
              h-1.5 w-12 rounded-full transition-all duration-300
              ${index === currentStep ? 'bg-primary' : 'bg-muted'}
            `}
          />
        ))}
      </div>
    </div>
  );
}

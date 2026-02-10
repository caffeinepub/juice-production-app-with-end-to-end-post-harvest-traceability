import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ListOrdered } from 'lucide-react';
import { displayStepType } from '../../utils/stepType';
import type { TraceStep } from '../../backend';

interface OverallProcessSectionProps {
  traceSteps: TraceStep[] | null | undefined;
}

export default function OverallProcessSection({ traceSteps }: OverallProcessSectionProps) {
  if (!traceSteps || traceSteps.length === 0) {
    return (
      <Card className="border-2 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <ListOrdered className="h-5 w-5" />
            Overall Process
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            No process sequence available for this product lot.
          </p>
        </CardContent>
      </Card>
    );
  }

  // Sort by timestamp to ensure chronological order
  const sortedSteps = [...traceSteps].sort((a, b) => {
    const timeA = Number(a.timestamp);
    const timeB = Number(b.timestamp);
    return timeA - timeB;
  });

  return (
    <Card className="border-2 border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <ListOrdered className="h-5 w-5" />
          Overall Process
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap items-center gap-2">
          {sortedSteps.map((step, index) => (
            <div key={`${step.stepId}-${index}`} className="flex items-center gap-2">
              <Badge variant="secondary" className="text-sm font-medium">
                {displayStepType(step.stepType)}
              </Badge>
              {index < sortedSteps.length - 1 && (
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useState } from 'react';

interface ErrorStateProps {
  title?: string;
  message: string;
  details?: string;
  onRetry?: () => void;
}

export default function ErrorState({ title = 'Error', message, details, onRetry }: ErrorStateProps) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="py-8">
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>{title}</AlertTitle>
        <AlertDescription className="mt-2">
          <p>{message}</p>
          {details && (
            <Collapsible open={showDetails} onOpenChange={setShowDetails} className="mt-2">
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm" className="h-auto p-0 text-xs">
                  {showDetails ? 'Hide' : 'Show'} details
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-2">
                <pre className="rounded bg-destructive/10 p-2 text-xs">{details}</pre>
              </CollapsibleContent>
            </Collapsible>
          )}
        </AlertDescription>
      </Alert>
      {onRetry && (
        <Button onClick={onRetry} className="mt-4">
          Try Again
        </Button>
      )}
    </div>
  );
}

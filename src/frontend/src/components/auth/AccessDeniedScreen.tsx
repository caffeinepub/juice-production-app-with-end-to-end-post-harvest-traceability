import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

interface AccessDeniedScreenProps {
  message?: string;
  onRetry?: () => void;
}

export default function AccessDeniedScreen({ message, onRetry }: AccessDeniedScreenProps) {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Access Denied</AlertTitle>
          <AlertDescription>
            {message || 'You do not have permission to access this resource. Please sign in or contact an administrator.'}
          </AlertDescription>
        </Alert>
        {onRetry && (
          <Button onClick={onRetry} className="mt-4 w-full">
            Try Again
          </Button>
        )}
      </div>
    </div>
  );
}

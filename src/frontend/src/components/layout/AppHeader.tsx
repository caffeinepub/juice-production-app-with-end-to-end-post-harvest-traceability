import LoginButton from '../auth/LoginButton';
import { useGetCallerUserProfile } from '../../hooks/auth/useCallerUserProfile';
import { Leaf } from 'lucide-react';

interface AppHeaderProps {
  currentPage: string;
  onNavigate: (page: 'workflow' | 'lookup') => void;
}

export default function AppHeader({ currentPage, onNavigate }: AppHeaderProps) {
  const { data: userProfile } = useGetCallerUserProfile();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Leaf className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">JuiceTrace</h1>
              <p className="text-xs text-muted-foreground">Farm to Bottle Traceability</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => onNavigate('workflow')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                currentPage === 'workflow'
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
              }`}
            >
              Workflow
            </button>
            <button
              onClick={() => onNavigate('lookup')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                currentPage === 'lookup'
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
              }`}
            >
              Trace Lookup
            </button>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          {userProfile && (
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-foreground">{userProfile.name}</p>
              {userProfile.organization && (
                <p className="text-xs text-muted-foreground">{userProfile.organization}</p>
              )}
            </div>
          )}
          <LoginButton />
        </div>
      </div>
    </header>
  );
}

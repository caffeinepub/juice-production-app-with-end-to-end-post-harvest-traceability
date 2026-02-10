import { ReactNode } from 'react';
import AppHeader from './AppHeader';
import { SiFacebook, SiX, SiLinkedin } from 'react-icons/si';
import { Heart } from 'lucide-react';

interface AppLayoutProps {
  children: ReactNode;
  currentPage: string;
  onNavigate: (page: 'workflow' | 'lookup') => void;
}

export default function AppLayout({ children, currentPage, onNavigate }: AppLayoutProps) {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(window.location.hostname || 'juicetrace-app');

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader currentPage={currentPage} onNavigate={onNavigate} />
      <main className="flex-1 bg-background">{children}</main>
      <footer className="border-t border-border/40 bg-muted/30">
        <div className="container py-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="text-center md:text-left">
              <p className="text-sm text-muted-foreground">
                © {currentYear} JuiceTrace. All rights reserved.
              </p>
              <p className="mt-1 flex items-center justify-center gap-1 text-sm text-muted-foreground md:justify-start">
                Built with <Heart className="h-3 w-3 fill-red-500 text-red-500" /> using{' '}
                <a
                  href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground hover:underline"
                >
                  caffeine.ai
                </a>
              </p>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Facebook"
              >
                <SiFacebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-muted-foreground transition-colors hover:text-foreground"
                aria-label="X (Twitter)"
              >
                <SiX className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-muted-foreground transition-colors hover:text-foreground"
                aria-label="LinkedIn"
              >
                <SiLinkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

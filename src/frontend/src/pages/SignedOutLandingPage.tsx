import LoginButton from '../components/auth/LoginButton';
import { Leaf, CheckCircle } from 'lucide-react';

export default function SignedOutLandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border/40 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Leaf className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">JuiceTrace</h1>
              <p className="text-xs text-muted-foreground">Farm to Bottle Traceability</p>
            </div>
          </div>
          <LoginButton />
        </div>
      </header>

      <main className="flex-1">
        <section className="container py-12 md:py-24">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col justify-center space-y-6">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                  Complete Traceability from Harvest to Bottle
                </h2>
                <p className="text-lg text-muted-foreground">
                  Track every step of your juice production process. From the farm where fruit is harvested to the
                  final packaged product, maintain complete transparency and quality control.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Record Harvest Batches</p>
                    <p className="text-sm text-muted-foreground">
                      Track incoming fruit with timestamps and facility information
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Monitor Processing Steps</p>
                    <p className="text-sm text-muted-foreground">
                      Document washing, pressing, pasteurization, and bottling
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">Trace Final Products</p>
                    <p className="text-sm text-muted-foreground">
                      Look up any product lot and see its complete journey
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <LoginButton />
              </div>
            </div>

            <div className="flex items-center justify-center">
              <img
                src="/assets/generated/harvest-to-bottle-hero.dim_1600x900.png"
                alt="Harvest to bottle illustration"
                className="w-full max-w-lg rounded-lg shadow-lg"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/40 bg-muted/30">
        <div className="container py-6">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} JuiceTrace. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

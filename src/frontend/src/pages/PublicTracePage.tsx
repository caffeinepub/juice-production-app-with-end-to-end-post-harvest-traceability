import { usePublicTraceabilityDetails } from '../hooks/traceability/usePublicTraceabilityDetails';
import { useGetTraceChain } from '../hooks/traceability/useTraceChain';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import TraceChainView from '../components/trace/TraceChainView';
import OverallProcessSection from '../components/trace/OverallProcessSection';
import PublicTraceLoadingProgress from '../components/trace/PublicTraceLoadingProgress';
import { Package } from 'lucide-react';

interface PublicTracePageProps {
  lotId: string;
}

export default function PublicTracePage({ lotId }: PublicTracePageProps) {
  const { data: traceData, isLoading, error, refetch } = usePublicTraceabilityDetails(lotId);
  const { data: traceChain, isLoading: traceChainLoading } = useGetTraceChain(lotId);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <Package className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">Product Traceability</h1>
              <p className="text-sm text-muted-foreground">Lot ID: {lotId}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {isLoading && <PublicTraceLoadingProgress />}

        {error && (
          <ErrorState
            title="Failed to Load"
            message="Could not retrieve traceability details for this product lot."
            details={error.message}
            onRetry={refetch}
          />
        )}

        {!isLoading && !error && !traceData && (
          <ErrorState
            title="Not Found"
            message={`Product lot with ID "${lotId}" was not found or does not have complete traceability information.`}
          />
        )}

        {traceData && (
          <div className="max-w-3xl mx-auto space-y-6">
            {!traceChainLoading && <OverallProcessSection traceSteps={traceChain} />}
            
            <TraceChainView
              productLot={traceData.productLot}
              processingStep={traceData.processingStep}
              processingFacility={traceData.processingFacility}
              inputBatches={traceData.inputBatches}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-border bg-card py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} • Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                window.location.hostname
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

import { useState } from 'react';
import TraceSearchForm from '../components/trace/TraceSearchForm';
import TraceChainView from '../components/trace/TraceChainView';
import { useTraceProductLot } from '../hooks/traceability/useTraceLookup';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info } from 'lucide-react';

interface TraceLookupPageProps {
  onViewLot: (lotId: string) => void;
}

export default function TraceLookupPage({ onViewLot }: TraceLookupPageProps) {
  const [searchedLotId, setSearchedLotId] = useState<string | null>(null);
  const { data: traceData, isLoading, error, refetch } = useTraceProductLot(searchedLotId);

  const handleSearch = (lotId: string) => {
    setSearchedLotId(lotId);
  };

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Traceability Lookup</h1>
        <p className="mt-2 text-muted-foreground">
          Search for a product lot to view its complete traceability chain from harvest to final product
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <TraceSearchForm onSearch={handleSearch} isLoading={isLoading} />
        </div>

        <div className="lg:col-span-2">
          {!searchedLotId && (
            <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>Ready to trace</AlertTitle>
              <AlertDescription>
                Enter a product lot ID in the search form to view its complete traceability chain.
              </AlertDescription>
            </Alert>
          )}

          {searchedLotId && isLoading && <LoadingState message="Tracing product lot..." />}

          {searchedLotId && error && (
            <ErrorState
              title="Trace Failed"
              message="Could not retrieve traceability information for this product lot."
              details={error.message}
              onRetry={refetch}
            />
          )}

          {searchedLotId && !isLoading && !error && !traceData && (
            <Alert variant="destructive">
              <Info className="h-4 w-4" />
              <AlertTitle>Product Lot Not Found</AlertTitle>
              <AlertDescription>
                No product lot found with ID "{searchedLotId}". Please check the ID and try again.
              </AlertDescription>
            </Alert>
          )}

          {searchedLotId && traceData && (
            <TraceChainView
              productLot={traceData.productLot}
              processingStep={traceData.processingStep}
              processingFacility={traceData.processingFacility}
              inputBatches={traceData.inputBatches}
            />
          )}
        </div>
      </div>
    </div>
  );
}

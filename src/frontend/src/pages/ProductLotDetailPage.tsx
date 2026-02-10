import { useTraceProductLot } from '../hooks/traceability/useTraceLookup';
import { useGetTraceChain } from '../hooks/traceability/useTraceChain';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Share2 } from 'lucide-react';
import LoadingState from '../components/common/LoadingState';
import ErrorState from '../components/common/ErrorState';
import TraceChainView from '../components/trace/TraceChainView';
import OverallProcessSection from '../components/trace/OverallProcessSection';
import ProductLotShareDialog from '../components/trace/ProductLotShareDialog';
import { useState } from 'react';

interface ProductLotDetailPageProps {
  lotId: string;
  onBack: () => void;
}

export default function ProductLotDetailPage({ lotId, onBack }: ProductLotDetailPageProps) {
  const { data: traceData, isLoading, error, refetch } = useTraceProductLot(lotId);
  const { data: traceChain, isLoading: traceChainLoading } = useGetTraceChain(lotId);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);

  return (
    <div className="container py-8">
      <div className="flex items-center justify-between mb-6">
        <Button onClick={onBack} variant="ghost">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Workflow
        </Button>
        {traceData && (
          <Button onClick={() => setShareDialogOpen(true)} variant="outline">
            <Share2 className="mr-2 h-4 w-4" />
            Share via QR
          </Button>
        )}
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Product Lot Details</h1>
        <p className="mt-2 text-muted-foreground">Complete traceability chain for lot ID: {lotId}</p>
      </div>

      {isLoading && <LoadingState message="Loading product lot details..." />}

      {error && (
        <ErrorState
          title="Failed to Load"
          message="Could not retrieve details for this product lot."
          details={error.message}
          onRetry={refetch}
        />
      )}

      {!isLoading && !error && !traceData && (
        <ErrorState title="Not Found" message={`Product lot with ID "${lotId}" was not found.`} />
      )}

      {traceData && (
        <div className="space-y-6">
          {!traceChainLoading && <OverallProcessSection traceSteps={traceChain} />}
          
          <TraceChainView
            productLot={traceData.productLot}
            processingStep={traceData.processingStep}
            processingFacility={traceData.processingFacility}
            inputBatches={traceData.inputBatches}
          />
          <ProductLotShareDialog
            lotId={lotId}
            open={shareDialogOpen}
            onOpenChange={setShareDialogOpen}
          />
        </div>
      )}
    </div>
  );
}

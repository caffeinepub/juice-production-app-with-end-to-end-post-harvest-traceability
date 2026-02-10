import FacilityPanel from '../components/workflow/FacilityPanel';
import HarvestBatchPanel from '../components/workflow/HarvestBatchPanel';
import ProcessingStepPanel from '../components/workflow/ProcessingStepPanel';
import ProductLotPanel from '../components/workflow/ProductLotPanel';

interface WorkflowPageProps {
  onViewLot: (lotId: string) => void;
}

export default function WorkflowPage({ onViewLot }: WorkflowPageProps) {
  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Production Workflow</h1>
        <p className="mt-2 text-muted-foreground">
          Manage facilities, record harvest batches, track processing steps, and create product lots
        </p>
      </div>

      <div className="space-y-6">
        <FacilityPanel />
        <HarvestBatchPanel />
        <ProcessingStepPanel />
        <ProductLotPanel onViewLot={onViewLot} />
      </div>
    </div>
  );
}

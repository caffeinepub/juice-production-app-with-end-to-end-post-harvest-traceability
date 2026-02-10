import { useState } from 'react';
import { useGetAllHarvestBatches, useCreateHarvestBatch } from '../../hooks/traceability/useHarvestBatches';
import { useGetAllFacilities } from '../../hooks/traceability/useFacilities';
import { useGetHarvestBatchTrace } from '../../hooks/traceability/useTraceChain';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Plus, Sprout, ChevronDown, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import LoadingState from '../common/LoadingState';
import ErrorState from '../common/ErrorState';
import { formatTimestamp } from '../../lib/time';
import { displayStepType } from '../../utils/stepType';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

export default function HarvestBatchPanel() {
  const { data: batches, isLoading, error, refetch } = useGetAllHarvestBatches();
  const { data: facilities } = useGetAllFacilities();
  const createBatch = useCreateHarvestBatch();
  const [showForm, setShowForm] = useState(false);
  const [cropType, setCropType] = useState('');
  const [quantity, setQuantity] = useState('');
  const [harvestedOn, setHarvestedOn] = useState('');
  const [facilityId, setFacilityId] = useState('');
  const [expandedBatchId, setExpandedBatchId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cropType.trim() || !quantity || !harvestedOn || !facilityId) {
      toast.error('Please fill in all required fields');
      return;
    }

    const quantityNum = parseFloat(quantity);
    if (isNaN(quantityNum) || quantityNum <= 0) {
      toast.error('Please enter a valid quantity');
      return;
    }

    try {
      const timestamp = BigInt(new Date(harvestedOn).getTime()) * BigInt(1_000_000);
      await createBatch.mutateAsync({
        cropType: cropType.trim(),
        quantity: quantityNum,
        harvestedOn: timestamp,
        facilityId,
      });
      toast.success('Harvest batch created successfully!');
      setCropType('');
      setQuantity('');
      setHarvestedOn('');
      setFacilityId('');
      setShowForm(false);
    } catch (error: any) {
      toast.error(error.message || 'Failed to create harvest batch');
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Sprout className="h-5 w-5" />
              Harvest Batches
            </CardTitle>
            <CardDescription>Record raw materials from farms and suppliers</CardDescription>
          </div>
          <Button onClick={() => setShowForm(!showForm)} size="sm" variant={showForm ? 'outline' : 'default'}>
            <Plus className="mr-2 h-4 w-4" />
            {showForm ? 'Cancel' : 'Add Batch'}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {showForm && (
          <form onSubmit={handleSubmit} className="mb-6 space-y-4 rounded-lg border border-border bg-muted/30 p-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="crop-type">
                  Crop Type <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="crop-type"
                  value={cropType}
                  onChange={(e) => setCropType(e.target.value)}
                  placeholder="e.g., Oranges"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantity">
                  Quantity (kg) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="quantity"
                  type="number"
                  step="0.01"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g., 500"
                  required
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="harvested-on">
                  Harvested On <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="harvested-on"
                  type="datetime-local"
                  value={harvestedOn}
                  onChange={(e) => setHarvestedOn(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="batch-facility">
                  Facility <span className="text-destructive">*</span>
                </Label>
                <Select value={facilityId} onValueChange={setFacilityId}>
                  <SelectTrigger id="batch-facility">
                    <SelectValue placeholder="Select facility" />
                  </SelectTrigger>
                  <SelectContent>
                    {facilities?.map((facility) => (
                      <SelectItem key={facility.id} value={facility.id}>
                        {facility.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button type="submit" disabled={createBatch.isPending} className="w-full">
              {createBatch.isPending ? 'Creating...' : 'Create Harvest Batch'}
            </Button>
          </form>
        )}

        {isLoading && <LoadingState message="Loading harvest batches..." />}
        {error && <ErrorState message="Failed to load harvest batches" details={error.message} onRetry={refetch} />}
        {batches && batches.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No harvest batches yet. Create your first batch to start tracking.
          </p>
        )}
        {batches && batches.length > 0 && (
          <div className="space-y-2">
            {batches.map((batch) => (
              <BatchItem
                key={batch.id}
                batch={batch}
                isExpanded={expandedBatchId === batch.id}
                onToggle={() => setExpandedBatchId(expandedBatchId === batch.id ? null : batch.id)}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface BatchItemProps {
  batch: any;
  isExpanded: boolean;
  onToggle: () => void;
}

function BatchItem({ batch, isExpanded, onToggle }: BatchItemProps) {
  const { data: traceSteps, isLoading } = useGetHarvestBatchTrace(batch.id);

  return (
    <Collapsible open={isExpanded} onOpenChange={onToggle}>
      <div className="rounded-lg border border-border bg-card transition-colors hover:bg-accent/50">
        <CollapsibleTrigger asChild>
          <button className="flex w-full items-center justify-between p-3 text-left">
            <div className="flex-1">
              <p className="font-medium text-foreground">
                {batch.cropType} - {batch.quantity} kg
              </p>
              <p className="text-sm text-muted-foreground">
                Harvested: {formatTimestamp(batch.harvestedOn)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">ID: {batch.id}</Badge>
              {isExpanded ? (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              )}
            </div>
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="border-t border-border bg-muted/30 p-3">
            <p className="mb-2 text-sm font-medium text-foreground">Related Processing Steps:</p>
            {isLoading && (
              <p className="text-sm text-muted-foreground">Loading processing steps...</p>
            )}
            {!isLoading && traceSteps && traceSteps.length === 0 && (
              <p className="text-sm text-muted-foreground">No processing steps yet for this batch.</p>
            )}
            {!isLoading && traceSteps && traceSteps.length > 0 && (
              <div className="space-y-1">
                {traceSteps.map((step, index) => (
                  <div key={`${step.stepId}-${index}`} className="flex items-center gap-2 text-sm">
                    <Badge variant="secondary" className="text-xs">
                      {displayStepType(step.stepType)}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {formatTimestamp(step.timestamp)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}

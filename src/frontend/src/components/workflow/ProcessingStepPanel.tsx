import { useState } from 'react';
import { useGetAllProcessingSteps, useCreateProcessingStep } from '../../hooks/traceability/useProcessingSteps';
import { useGetAllFacilities } from '../../hooks/traceability/useFacilities';
import { useGetAllHarvestBatches } from '../../hooks/traceability/useHarvestBatches';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Plus, Factory } from 'lucide-react';
import { toast } from 'sonner';
import LoadingState from '../common/LoadingState';
import ErrorState from '../common/ErrorState';
import { formatTimestamp } from '../../lib/time';
import { Checkbox } from '@/components/ui/checkbox';
import { displayStepType } from '../../utils/stepType';

export default function ProcessingStepPanel() {
  const { data: steps, isLoading, error, refetch } = useGetAllProcessingSteps();
  const { data: facilities } = useGetAllFacilities();
  const { data: batches } = useGetAllHarvestBatches();
  const createStep = useCreateProcessingStep();
  const [showForm, setShowForm] = useState(false);
  const [stepType, setStepType] = useState('');
  const [selectedInputs, setSelectedInputs] = useState<string[]>([]);
  const [startedAt, setStartedAt] = useState('');
  const [facilityId, setFacilityId] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stepType.trim() || selectedInputs.length === 0 || !startedAt || !facilityId) {
      toast.error('Please fill in all required fields and select at least one input batch');
      return;
    }

    try {
      const timestamp = BigInt(new Date(startedAt).getTime()) * BigInt(1_000_000);
      await createStep.mutateAsync({
        stepType: stepType.trim(),
        inputBatchIds: selectedInputs,
        outputBatchIds: [],
        startedAt: timestamp,
        facilityId,
      });
      toast.success('Processing step created successfully!');
      setStepType('');
      setSelectedInputs([]);
      setStartedAt('');
      setFacilityId('');
      setShowForm(false);
    } catch (error: any) {
      toast.error(error.message || 'Failed to create processing step');
    }
  };

  const toggleInput = (batchId: string) => {
    setSelectedInputs((prev) =>
      prev.includes(batchId) ? prev.filter((id) => id !== batchId) : [...prev, batchId]
    );
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Factory className="h-5 w-5" />
              Processing Steps
            </CardTitle>
            <CardDescription>Track washing, cold pressing, pasteurization, and more</CardDescription>
          </div>
          <Button onClick={() => setShowForm(!showForm)} size="sm" variant={showForm ? 'outline' : 'default'}>
            <Plus className="mr-2 h-4 w-4" />
            {showForm ? 'Cancel' : 'Add Step'}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {showForm && (
          <form onSubmit={handleSubmit} className="mb-6 space-y-4 rounded-lg border border-border bg-muted/30 p-4">
            <div className="space-y-2">
              <Label htmlFor="step-type">
                Step Type <span className="text-destructive">*</span>
              </Label>
              <Select value={stepType} onValueChange={setStepType}>
                <SelectTrigger id="step-type">
                  <SelectValue placeholder="Select step type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Receiving">Receiving</SelectItem>
                  <SelectItem value="Washing">Washing</SelectItem>
                  <SelectItem value="Cold Pressing">Cold Pressing</SelectItem>
                  <SelectItem value="Filtering">Filtering</SelectItem>
                  <SelectItem value="Pasteurization">Pasteurization</SelectItem>
                  <SelectItem value="Bottling">Bottling</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>
                Input Batches <span className="text-destructive">*</span>
              </Label>
              <div className="max-h-40 space-y-2 overflow-y-auto rounded-md border border-border bg-background p-3">
                {batches && batches.length > 0 ? (
                  batches.map((batch) => (
                    <div key={batch.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`batch-${batch.id}`}
                        checked={selectedInputs.includes(batch.id)}
                        onCheckedChange={() => toggleInput(batch.id)}
                      />
                      <label
                        htmlFor={`batch-${batch.id}`}
                        className="flex-1 cursor-pointer text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        {batch.cropType} - {batch.quantity} kg (ID: {batch.id})
                      </label>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No harvest batches available</p>
                )}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="started-at">
                  Started At <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="started-at"
                  type="datetime-local"
                  value={startedAt}
                  onChange={(e) => setStartedAt(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="step-facility">
                  Facility <span className="text-destructive">*</span>
                </Label>
                <Select value={facilityId} onValueChange={setFacilityId}>
                  <SelectTrigger id="step-facility">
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
            <Button type="submit" disabled={createStep.isPending} className="w-full">
              {createStep.isPending ? 'Creating...' : 'Create Processing Step'}
            </Button>
          </form>
        )}

        {isLoading && <LoadingState message="Loading processing steps..." />}
        {error && <ErrorState message="Failed to load processing steps" details={error.message} onRetry={refetch} />}
        {steps && steps.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No processing steps yet. Create your first step to track production.
          </p>
        )}
        {steps && steps.length > 0 && (
          <div className="space-y-2">
            {steps.map((step) => (
              <div
                key={step.id}
                className="flex items-center justify-between rounded-lg border border-border bg-card p-3 transition-colors hover:bg-accent/50"
              >
                <div>
                  <p className="font-medium text-foreground">{displayStepType(step.stepType)}</p>
                  <p className="text-sm text-muted-foreground">
                    Started: {formatTimestamp(step.startedAt)} • Inputs: {step.inputBatchIds.length}
                  </p>
                </div>
                <Badge variant="outline">ID: {step.id}</Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

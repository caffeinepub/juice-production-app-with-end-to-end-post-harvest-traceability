import { useState } from 'react';
import { useGetAllProductLots, useCreateProductLot } from '../../hooks/traceability/useProductLots';
import { useGetAllFacilities } from '../../hooks/traceability/useFacilities';
import { useGetAllProcessingSteps } from '../../hooks/traceability/useProcessingSteps';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Plus, Package } from 'lucide-react';
import { toast } from 'sonner';
import LoadingState from '../common/LoadingState';
import ErrorState from '../common/ErrorState';
import { formatTimestamp } from '../../lib/time';
import { displayStepType } from '../../utils/stepType';

interface ProductLotPanelProps {
  onViewLot: (lotId: string) => void;
}

export default function ProductLotPanel({ onViewLot }: ProductLotPanelProps) {
  const { data: lots, isLoading, error, refetch } = useGetAllProductLots();
  const { data: facilities } = useGetAllFacilities();
  const { data: steps } = useGetAllProcessingSteps();
  const createLot = useCreateProductLot();
  const [showForm, setShowForm] = useState(false);
  const [productType, setProductType] = useState('');
  const [processingStepId, setProcessingStepId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [units, setUnits] = useState('');
  const [manufacturedAt, setManufacturedAt] = useState('');
  const [facilityId, setFacilityId] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productType.trim() || !processingStepId || !quantity || !units.trim() || !manufacturedAt || !facilityId) {
      toast.error('Please fill in all required fields');
      return;
    }

    const quantityNum = parseFloat(quantity);
    if (isNaN(quantityNum) || quantityNum <= 0) {
      toast.error('Please enter a valid quantity');
      return;
    }

    try {
      const timestamp = BigInt(new Date(manufacturedAt).getTime()) * BigInt(1_000_000);
      const lotId = await createLot.mutateAsync({
        productType: productType.trim(),
        processingStepId,
        quantity: quantityNum,
        units: units.trim(),
        manufacturedAt: timestamp,
        facilityId,
      });
      toast.success('Product lot created successfully!');
      setProductType('');
      setProcessingStepId('');
      setQuantity('');
      setUnits('');
      setManufacturedAt('');
      setFacilityId('');
      setShowForm(false);
    } catch (error: any) {
      toast.error(error.message || 'Failed to create product lot');
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Product Lots
            </CardTitle>
            <CardDescription>Final packaged products ready for distribution</CardDescription>
          </div>
          <Button onClick={() => setShowForm(!showForm)} size="sm" variant={showForm ? 'outline' : 'default'}>
            <Plus className="mr-2 h-4 w-4" />
            {showForm ? 'Cancel' : 'Add Lot'}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {showForm && (
          <form onSubmit={handleSubmit} className="mb-6 space-y-4 rounded-lg border border-border bg-muted/30 p-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="product-type">
                  Product Type <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="product-type"
                  value={productType}
                  onChange={(e) => setProductType(e.target.value)}
                  placeholder="e.g., Orange Juice"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="processing-step">
                  Processing Step <span className="text-destructive">*</span>
                </Label>
                <Select value={processingStepId} onValueChange={setProcessingStepId}>
                  <SelectTrigger id="processing-step">
                    <SelectValue placeholder="Select step" />
                  </SelectTrigger>
                  <SelectContent>
                    {steps?.map((step) => (
                      <SelectItem key={step.id} value={step.id}>
                        {displayStepType(step.stepType)} (ID: {step.id})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="lot-quantity">
                  Quantity <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="lot-quantity"
                  type="number"
                  step="0.01"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g., 1000"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="units">
                  Units <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="units"
                  value={units}
                  onChange={(e) => setUnits(e.target.value)}
                  placeholder="e.g., bottles, liters"
                  required
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="manufactured-at">
                  Manufactured At <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="manufactured-at"
                  type="datetime-local"
                  value={manufacturedAt}
                  onChange={(e) => setManufacturedAt(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lot-facility">
                  Facility <span className="text-destructive">*</span>
                </Label>
                <Select value={facilityId} onValueChange={setFacilityId}>
                  <SelectTrigger id="lot-facility">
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
            <Button type="submit" disabled={createLot.isPending} className="w-full">
              {createLot.isPending ? 'Creating...' : 'Create Product Lot'}
            </Button>
          </form>
        )}

        {isLoading && <LoadingState message="Loading product lots..." />}
        {error && <ErrorState message="Failed to load product lots" details={error.message} onRetry={refetch} />}
        {lots && lots.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No product lots yet. Create your first lot to complete the traceability chain.
          </p>
        )}
        {lots && lots.length > 0 && (
          <div className="space-y-2">
            {lots.map((lot) => (
              <div
                key={lot.id}
                className="flex items-center justify-between rounded-lg border border-border bg-card p-3 transition-colors hover:bg-accent/50"
              >
                <div className="flex-1">
                  <p className="font-medium text-foreground">
                    {lot.productType} - {lot.quantity} {lot.units}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Manufactured: {formatTimestamp(lot.manufacturedAt)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">ID: {lot.id}</Badge>
                  <Button size="sm" variant="ghost" onClick={() => onViewLot(lot.id)}>
                    View Trace
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

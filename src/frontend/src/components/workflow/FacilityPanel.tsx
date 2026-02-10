import { useState } from 'react';
import { useGetAllFacilities, useCreateFacility } from '../../hooks/traceability/useFacilities';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Plus, Building2 } from 'lucide-react';
import { toast } from 'sonner';
import LoadingState from '../common/LoadingState';
import ErrorState from '../common/ErrorState';
import { FacilityType } from '../../backend';

export default function FacilityPanel() {
  const { data: facilities, isLoading, error, refetch } = useGetAllFacilities();
  const createFacility = useCreateFacility();
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [facilityType, setFacilityType] = useState<FacilityType>(FacilityType.farm);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !location.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      await createFacility.mutateAsync({ name: name.trim(), location: location.trim(), facilityType });
      toast.success('Facility created successfully!');
      setName('');
      setLocation('');
      setFacilityType(FacilityType.farm);
      setShowForm(false);
    } catch (error: any) {
      toast.error(error.message || 'Failed to create facility');
    }
  };

  const getFacilityTypeLabel = (type: FacilityType) => {
    const labels = {
      [FacilityType.farm]: 'Farm',
      [FacilityType.processingPlant]: 'Processing Plant',
      [FacilityType.warehouse]: 'Warehouse',
      [FacilityType.retailStore]: 'Retail Store',
    };
    return labels[type];
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Facilities
            </CardTitle>
            <CardDescription>Manage farms, processing plants, and warehouses</CardDescription>
          </div>
          <Button onClick={() => setShowForm(!showForm)} size="sm" variant={showForm ? 'outline' : 'default'}>
            <Plus className="mr-2 h-4 w-4" />
            {showForm ? 'Cancel' : 'Add Facility'}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {showForm && (
          <form onSubmit={handleSubmit} className="mb-6 space-y-4 rounded-lg border border-border bg-muted/30 p-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="facility-name">
                  Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="facility-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Sunny Valley Farm"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="facility-location">
                  Location <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="facility-location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., California, USA"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="facility-type">
                Type <span className="text-destructive">*</span>
              </Label>
              <Select value={facilityType} onValueChange={(value) => setFacilityType(value as FacilityType)}>
                <SelectTrigger id="facility-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={FacilityType.farm}>Farm</SelectItem>
                  <SelectItem value={FacilityType.processingPlant}>Processing Plant</SelectItem>
                  <SelectItem value={FacilityType.warehouse}>Warehouse</SelectItem>
                  <SelectItem value={FacilityType.retailStore}>Retail Store</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" disabled={createFacility.isPending} className="w-full">
              {createFacility.isPending ? 'Creating...' : 'Create Facility'}
            </Button>
          </form>
        )}

        {isLoading && <LoadingState message="Loading facilities..." />}
        {error && <ErrorState message="Failed to load facilities" details={error.message} onRetry={refetch} />}
        {facilities && facilities.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No facilities yet. Create your first facility to get started.
          </p>
        )}
        {facilities && facilities.length > 0 && (
          <div className="space-y-2">
            {facilities.map((facility) => (
              <div
                key={facility.id}
                className="flex items-center justify-between rounded-lg border border-border bg-card p-3 transition-colors hover:bg-accent/50"
              >
                <div>
                  <p className="font-medium text-foreground">{facility.name}</p>
                  <p className="text-sm text-muted-foreground">{facility.location}</p>
                </div>
                <Badge variant="secondary">{getFacilityTypeLabel(facility.facilityType)}</Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

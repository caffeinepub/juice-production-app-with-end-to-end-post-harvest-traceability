import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowRight, Sprout, Factory, Package, MapPin, Building2 } from 'lucide-react';
import { formatTimestamp } from '../../lib/time';
import { displayStepType } from '../../utils/stepType';
import type { TraceabilityDetails } from '../../backend';

interface TraceChainViewProps {
  productLot: TraceabilityDetails['productLot'];
  processingStep: TraceabilityDetails['processingStep'];
  processingFacility: TraceabilityDetails['processingFacility'];
  inputBatches: TraceabilityDetails['inputBatches'];
}

export default function TraceChainView({ 
  productLot, 
  processingStep, 
  processingFacility,
  inputBatches 
}: TraceChainViewProps) {
  return (
    <div className="space-y-6">
      <Card className="border-2 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <Package className="h-5 w-5" />
            Final Product
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Product Type:</span>
            <span className="font-semibold text-foreground">{productLot.productType}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Quantity:</span>
            <span className="font-semibold text-foreground">
              {productLot.quantity} {productLot.units}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Manufactured:</span>
            <span className="text-sm text-foreground">{formatTimestamp(productLot.manufacturedAt)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Lot ID:</span>
            <Badge variant="outline">{productLot.id}</Badge>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <ArrowRight className="h-6 w-6 rotate-90 text-muted-foreground" />
      </div>

      <Card className="border-2 border-chart-2/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-chart-2">
            <Factory className="h-5 w-5" />
            Processing Step
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Step Type:</span>
            <span className="font-semibold text-foreground">{displayStepType(processingStep.stepType)}</span>
          </div>
          
          <Separator />
          
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Building2 className="h-4 w-4" />
              <span>Facility</span>
            </div>
            <div className="pl-6 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Name:</span>
                <span className="text-sm font-medium text-foreground">{processingFacility.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Location:</span>
                <span className="text-sm text-foreground flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {processingFacility.location}
                </span>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Started:</span>
              <span className="text-sm text-foreground">{formatTimestamp(processingStep.startedAt)}</span>
            </div>
            {processingStep.completedAt && (
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Completed:</span>
                <span className="text-sm text-foreground">{formatTimestamp(processingStep.completedAt)}</span>
              </div>
            )}
          </div>

          <Separator />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Inputs:</span>
              <Badge variant="secondary">{processingStep.inputBatchIds.length} batch(es)</Badge>
            </div>
            {processingStep.inputBatchIds.length > 0 && (
              <div className="pl-6 space-y-1">
                {processingStep.inputBatchIds.map((batchId) => (
                  <div key={batchId} className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">•</span>
                    <Badge variant="outline" className="text-xs">{batchId}</Badge>
                  </div>
                ))}
              </div>
            )}
          </div>

          {processingStep.outputBatchIds.length > 0 && (
            <>
              <Separator />
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">Outputs:</span>
                  <Badge variant="secondary">{processingStep.outputBatchIds.length} batch(es)</Badge>
                </div>
                <div className="pl-6 space-y-1">
                  {processingStep.outputBatchIds.map((batchId) => (
                    <div key={batchId} className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">•</span>
                      <Badge variant="outline" className="text-xs">{batchId}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          <Separator />

          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Step ID:</span>
            <Badge variant="outline">{processingStep.id}</Badge>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center">
        <ArrowRight className="h-6 w-6 rotate-90 text-muted-foreground" />
      </div>

      <Card className="border-2 border-chart-4/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-chart-4">
            <Sprout className="h-5 w-5" />
            Source Harvest Batches
          </CardTitle>
        </CardHeader>
        <CardContent>
          {inputBatches.length === 0 ? (
            <p className="text-sm text-muted-foreground">No input batches found</p>
          ) : (
            <div className="space-y-3">
              {inputBatches.map((batch, index) => (
                <div key={batch.id}>
                  {index > 0 && <Separator className="my-3" />}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">Crop Type:</span>
                      <span className="font-semibold text-foreground">{batch.cropType}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">Quantity:</span>
                      <span className="font-semibold text-foreground">{batch.quantity} kg</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">Harvested:</span>
                      <span className="text-sm text-foreground">{formatTimestamp(batch.harvestedOn)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">Batch ID:</span>
                      <Badge variant="outline">{batch.id}</Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

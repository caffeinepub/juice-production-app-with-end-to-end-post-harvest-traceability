import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowRight, Sprout, Factory, Package } from 'lucide-react';
import { formatTimestamp } from '../../lib/time';
import type { HarvestBatch, ProcessingStep, ProductLot } from '../../backend';

interface TraceChainViewProps {
  productLot: ProductLot;
  processingStep: ProcessingStep;
  inputBatches: HarvestBatch[];
}

export default function TraceChainView({ productLot, processingStep, inputBatches }: TraceChainViewProps) {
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
        <CardContent className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Step Type:</span>
            <span className="font-semibold text-foreground">{processingStep.stepType}</span>
          </div>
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

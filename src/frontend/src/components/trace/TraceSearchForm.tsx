import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

interface TraceSearchFormProps {
  onSearch: (lotId: string) => void;
  isLoading?: boolean;
}

export default function TraceSearchForm({ onSearch, isLoading }: TraceSearchFormProps) {
  const [lotId, setLotId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (lotId.trim()) {
      onSearch(lotId.trim());
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Trace Product Lot</CardTitle>
        <CardDescription>Enter a product lot ID to view its complete traceability chain</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="lot-id">Product Lot ID</Label>
            <Input
              id="lot-id"
              value={lotId}
              onChange={(e) => setLotId(e.target.value)}
              placeholder="e.g., 1, 2, 3..."
              required
            />
          </div>
          <Button type="submit" disabled={isLoading} className="w-full">
            <Search className="mr-2 h-4 w-4" />
            {isLoading ? 'Searching...' : 'Trace Product'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

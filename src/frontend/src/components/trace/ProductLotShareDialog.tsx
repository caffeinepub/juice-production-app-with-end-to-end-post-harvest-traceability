import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface ProductLotShareDialogProps {
  lotId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ProductLotShareDialog({ lotId, open, onOpenChange }: ProductLotShareDialogProps) {
  const [copied, setCopied] = useState(false);

  // Generate the public URL
  const publicUrl = `${window.location.origin}?publicLotId=${encodeURIComponent(lotId)}`;

  // Generate QR code using QR Server API
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(publicUrl)}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      toast.success('Link copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy link');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share Product Lot</DialogTitle>
          <DialogDescription>
            Share this QR code or link to allow anyone to view the traceability details for this product lot.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* QR Code */}
          <div className="flex justify-center p-6 bg-white rounded-lg border border-border">
            <img
              src={qrCodeUrl}
              alt="QR Code"
              className="w-[200px] h-[200px]"
              loading="lazy"
            />
          </div>

          {/* Public URL */}
          <div className="space-y-2">
            <Label htmlFor="public-url">Public Link</Label>
            <div className="flex gap-2">
              <Input
                id="public-url"
                value={publicUrl}
                readOnly
                className="flex-1"
              />
              <Button
                type="button"
                size="icon"
                variant="outline"
                onClick={handleCopyLink}
              >
                {copied ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Anyone with this link can view the traceability information without logging in.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

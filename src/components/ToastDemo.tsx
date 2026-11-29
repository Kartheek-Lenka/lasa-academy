'use client';

import { Button } from './ui/button';
import { useToast } from './Toast';

export function ToastDemo() {
  const { toast } = useToast();

  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="outline" onClick={() => toast('This is an informational demo toast.')}>
        Show info toast
      </Button>
      <Button variant="outline" onClick={() => toast('Saved locally on this device.', 'success')}>
        Show success toast
      </Button>
    </div>
  );
}

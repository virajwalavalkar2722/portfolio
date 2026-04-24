import CustomCursor from '../CustomCursor';
import { Button } from '../ui/button';

export default function CustomCursorExample() {
  return (
    <div className="min-h-screen p-8 bg-background">
      <CustomCursor />
      <div className="max-w-2xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold">Custom Cursor Demo</h1>
        <p className="text-muted-foreground">Move your mouse around and hover over the button</p>
        <Button>Hover over me</Button>
      </div>
    </div>
  );
}

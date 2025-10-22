import ScrollProgress from '../ScrollProgress';

export default function ScrollProgressExample() {
  return (
    <div className="min-h-[200vh] bg-background">
      <ScrollProgress />
      <div className="p-8">
        <h1 className="text-4xl font-bold mb-4">Scroll Down</h1>
        <p className="text-muted-foreground">Watch the orange progress bar at the top</p>
      </div>
    </div>
  );
}

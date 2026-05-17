import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center text-center px-6"
      style={{
        background: "hsl(0 0% 4%)",
        color: "hsl(0 0% 96%)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <h1
        className="text-6xl md:text-8xl mb-4"
        style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic" }}
      >
        404
      </h1>
      <p className="text-sm uppercase tracking-[0.2em] mb-8" style={{ color: "hsl(0 0% 50%)" }}>
        Page not found
      </p>
      <Link
        href="/"
        className="px-6 py-3 text-sm tracking-wide transition-colors"
        style={{
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "999px",
        }}
      >
        Return Home
      </Link>
    </div>
  );
}
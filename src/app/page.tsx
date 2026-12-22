export default function Home() {
  return (
    <main className="mx-auto flex min-h-svh max-w-2xl flex-col justify-center gap-4 px-6 py-16">
      <h1 className="not-italic text-5xl md:text-6xl lg:text-7xl font-light tracking-tight">
        Hey, I’m <span className="font-normal italic">Kutay</span>!
      </h1>
      <p className="max-w-prose text-lg font-normal leading-relaxed md:text-xl">
        I’m interested in mathematics, computer science, and the patterns that
        connect them.
      </p>
    </main>
  );
}

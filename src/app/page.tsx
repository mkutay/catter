import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col gap-12 p-6 justify-between">
      <div className="flex flex-col gap-4">
        <h1 className="not-italic text-4xl md:text-5xl lg:text-6xl font-light tracking-tighter">
          Hey, I’m <i className="font-normal">Kutay</i>!
        </h1>
        <p className="max-w-prose text-base font-normal leading-relaxed md:text-lg">
          I’m interested in mathematics, computer science, and the patterns that
          connect them.
        </p>
        <ul className="list-disc pl-4">
          <li>
            <Link
              href="https://github.com/mkutay"
              className="underline hover:text-primary/80 text-primary transition"
            >
              github.com/mkutay
            </Link>
          </li>
          <li>
            <Link
              href="https://linkedin.com/in/mkutay"
              className="underline hover:text-primary/80 text-primary transition"
            >
              linkedin.com/in/mkutay
            </Link>
          </li>
        </ul>
      </div>
      <div className="flex flex-col gap-4">
        <p className="max-w-prose text-xs font-normal leading-relaxed md:text-sm">
          The rest of the website has been deleted because I’m making myself
          less visible on the internet due to the recent developments in AI and
          the direction that the world has been going.
        </p>
        <p className="max-w-prose text-xs font-normal leading-relaxed md:text-sm">
          If you want to read my blog posts or have a chat, email/message me.
        </p>
      </div>
    </main>
  );
}

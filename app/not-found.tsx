import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center">
      <Container className="py-40 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-white/45">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-pearl md:text-6xl">Страница не найдена</h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-white/62">
          Перейди на главную и продолжим оттуда.
        </p>
        <Link href="/" className="mt-8 inline-flex rounded-full border border-white/10 bg-white px-6 py-3 text-sm font-medium text-black">
          Back home
        </Link>
      </Container>
    </main>
  );
}

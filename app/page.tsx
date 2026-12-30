import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <p className="text-sm uppercase tracking-[0.3em] text-stone-500">The vintage edit</p>
      <h1 className="mt-4 font-serif text-5xl leading-tight md:text-6xl">
        Old clothes, <em>new stories.</em>
      </h1>
      <p className="mt-4 text-stone-600">Hand-picked second-hand fashion.</p>
      <Link href="/register" className="mt-8 bg-stone-900 px-8 py-3 text-sm uppercase tracking-widest text-white hover:bg-stone-700">
        Join the shop
      </Link>
    </main>
  );
}

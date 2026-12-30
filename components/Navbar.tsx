import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-stone-300">
      <p className="bg-stone-900 py-1.5 text-center text-xs uppercase tracking-[0.25em] text-stone-100">
        Pre-loved pieces · Only one of each
      </p>
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4">
        <Link href="/" className="font-serif text-2xl font-bold">
          Thrift <span className="font-normal italic">&amp;</span> Vint
        </Link>
        <div className="flex gap-5 text-sm uppercase tracking-widest">
          <Link href="/login" className="hover:underline">Log in</Link>
          <Link href="/register" className="hover:underline">Sign up</Link>
        </div>
      </nav>
    </header>
  );
}

/** Shared plain layout for the account pages. */
export default function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-12">
      <div className="w-full max-w-sm space-y-5">
        <div className="text-center">
          <h1 className="font-serif text-4xl">{title}</h1>
          <p className="mt-2 text-stone-500">{subtitle}</p>
        </div>
        {children}
      </div>
    </main>
  );
}

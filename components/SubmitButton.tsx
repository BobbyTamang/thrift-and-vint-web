export default function SubmitButton({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="submit"
      className="w-full bg-stone-900 py-2.5 text-sm uppercase tracking-widest text-white hover:bg-stone-700"
    >
      {children}
    </button>
  );
}

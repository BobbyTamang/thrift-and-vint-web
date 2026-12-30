"use client";

export default function SocialButtons() {
  return (
    <div className="space-y-2">
      <p className="text-center text-xs text-stone-500">or</p>
      {["Google", "Apple"].map((name) => (
        <button
          key={name}
          type="button"
          onClick={() => alert(`${name} sign-in needs a backend`)}
          className="w-full border border-stone-300 bg-white py-2 text-sm font-medium hover:bg-stone-50"
        >
          Continue with {name}
        </button>
      ))}
    </div>
  );
}

import { signUpEmail } from "./actions";

export default function EmailSignup() {
  return (
    <section className="relative z-10 max-w-3xl mx-auto px-4 py-10">
      <div className="card p-6">
        <h3 className="heading-font text-xl font-bold mb-3">Stay in touch! 📬</h3>
        <p className="text-sm text-foreground/70 mb-3">
          Want updates from me? Drop your email below.
        </p>
        <form action={signUpEmail} className="flex flex-wrap gap-3">
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            required
            className="flex-1 min-w-[200px] px-5 py-2 rounded-full bg-white/90 shadow-sm font-medium focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
          <button
            type="submit"
            className="heading-font px-6 py-2 rounded-full bg-pink-500 hover:bg-pink-600 text-white font-bold shadow-md hover:scale-105 transition-transform"
          >
            Sign Up
          </button>
        </form>
      </div>
    </section>
  );
}

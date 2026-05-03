export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Browser Compatibility Testing
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-6">
          Does Your Site Block{" "}
          <span className="text-[#58a6ff]">Niche Browsers?</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          BrowserCheck simulates requests from 50+ user agents — from mainstream Chrome to obscure
          text browsers — and detects when Cloudflare, WAFs, or your server silently blocks or
          degrades the experience.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start Testing — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Instant access after payment.</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { title: "50+ User Agents", desc: "Chrome, Firefox, Safari, Lynx, w3m, Wget, curl, and dozens more." },
            { title: "Real Page Loads", desc: "Headless browser farm renders full pages, not just HTTP headers." },
            { title: "Detailed Reports", desc: "Per-browser status codes, screenshots, and block detection flags." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-[#8b949e] text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$19</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited URL tests",
              "50+ browser user agents",
              "Full-page screenshots",
              "Block & redirect detection",
              "CSV + JSON report export",
              "Email alerts on regressions"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Which browsers do you test?",
              a: "We test 50+ user agents including Chrome, Firefox, Safari, Edge, Opera, Brave, Lynx, w3m, Wget, curl, Googlebot, and many more niche and legacy browsers."
            },
            {
              q: "How does block detection work?",
              a: "Our headless farm sends real requests from each user agent and compares response codes, redirects, CAPTCHA pages, and rendered content to flag any browser-specific blocking."
            },
            {
              q: "Can I test sites protected by Cloudflare?",
              a: "Yes. We specifically designed BrowserCheck to surface Cloudflare Bot Fight Mode and similar WAF rules that silently block non-mainstream browsers."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} BrowserCheck. All rights reserved.
      </footer>
    </main>
  );
}

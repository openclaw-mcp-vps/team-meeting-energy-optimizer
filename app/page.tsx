export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] text-[#58a6ff] text-xs font-semibold tracking-wide uppercase border border-[#30363d]">
          For Team Leads &amp; Project Managers
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Schedule Meetings When Your Team{' '}
          <span className="text-[#58a6ff]">Actually Has Energy</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Analyze your team&apos;s productivity patterns and automatically find the best times for standups, brainstorms, and deep-work blocks — so every meeting counts.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Started — $10/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. No credit card required to try.</p>
      </section>

      {/* Stats bar */}
      <section className="border-y border-[#21262d] bg-[#161b22] py-8">
        <div className="max-w-3xl mx-auto px-6 grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-[#58a6ff]">38%</p>
            <p className="text-sm text-[#8b949e]">fewer wasted meetings</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#58a6ff]">2.4×</p>
            <p className="text-sm text-[#8b949e]">more productive deep work</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#58a6ff]">5 min</p>
            <p className="text-sm text-[#8b949e]">setup per team member</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-8">One plan. Everything included.</p>
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$10</p>
          <p className="text-[#8b949e] text-sm mb-6">per month, per team</p>
          <ul className="text-left space-y-3 mb-8 text-sm text-[#c9d1d9]">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Productivity pattern analysis</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Google Calendar &amp; Outlook sync</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Smart meeting time recommendations</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Up to 25 team members</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Weekly energy reports</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Start Free Trial
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#21262d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does it analyze team energy?</h3>
            <p className="text-[#8b949e] text-sm">We integrate with your calendar and optionally with tools like Slack or Jira to detect when your team is most active and focused, then surface those windows for scheduling.</p>
          </div>
          <div className="border border-[#21262d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Does it work with Google Calendar and Outlook?</h3>
            <p className="text-[#8b949e] text-sm">Yes. We support both Google Calendar and Microsoft Outlook via OAuth. Recommendations appear directly in your existing calendar workflow.</p>
          </div>
          <div className="border border-[#21262d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel anytime?</h3>
            <p className="text-[#8b949e] text-sm">Absolutely. Cancel from your account dashboard at any time. You keep access until the end of your billing period with no questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-6 text-center text-xs text-[#6e7681]">
        &copy; {new Date().getFullYear()} Team Meeting Energy Optimizer. All rights reserved.
      </footer>
    </main>
  )
}

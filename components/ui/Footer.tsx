export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-full bg-amber-500 flex items-center justify-center">
              <span className="text-xs font-black text-slate-950" style={{ fontFamily: "var(--font-playfair)" }}>F</span>
            </div>
            <span className="text-lg font-bold text-amber-400" style={{ fontFamily: "var(--font-playfair)" }}>
              Finvia
            </span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed max-w-[180px]">
            Redefining Finance Through Innovation. Your path to financial clarity.
          </p>
        </div>

        {/* Links */}
        {[
          { title: "Product", links: ["Solutions", "Analytics", "Markets", "AI Advisor"] },
          { title: "Company", links: ["About", "Careers", "Press", "Blog"] },
          { title: "Legal", links: ["Privacy", "Terms", "Security", "Compliance"] },
        ].map(({ title, links }) => (
          <div key={title}>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">{title}</h4>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-xs text-slate-500 hover:text-amber-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-slate-600">© 2026 Finvia Technologies. All rights reserved.</p>
        <p className="text-xs text-slate-600">
          Built with Next.js · Tailwind CSS · Framer Motion
        </p>
      </div>
    </footer>
  );
}

const navItems = [
  { label: "Simulation", href: "#simulation" },
  { label: "ML Models", href: "#ml-models" },
  { label: "Data Explorer", href: "#data-explorer" },
  { label: "Presentation", href: "#presentation" },
  { label: "Contributors", href: "#contributors" },
];

export default function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <a href="#simulation" className="text-base font-bold md:text-xl">
          Solar PV Digital Twin Simulation and Modeling
        </a>

        <nav className="hidden items-center gap-5 text-sm text-slate-300 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-yellow-300">
              {item.label}
            </a>
          ))}

          <a
            href="https://github.com/M-Talha-Farooqi/Solar_PV_Digital_Twin"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-slate-700 px-4 py-2 hover:border-yellow-300 hover:text-yellow-300"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}

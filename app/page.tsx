import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-cyan-100 selection:text-cyan-900">

      {/* HERO SECTION WITH GRID FLOW */}
      <section className="relative overflow-hidden px-6 py-24 md:py-32 border-b border-zinc-100">
        {/* Animated Background Layer */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-grid-slate-light" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,white_80%)]" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-50/50 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 rounded-full border border-cyan-100 bg-cyan-50/50 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
            <p className="text-[10px] font-bold tracking-[0.2em] text-cyan-700 uppercase">
              System_Status: Operational
            </p>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 text-zinc-900">
            Bentley Bond
          </h1>
          
          <p className="text-xl md:text-2xl text-zinc-600 mb-10 font-light max-w-2xl leading-relaxed">
            Full-Stack Systems & AI Engineer building 
            <span className="text-zinc-900 font-medium"> high-integrity architectures </span> 
            specializing in Agentic AI and FinTech Security.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#projects"
              className="px-8 py-4 bg-zinc-900 text-white rounded-md hover:bg-cyan-600 transition-all text-center font-bold uppercase tracking-widest text-xs shadow-xl shadow-zinc-200"
            >
              View_Systems
            </a>

            <a
              href="https://github.com/lgg6bentley"
              target="_blank"
              className="px-8 py-4 border border-zinc-200 rounded-md hover:border-zinc-900 hover:bg-zinc-50 transition-all text-center font-bold uppercase tracking-widest text-xs"
            >
              Source_Code
            </a>
          </div>
        </div>
      </section>

      {/* TECHNICAL FOCUS */}
      <section className="bg-zinc-50 py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6">Technical Focus</h2>
          <p className="text-zinc-700 text-lg leading-relaxed mb-10">
            Based in Mississauga, I specialize in building "high-trust" software. 
            I prioritize data integrity, RAG pipeline optimization, and sub-100ms 
            latency observability for distributed environments.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-[11px] uppercase tracking-wider">
            {[
              "TypeScript / Python", "Next.js 15 / FastAPI", 
              "PostgreSQL / pgvector", "Redis / WebSockets",
              "LangChain / LLMs", "Docker / Kubernetes",
              "InfluxDB / Timeseries", "CI/CD / Terraform"
            ].map((tech) => (
              <div key={tech} className="p-4 border border-zinc-200 bg-white rounded flex items-center justify-center text-center text-zinc-600 hover:border-cyan-400 hover:text-cyan-600 transition-colors">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS GRID */}
      <section id="projects" className="py-24 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-12">Production-Grade Systems</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* UFC Fight Intel */}
          <div className="group border border-zinc-200 rounded-xl p-8 hover:shadow-2xl transition-all hover:-translate-y-1 bg-white">
            <div className="flex justify-between items-start mb-6 font-mono">
              <h3 className="text-xl font-bold">UFC Fight Intel</h3>
              <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-600 bg-cyan-50 px-2 py-1 rounded">AI & RAG</span>
            </div>
            <p className="text-zinc-600 mb-6 leading-relaxed">
              Agentic intelligence engine utilizing RAG to analyze fighter matchups with semantic stylistic memory and vector-based reasoning.
            </p>
            <a href="https://github.com/lgg6bentley/ufc-fight-intel" className="inline-flex items-center text-cyan-600 hover:underline font-bold text-sm uppercase tracking-widest">
              Review Architecture →
            </a>
          </div>

          {/* AuditArmor */}
          <div className="group border border-zinc-200 rounded-xl p-8 hover:shadow-2xl transition-all hover:-translate-y-1 bg-white">
            <div className="flex justify-between items-start mb-6 font-mono">
              <h3 className="text-xl font-bold">AuditArmor</h3>
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2 py-1 rounded">FinTech Security</span>
            </div>
            <p className="text-zinc-600 mb-6 leading-relaxed">
              Security dashboard featuring weighted anomaly detection and immutable audit trails for high-integrity financial transaction data.
            </p>
            <a href="https://github.com/lgg6bentley/audit-armor" className="inline-flex items-center text-cyan-600 hover:underline font-bold text-sm uppercase tracking-widest">
              Review Architecture →
            </a>
          </div>

          {/* PulseStream */}
          <div className="group border border-zinc-200 rounded-xl p-8 hover:shadow-2xl transition-all hover:-translate-y-1 bg-white">
            <div className="flex justify-between items-start mb-6 font-mono">
              <h3 className="text-xl font-bold">PulseStream</h3>
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-2 py-1 rounded">Real-Time Ops</span>
            </div>
            <p className="text-zinc-600 mb-6 leading-relaxed">
              Distributed observability pipeline using WebSockets and Redis to synchronize live infrastructure metrics at scale.
            </p>
            <a href="https://github.com/lgg6bentley/pulse-stream" className="inline-flex items-center text-cyan-600 hover:underline font-bold text-sm uppercase tracking-widest">
              Review Architecture →
            </a>
          </div>
        </div>
      </section>

      {/* CORE PRINCIPLES */}
      <section className="py-24 px-6 bg-zinc-900 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="relative z-10 max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold mb-12 border-l-4 border-cyan-500 pl-6">Engineering Principles</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {[
              { title: "Security-First Data", desc: "Prioritizing append-only ledgers and RLS to ensure data integrity and strict isolation." },
              { title: "Agentic Automation", desc: "Building systems that reason. Integrating LLMs into async workflows for multi-step logic." },
              { title: "Observability & State", desc: "Real-time state synchronization and time-series analysis for live data alignment." },
              { title: "Atomic Execution", desc: "Handling high-concurrency environments via Redis locking and ACID transactions." }
            ].map((principle) => (
              <div key={principle.title} className="space-y-3">
                <h3 className="text-xl font-bold text-cyan-400 font-mono tracking-tighter">[{principle.title}]</h3>
                <p className="text-zinc-400 leading-relaxed">{principle.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="py-24 px-6 bg-white text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-4xl font-bold mb-6 tracking-tighter">Ready to Build?</h2>
          <p className="text-zinc-500 mb-10 text-lg">Available for technical partnerships and software engineering roles.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact" className="px-10 py-4 bg-cyan-600 text-white rounded font-bold uppercase tracking-widest text-xs hover:bg-cyan-500 transition-all">
              Initialize Contact
            </Link>
            <a href="/resume.pdf" download className="px-10 py-4 border border-zinc-200 rounded font-bold uppercase tracking-widest text-xs hover:bg-zinc-50 transition-all">
              Download_CV
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}

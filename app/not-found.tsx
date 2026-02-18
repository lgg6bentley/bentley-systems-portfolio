export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-zinc-950 text-white px-6 font-mono">
      
      {/* GLITCH ICON */}
      <div className="mb-8 relative">
        <div className="text-8xl font-black text-zinc-900 absolute -top-1 -left-1 opacity-50 animate-pulse">
          404
        </div>
        <div className="text-8xl font-black text-cyan-500 relative z-10">
          404
        </div>
      </div>

      <h2 className="text-xl md:text-2xl font-bold mb-4 tracking-tighter text-center uppercase">
        [ ERROR_LOG: PAGE_NOT_SYNCHRONIZED ]
      </h2>

      <div className="max-w-md w-full border border-zinc-800 bg-zinc-900/30 p-6 mb-8 text-sm leading-relaxed">
        <p className="text-zinc-500 mb-4">
          <span className="text-red-500">CRITICAL:</span> The requested resource could not be retrieved from the server. The data packet may have been dropped or moved to a secure directory.
        </p>
        <p className="text-cyan-600">
          {'>'} SUGGESTED_ACTION: RE-ROUTE TO MAIN_DASHBOARD
        </p>
      </div>

      <a
        href="/"
        className="px-8 py-3 bg-white text-zinc-950 font-bold uppercase tracking-widest text-xs hover:bg-cyan-400 transition-all border border-white"
      >
        EXECUTE: RETURN_HOME
      </a>

      {/* SUBTLE DECORATION */}
      <p className="mt-12 text-[10px] text-zinc-700 uppercase tracking-[0.4em]">
        Bentley_Bond // Persistence_Layer
      </p>
    </main>
  );
}

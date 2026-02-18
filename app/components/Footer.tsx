import { FaXTwitter, FaLinkedin, FaGithub, FaTerminal } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="py-12 bg-white text-zinc-500 text-[10px] tracking-[0.2em] uppercase border-t border-zinc-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* SYSTEM STATUS */}
          <div className="flex items-center gap-4 order-2 md:order-1">
            <span className="flex items-center gap-2">
              <FaTerminal className="text-cyan-600" /> 
              PERSISTENCE_LAYER: ACTIVE
            </span>
            <span className="hidden md:inline text-zinc-300">|</span>
            <span>MISSISSAUGA_HQ</span>
          </div>

          {/* SOCIALS */}
          <div className="flex justify-center gap-8 text-lg text-zinc-400 order-1 md:order-2">
            <a
              href="https://github.com/lgg6bentley"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-600 transition-colors"
              title="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/bentley-bond-89b39a375/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-600 transition-colors"
              title="LinkedIn"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://x.com/yourhandle"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-600 transition-colors"
              title="X (Twitter)"
            >
              <FaXTwitter />
            </a>
          </div>

          {/* COPYRIGHT */}
          <div className="order-3 text-zinc-400">
            © {new Date().getFullYear()} // BENTLEY_BOND
          </div>
        </div>
        
        {/* SUBTLE BUILD VERSION */}
        <div className="mt-8 text-center text-zinc-300 lowercase tracking-normal">
          v2.0.26-stable // build:optimized
        </div>
      </div>
    </footer>
  );
}

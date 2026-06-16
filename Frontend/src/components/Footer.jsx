export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        <p className="text-zinc-400 text-sm sm:text-base text-center md:text-left">
          © 2026 Spotify Clone. All rights reserved.
        </p>

        <div className="flex flex-wrap justify-center md:justify-end gap-4 sm:gap-6 text-zinc-400 text-sm sm:text-base">
          <a
            href="#"
            className="hover:text-white transition-colors duration-300"
          >
            Privacy
          </a>

          <a
            href="#"
            className="hover:text-white transition-colors duration-300"
          >
            Terms
          </a>

          <a
            href="#"
            className="hover:text-white transition-colors duration-300"
          >
            Cookies
          </a>
        </div>
      </div>
    </footer>
  );
}
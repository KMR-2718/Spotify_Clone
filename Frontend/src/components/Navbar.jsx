import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Navbar */}
        <div className="h-16 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-green-500 flex items-center justify-center font-bold text-black">
              S
            </div>

            <span className="font-bold text-xl sm:text-2xl">
              Spotify
            </span>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
            <li className="cursor-pointer hover:text-green-500 transition-colors">
              Premium
            </li>

            <li className="cursor-pointer hover:text-green-500 transition-colors">
              Support
            </li>

            <li className="cursor-pointer hover:text-green-500 transition-colors">
              Download
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-zinc-800 transition"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? "max-h-60 pb-4" : "max-h-0"
          }`}
        >
          <ul className="flex flex-col gap-4 pt-2 text-sm font-medium">
            <li className="cursor-pointer hover:text-green-500 transition-colors">
              Premium
            </li>

            <li className="cursor-pointer hover:text-green-500 transition-colors">
              Support
            </li>

            <li className="cursor-pointer hover:text-green-500 transition-colors">
              Download
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
}
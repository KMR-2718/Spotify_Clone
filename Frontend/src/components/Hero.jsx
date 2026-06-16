export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-green-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 md:py-32 lg:py-36 text-center">
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
          Listening is
          <span className="block sm:inline text-green-500">
            {" "}everything
          </span>
        </h1>

        <p className="mt-4 sm:mt-6 text-zinc-300 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
          Millions of songs and podcasts
        </p>

        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          
          <button
            className="
              w-full sm:w-auto
              max-w-xs
              bg-green-500 text-black
              px-6 sm:px-8
              py-3 sm:py-4
              rounded-full
              font-bold
              text-sm sm:text-base
              hover:scale-105
              transition-transform
              duration-300
            "
          >
            Get Spotify Free
          </button>

          <button
            className="
              w-full sm:w-auto
              max-w-xs
              border border-white
              px-6 sm:px-8
              py-3 sm:py-4
              rounded-full
              font-bold
              text-sm sm:text-base
              hover:bg-white
              hover:text-black
              transition-all
              duration-300
            "
          >
            View Premium Plans
          </button>

        </div>
      </div>
    </section>
  );
}
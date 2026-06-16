export default function CTA() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight">
        Ready to start listening?
      </h2>

      <p className="text-zinc-400 mt-4 sm:mt-6 max-w-xl mx-auto text-sm sm:text-base lg:text-lg">
        Join millions of listeners enjoying their favorite music every day.
      </p>

      <button
        className="
          mt-8 sm:mt-10
          bg-green-500 text-black
          px-6 sm:px-8 lg:px-10
          py-3 sm:py-4
          rounded-full
          font-bold
          text-sm sm:text-base
          w-full sm:w-auto
          max-w-xs
          hover:scale-105
          transition-transform
          duration-300
        "
      >
        Get Spotify Free
      </button>
    </section>
  );
}
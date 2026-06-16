const playlists = [
  "Today's Top Hits",
  "RapCaviar",
  "Chill Hits",
  "Rock Classics",
  "Mood Booster",
  "Discover Weekly",
];

export default function Playlists() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-10 sm:mb-12 lg:mb-16">
          Popular Playlists
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {playlists.map((playlist, index) => (
            <div
              key={index}
              className="
                bg-zinc-900
                rounded-2xl sm:rounded-3xl
                p-5 sm:p-6 lg:p-8
                cursor-pointer
                hover:scale-105
                hover:bg-zinc-800
                transition-all
                duration-300
              "
            >
              {/* Playlist Cover */}
              <div
                className="
                  w-full
                  h-40 sm:h-48 lg:h-56
                  rounded-xl sm:rounded-2xl
                  bg-gradient-to-br
                  from-green-500
                  to-green-700
                  mb-4 sm:mb-6
                "
              />

              <h3 className="font-bold text-lg sm:text-xl">
                {playlist}
              </h3>

              <p className="text-zinc-400 text-sm sm:text-base mt-2">
                Spotify Playlist
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
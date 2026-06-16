import { Music, Headphones, Podcast } from "lucide-react";

const features = [
  {
    icon: Music,
    title: "Play Your Favorites",
    description: "Listen to millions of songs anytime.",
  },
  {
    icon: Podcast,
    title: "Podcasts",
    description: "Discover trending podcasts worldwide.",
  },
  {
    icon: Headphones,
    title: "High Quality",
    description: "Enjoy crystal clear audio.",
  },
];

export default function Features() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-10 sm:mb-12 lg:mb-16">
          Why Spotify?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="
                  bg-zinc-900
                  p-6 sm:p-8
                  rounded-2xl sm:rounded-3xl
                  hover:bg-zinc-800
                  hover:-translate-y-2
                  transition-all
                  duration-300
                "
              >
                <Icon
                  className="text-green-500 mb-4 sm:mb-6"
                  size={32}
                />

                <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                  {feature.title}
                </h3>

                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
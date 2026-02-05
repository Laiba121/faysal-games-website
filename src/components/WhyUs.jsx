import { Lightbulb, Palette, Target } from "lucide-react";

export default function WhyUs() {
  const cards = [
    {
      title: "Fresh Ideas",
      desc: "We turn imagination into action, creating immersive worlds where every player shapes their own destiny.",
      icon: <Lightbulb className="w-8 h-8 text-yellow-400" />,
    },
    {
      title: "Creative Design",
      desc: "Every design tells a story — crafted with passion, powered by imagination, and brought to life through play.",
      icon: <Palette className="w-8 h-8 text-pink-400" />,
    },
    {
      title: "On-Time Schedule",
      desc: "We value your time — delivering every project with precision, passion, and commitment to deadlines.",
      icon: <Target className="w-8 h-8 text-red-400" />,
    },
  ];

  return (
    <section
      id="why-us"
      className="bg-gradient-to-b from-[#020b12] via-[#041722] to-[#020b12] text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Why Choose Us
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-sm sm:text-base md:text-lg">
            Choose Faysal Games Studios — where innovation meets imagination, and
            every game shatters limits to create unforgettable adventures.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-gradient-to-br from-[#2b1a3d] via-[#1a2433] to-[#0c1b26]
                         rounded-2xl p-8 min-h-[260px]
                         shadow-lg hover:shadow-[0_0_30px_rgba(128,90,213,0.3)]
                         transition-all duration-300"
            >
              {/* ICON */}
              <div className="mb-6">{card.icon}</div>

              {/* TITLE */}
              <h3 className="text-xl font-semibold mb-4">
                {card.title}
              </h3>

              {/* DESC */}
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

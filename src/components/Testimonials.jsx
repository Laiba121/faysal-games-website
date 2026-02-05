import { FaStar } from "react-icons/fa";

export default function Testimonials() {
  const testimonials = [
    {
      text: "Broken Glass Games creates worlds unlike any other. Every game is immersive and unforgettable!",
      name: "Noah L. Player",
    },
    {
      text: "The creativity and attention to detail in their games are simply outstanding. Truly next-level experiences.",
      name: "Emma T. Player",
    },
    {
      text: "Each release feels fresh and exciting. Their dedication to storytelling and design is unmatched.",
      name: "Ava S. Gamer",
    },
  ];

  return (
    <section
      id="testimonials"
      className="relative bg-gradient-to-b from-[#020b12] via-[#071a28] to-[#020b12] text-white py-28 overflow-hidden"
    >
      {/* HEADER */}
      <div className="text-center max-w-3xl mx-auto px-6 mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          Our Client Around <br /> The World
        </h2>
        <p className="text-gray-400 text-sm sm:text-base md:text-lg">
          We proudly collaborate with global partners, delivering innovative
          gaming solutions that inspire, engage, and entertain players across
          every continent.
        </p>
      </div>

    

      {/* TESTIMONIAL CARDS */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="bg-gradient-to-br from-[#2b1a3d] via-[#1a2433] to-[#0c1b26]
                       rounded-2xl p-8 shadow-lg text-center"
          >
            <p className="text-gray-300 text-sm sm:text-base mb-6 italic">
              “{t.text}”
            </p>

            <div className="flex justify-center gap-1 mb-4 text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>

            <p className="font-semibold">{t.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}


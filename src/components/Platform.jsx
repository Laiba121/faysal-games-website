import {
  FaSteam,
  FaPlaystation,
  FaGooglePlay,
} from "react-icons/fa";
import { SiNintendo } from "react-icons/si";

export default function Platforms() {
  const platforms = [
    {
      name: "Steam",
      icon: <FaSteam size={42} />,
      bg: "from-blue-500 to-cyan-400",
    },
    {
      name: "Playstation",
      icon: <FaPlaystation size={42} />,
      bg: "from-purple-500 to-pink-400",
    },
    {
      name: "Play Store",
      icon: <FaGooglePlay size={42} />,
      bg: "from-pink-500 to-fuchsia-400",
    },
    {
      name: "Switch",
      icon: <SiNintendo size={42} />,
      bg: "from-teal-400 to-cyan-500",
    },
  ];

  return (
    <section
      id="platforms"
      className="bg-gradient-to-b from-[#020b12] via-[#041722] to-[#020b12] text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* LEFT */}
        <div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-10 leading-tight">
            We Build Game For <br /> This Platform
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-md">
            {platforms.map((p) => (
              <div
                key={p.name}
                className={`bg-gradient-to-br ${p.bg}
                            rounded-2xl p-8 flex flex-col items-center justify-center
                            shadow-lg hover:scale-105 transition-transform duration-300`}
              >
                <div className="mb-4 text-white">
                  {p.icon}
                </div>
                <span className="text-lg font-semibold">
                  {p.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-6">
          <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed">
            We develop high-performance, visually stunning games optimized for
            multiple platforms — from PC and consoles to mobile and VR —
            ensuring seamless experiences that connect players across every
            device and world.
          </p>

          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="/images/platform-preview.jpg"
              alt="Game Preview"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

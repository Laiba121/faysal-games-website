import { useState } from "react";

export default function Projects() {
  const [lightbox, setLightbox] = useState(null);

  const projects = [
    { img: "/images/soccer.jpg" },
    { img: "/images/mart.jpg" },
    { img: "/images/cat.jpg" },
    { img: "/images/child.jpg" },
    { img: "/images/gangster.jpg" },
  ];

  return (
    <section
      id="projects"
      className="relative bg-[#0a0f1d] text-white py-10 sm:py-16 md:py-24 px-4 sm:px-6 md:px-10 overflow-hidden"
    >
      {/* Decorative floating shapes */}
      <div className="absolute top-0 left-0 w-56 sm:w-72 h-56 sm:h-72 bg-gradient-to-tr from-purple-400 via-cyan-400 to-blue-500 rounded-full blur-3xl -z-10 animate-float-slow" />
      <div className="absolute bottom-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-gradient-to-bl from-cyan-400 via-blue-500 to-purple-400 rounded-full blur-3xl -z-10 animate-float-slow" />

      {/* Heading */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center mb-12 sm:mb-16 font-playfair font-bold tracking-wide text-gradient">
        Latest <span className="text-cyan-400">Projects</span>
      </h1>

      {/* Project Images */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 md:gap-12 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="relative group rounded-3xl overflow-hidden shadow-lg cursor-pointer"
            onClick={() => setLightbox(project.img)}
          >
            <img
              src={project.img}
              alt={`Project ${index + 1}`}
              className="w-full h-64 sm:h-64 md:h-72 lg:h-64 object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ))}
      </div>

      {/* Lightbox Fullscreen */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/90 flex justify-center items-center z-50 cursor-pointer"
          onClick={() => setLightbox(null)}
        >
          <img
            src={lightbox}
            alt="Full Screen Project"
            className="max-h-[90%] max-w-[90%] object-contain"
          />
        </div>
      )}

      {/* Animations */}
      <style jsx>{`
        @keyframes float-slow {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }

        .text-gradient {
          background: linear-gradient(90deg, #913DC2, #5CCCC6, #0286df);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </section>
  );
}

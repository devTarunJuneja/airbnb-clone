import React, { useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import villaNight from "C:/Users/HP/Downloads/airbnb-clone/client/dist/assets/image.webp";
import privatePool from "C:/Users/HP/Downloads/airbnb-clone/client/dist/assets/privatePool.jpg";
import tropicalBeach from "C:/Users/HP/Downloads/airbnb-clone/client/dist/assets/tropicalBeach.jpg";

const SLIDES = [
  {
    image: villaNight,
    title: "Find Your Perfect Stay",
    subtitle: "Explore amazing homes and experiences around the world."
  },
  {
    image: privatePool,
    title: "Private Pool Paradise",
    subtitle: "Relax in luxury. Dive into your own private oasis."
  },
  {
    image: tropicalBeach,
    title: "Your Adventure Starts Here",
    subtitle: "Discover breathtaking beaches and unforgettable escapes."
  }
];

export default function HeroSection() {
  useEffect(() => {
    const img = new Image();
    img.src = SLIDES[0].image;
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 5500,
    speed: 900,
    fade: true,
    arrows: false,
    lazyLoad: "progressive",
    pauseOnHover: false
  };

  return (
    <>
      {/* Import Google Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500&display=swap"
        rel="stylesheet"
      />

      <style>{`
        @keyframes kenburns {
          0% { transform: scale(1) translateY(0); }
          50% { transform: scale(1.1) translateY(-2%); }
          100% { transform: scale(1) translateY(0); }
        }
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .hero-slide-bg {
          animation: kenburns 18s ease-in-out infinite;
          transform-origin: center;
        }
        .fade-in-up {
          animation: fadeInUp 1s ease-out forwards;
        }
        .hero-slick .slick-list { margin: 0 !important; padding: 0 !important; }
        .hero-slick .slick-track { display: flex !important; }
        .hero-slick .slick-slide { float: none !important; display: flex !important; padding: 0 !important; margin: 0 !important; }
        .hero-slick .slick-slide > div { flex: 1 0 100%; }
        .hero-slick .slick-dots { bottom: 20px; }
      `}</style>

      <section
        className="overflow-hidden relative"
        style={{
          width: "100vw",
          position: "relative",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
        <div className="hero-slick">
          <Slider {...settings}>
            {SLIDES.map((s, i) => (
              <div key={i} className="h-[90vh] md:h-screen relative overflow-hidden">
                {/* Background image */}
                <div
                  className="absolute inset-0 bg-center bg-cover hero-slide-bg"
                  style={{ backgroundImage: `url(${s.image})` }}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />

                {/* Left-aligned text */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="relative h-full">
                    <div
                      className="absolute left-6 md:left-16 top-[52%] transform -translate-y-1/2 pointer-events-auto"
                    >
                      <h1
                        className="fade-in-up text-white font-medium leading-[1.05] drop-shadow-2xl text-[clamp(2rem,5vw,4rem)] max-w-[760px]"
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontStyle: "italic",
                          letterSpacing: "0.5px"
                        }}
                      >
                        {s.title}
                      </h1>

                      <p
                        className="fade-in-up mt-4 text-white/90 text-[clamp(1rem,2vw,1.4rem)] max-w-lg"
                        style={{ animationDelay: "0.2s", animationFillMode: "both" }}
                      >
                        {s.subtitle}
                      </p>

                      <a
                        href="#places-grid"
                        className="fade-in-up mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#FF5A6A] to-[#FF385C] px-8 py-4 text-white font-semibold shadow-lg hover:scale-105 transition-transform duration-300"
                        style={{ animationDelay: "0.4s", animationFillMode: "both" }}
                      >
                        Explore stays
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M5 12h14" strokeLinecap="round" strokeLinejoin="round"></path>
                          <path d="M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </Slider>
        </div>
      </section>
    </>
  );
}
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { BIKE_CATEGORIES } from "../../data";
import { useTheme } from "@/context/ThemeContext";

export function BikeCategories() {
  const [hovered, setHovered] = useState<string | null>(null);
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">

        {/* ── HEADER ───────────────────────────── */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <p
              className="text-[#f5a623] mb-2 uppercase tracking-widest"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: "0.78rem",
              }}
            >
              Browse by Type
            </p>

            <h2
              className="text-foreground"
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 800,
                fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              }}
            >
              Find Your Perfect Ride
            </h2>

            <p
              className="text-muted-foreground mt-2 max-w-lg"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.95rem",
              }}
            >
              From breezy city scooters to rugged mountain beasts — every bike for every journey.
            </p>
          </div>

          <button
            onClick={() => navigate("/bikes")}
            className="hidden md:flex items-center gap-2 text-primary border border-primary px-5 py-2.5 rounded-full hover:bg-primary hover:text-primary-foreground transition-all text-sm"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
            }}
          >
            View All
            <ArrowRight size={15} />
          </button>
        </div>

        {/* ── GRID ───────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {BIKE_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              onClick={() => navigate(`/bikes/${cat.id}`)}
              onMouseEnter={() => setHovered(cat.id)}
              onMouseLeave={() => setHovered(null)}
              className="group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border"
              style={{
                background: isDark
                  ? "linear-gradient(180deg, rgba(24, 24, 27, 0.98) 0%, rgba(15, 23, 42, 0.94) 100%)"
                  : cat.color,
                borderColor: isDark ? "rgba(148, 163, 184, 0.14)" : "rgba(26, 92, 56, 0.08)",
                boxShadow: isDark
                  ? "0 18px 40px rgba(0, 0, 0, 0.35)"
                  : "0 12px 30px rgba(15, 23, 42, 0.08)",
              }}
            >
              {/* TAG */}
              <div className="absolute top-3 left-3 z-10">
                <span
                  className="backdrop-blur-sm px-2.5 py-1 rounded-full"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.68rem",
                    background: isDark ? "rgba(15, 23, 42, 0.7)" : "rgba(255, 255, 255, 0.9)",
                    color: isDark ? "#e2e8f0" : "#1a5c38",
                    border: isDark ? "1px solid rgba(148, 163, 184, 0.16)" : "none",
                  }}
                >
                  {cat.tag}
                </span>
              </div>

              {/* IMAGE */}
             <div
               className="h-48 sm:h-56 md:h-64 overflow-hidden rounded-2xl flex items-center justify-center"
               style={{
                 background: isDark
                   ? "linear-gradient(180deg, rgba(15, 23, 42, 0.28) 0%, rgba(15, 23, 42, 0.08) 100%)"
                   : cat.color,
               }}
             >
               <img
                 src={cat.img}
                 alt={cat.name}
                 className="w-full h-full object-contain md:object-cover transition-transform duration-300 group-hover:scale-105"
               />
             </div>
              {/* INFO */}
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3
                      className=""
                      style={{
                        fontFamily: "'Outfit', sans-serif",
                        fontWeight: 700,
                        fontSize: "1.1rem",
                        color: isDark ? "#f8fafc" : "#111827",
                      }}
                    >
                      {cat.name}
                    </h3>

                    <p
                      className="text-xs mt-0.5"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        color: isDark ? "#cbd5e1" : "#6b7280",
                      }}
                    >
                      {cat.desc}
                    </p>
                  </div>

                  <div className="text-right">
                    <p
                      className=""
                      style={{
                        fontFamily: "'Outfit', sans-serif",
                        fontWeight: 800,
                        fontSize: "1rem",
                        color: isDark ? "#86efac" : "#1a5c38",
                      }}
                    >
                      {cat.price}
                    </p>
                    <p
                      className="text-xs"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        color: isDark ? "#cbd5e1" : "#6b7280",
                      }}
                    >
                      /day
                    </p>
                  </div>
                </div>

                {/* BUTTON */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/bikes/${cat.id}`);
                  }}
                  className="mt-3 w-full py-2 rounded-xl text-sm transition-all flex items-center justify-center gap-1.5"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    background:
                      hovered === cat.id
                        ? isDark
                          ? "#86efac"
                          : "#1a5c38"
                        : isDark
                          ? "rgba(134, 239, 172, 0.12)"
                          : "rgba(26,92,56,0.08)",
                    color: hovered === cat.id
                      ? isDark
                        ? "#052e16"
                        : "white"
                      : isDark
                        ? "#86efac"
                        : "#1a5c38",
                  }}
                >
                  Explore {cat.name}s
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
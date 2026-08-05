import { Star } from "lucide-react";
import { TEAM, STATS } from "@/lib/data";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5" style={{ color: i < rating ? "#facc15" : "#e5e7eb", fill: i < rating ? "#facc15" : "#e5e7eb" }} />
      ))}
    </div>
  );
}

export default function TeamSection() {
  return (
    <section className="section-padding" style={{ background: "var(--color-cream)" }}>
      <div className="container-custom">
        <div className="text-center mb-14">
          <p className="section-label mb-3">Our Experts</p>
          <h2 className="section-title mb-4">Meet Our Team</h2>
          <p className="max-w-xl mx-auto" style={{ color: "rgba(27,45,35,0.6)" }}>Passionate professionals dedicated to making your garden thrive.</p>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-14">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center bg-white rounded-2xl p-6 shadow-sm">
              <p className="text-4xl font-bold mb-1" style={{ fontFamily: "var(--font-display)", color: "var(--color-primary)" }}>{stat.value}</p>
              <p className="text-sm" style={{ color: "rgba(27,45,35,0.6)" }}>{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((member) => (
            <div key={member.name} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <h3 className="font-semibold mb-0.5" style={{ color: "var(--color-dark)" }}>{member.name}</h3>
                <p className="text-sm mb-3" style={{ color: "var(--color-primary)" }}>{member.role}</p>
                <div className="flex items-center gap-2">
                  <StarRating rating={member.rating} />
                  <span className="text-xs" style={{ color: "rgba(27,45,35,0.4)" }}>({member.reviews})</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

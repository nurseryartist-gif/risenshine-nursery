const stats = [
  { value: "56+",  label: "Years of Experience",   icon: "🏆" },
  { value: "2.5K+", label: "Happy Customers",      icon: "😊" },
  { value: "150+", label: "Projects Completed",    icon: "✅" },
  { value: "98%",  label: "Customer Satisfaction", icon: "⭐" },
];

export default function StatsSection() {
  return (
    <section className="py-16" style={{ background: "var(--color-primary)" }}>
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl mb-2">{stat.icon}</div>
              <p className="text-4xl md:text-5xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-display)" }}>{stat.value}</p>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

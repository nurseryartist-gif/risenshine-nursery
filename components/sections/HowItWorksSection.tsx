import { STEPS } from "@/lib/data";

export default function HowItWorksSection() {
  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="container-custom">
        <div className="relative overflow-hidden mb-16 py-4 rounded-2xl" style={{ background: "var(--color-cream)" }}>
          <div className="flex gap-12 whitespace-nowrap" style={{ animation: "ticker 20s linear infinite" }}>
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex items-center gap-6 shrink-0">
                {["How It Works", "Working Process", "Our Approach", "Step by Step"].map((text) => (
                  <span key={text} className="flex items-center gap-3 text-xl font-semibold" style={{ color: "rgba(27,45,35,0.3)", fontFamily: "var(--font-display)" }}>
                    {text}
                    <span className="text-2xl" style={{ color: "var(--color-accent)" }}>✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            {STEPS.map((step, i) => (
              <div key={step.number} className="group flex gap-6 p-5 rounded-2xl transition-colors duration-200 hover:bg-stone-50">
                <div className="relative shrink-0">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center transition-colors duration-200 group-hover:bg-green-700" style={{ background: "rgba(45,106,79,0.1)" }}>
                    <span className="font-bold text-lg transition-colors duration-200 group-hover:text-white" style={{ fontFamily: "var(--font-display)", color: "var(--color-primary)" }}>
                      {step.number}
                    </span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-px h-8 mt-1" style={{ background: "rgba(45,106,79,0.2)" }} />
                  )}
                </div>
                <div className="pt-2">
                  <h3 className="font-semibold text-lg mb-2" style={{ color: "var(--color-dark)" }}>{step.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(27,45,35,0.6)" }}>{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="relative">
            <div className="rounded-3xl overflow-hidden aspect-[4/5]">
              <img src="https://images.unsplash.com/photo-1599685315640-4a3e7e35b2e1?w=600&h=750&fit=crop" alt="Gardener at work" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -left-8 bottom-12 bg-white rounded-2xl shadow-2xl p-5 max-w-xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(45,106,79,0.1)" }}>
                  <span className="font-bold" style={{ color: "var(--color-primary)" }}>✓</span>
                </div>
                <div>
                  <p className="font-semibold text-sm" style={{ color: "var(--color-dark)" }}>Project Complete</p>
                  <p className="text-xs" style={{ color: "rgba(27,45,35,0.5)" }}>Backyard transformation</p>
                </div>
              </div>
              <div className="flex -space-x-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold" style={{ background: "rgba(45,106,79,0.2)", color: "var(--color-primary)" }}>
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white" style={{ background: "var(--color-primary)" }}>+3</div>
              </div>
              <p className="text-xs mt-2" style={{ color: "rgba(27,45,35,0.5)" }}>Team members assigned</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

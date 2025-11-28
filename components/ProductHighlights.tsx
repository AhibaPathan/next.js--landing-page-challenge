"use client";

export default function ProductHighlights() {
  const highlights = [
    {
      title: "AI Driving Assistance",
      description:
        "Adaptive intelligence that enhances safety and decision-making on the road.",
      icon: "🤖",
    },
    {
      title: "Instant Remote Controls",
      description:
        "Lock, unlock, or activate key features right from your smartphone.",
      icon: "📱",
    },
    {
      title: "Advanced Security Layers",
      description:
        "End-to-end encryption ensuring complete protection of your data and vehicle.",
      icon: "🛡️",
    },
    {
      title: "Personalized Automation",
      description:
        "Customize automation based on your habits and driving patterns.",
      icon: "⚙️",
    },
  ];

  return (
    <section className="py-28 bg-black text-white relative overflow-hidden">
      {/* Soft Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1e2a46_0%,transparent_60%)] opacity-60"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-6">
          Product Highlights
        </h2>
        <p className="text-gray-300 mb-14 max-w-3xl mx-auto text-lg">
          Cutting-edge features engineered to deliver next-gen automation to every vehicle.
        </p>

        {/* Highlights Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 
              transition-all duration-300 hover:-translate-y-2 hover:shadow-blue-500/20 hover:bg-white/10"
            >
              {/* Glow */}
              <div className="absolute -top-4 -right-4 h-14 w-14 bg-blue-500/10 blur-2xl rounded-full group-hover:opacity-100 opacity-0 transition-opacity"></div>

              {/* Icon */}
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-2 text-white">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

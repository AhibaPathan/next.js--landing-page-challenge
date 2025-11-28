"use client";

export default function FeaturesSection() {
  const features = [
    {
      title: "Smart Vehicle Automation",
      description:
        "Automate essential vehicle functionalities for safer and smarter driving.",
      icon: "🚘",
      color: "text-blue-400",
    },
    {
      title: "Seamless Car Connectivity",
      description:
        "Integrates flawlessly with modern vehicle systems and connected networks.",
      icon: "🔗",
      color: "text-purple-400",
    },
    {
      title: "Real-Time AI Insights",
      description:
        "Monitor vehicle health and driving behavior with intelligent analytics.",
      icon: "🧠",
      color: "text-green-400",
    },
  ];

  return (
    <section id="features" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <h2 className="text-4xl font-bold text-center mb-16">
          Experience the Future of Driving
        </h2>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="relative p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 shadow-xl
              hover:shadow-blue-500/20 transition-all duration-300 hover:-translate-y-2"
            >
              {/* Floating Glow Circles */}
              <div className="absolute -top-6 -left-6 h-20 w-20 bg-blue-500/10 blur-3xl rounded-full"></div>
              <div className="absolute -bottom-6 -right-6 h-20 w-20 bg-purple-500/10 blur-3xl rounded-full"></div>

              {/* Icon */}
              <div className={`text-5xl mb-4 ${feature.color}`}>{feature.icon}</div>

              {/* Title */}
              <h3 className="text-2xl font-semibold mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 text-lg">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

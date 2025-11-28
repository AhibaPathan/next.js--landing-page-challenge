"use client";

export default function PricingSection() {
  const plans = [
    {
      name: "Starter",
      price: "₹499/mo",
      features: [
        "Basic Automation",
        "Mobile App Controls",
        "Standard Alerts",
        "Email Support",
      ],
      popular: false,
    },
    {
      name: "Pro",
      price: "₹999/mo",
      features: [
        "Advanced AI Automation",
        "Smart Vehicle Integration",
        "Premium Alerts & Insights",
        "Priority Support",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      features: [
        "Full AI Suite",
        "Fleet Automation",
        "Dedicated Manager",
        "Custom Integrations",
      ],
      popular: false,
    },
  ];

  return (
    <section className="py-28 bg-black text-white relative overflow-hidden">
      {/* Blue Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,#1b2b4a_0%,transparent_70%)] opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-6">Pricing</h2>
        <p className="text-gray-300 mb-14 max-w-2xl mx-auto">
          Designed for everyone — from individual car owners to enterprise fleets.
        </p>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative p-8 rounded-2xl border backdrop-blur-xl transition-all 
              bg-white/5 hover:bg-white/10 hover:-translate-y-3 hover:shadow-blue-500/20
              ${plan.popular ? "border-blue-500 shadow-xl scale-105" : "border-white/10"}`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-semibold px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              <h3 className="text-xl font-semibold mb-3">{plan.name}</h3>
              <p className="text-4xl font-bold text-blue-400 mb-6">{plan.price}</p>

              <ul className="text-sm text-gray-300 space-y-3 mb-8">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start justify-center gap-2">
                    <span className="text-blue-400">✔</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-xl font-medium transition 
                ${plan.popular 
                  ? "bg-blue-600 hover:bg-blue-500" 
                  : "bg-white/10 hover:bg-white/20"
                }`}
              >
                {plan.popular ? "Get Pro" : "Choose Plan"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

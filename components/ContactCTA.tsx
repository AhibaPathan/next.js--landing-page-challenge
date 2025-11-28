"use client";

import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="relative py-28 bg-background overflow-hidden">
      {/* Glow / Ambient Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,#3b82f620_0%,transparent_60%)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 z-10">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground tracking-tight">
            Get in Touch
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mt-3">
            Have questions or need a custom automation solution?  
            Our team is here to assist you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          
          {/* LEFT — Contact Info Cards */}
          <div className="grid gap-6">
            {[
              {
                icon: Mail,
                title: "Email Us",
                value: "support@autodrive.ai",
              },
              {
                icon: Phone,
                title: "Call Support",
                value: "+91 98765 43210",
              },
              {
                icon: MapPin,
                title: "Office Location",
                value: "Pune, Maharashtra, India",
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`flex items-center gap-4 p-6 rounded-2xl border border-primary/20 bg-background/40 backdrop-blur-md hover:border-primary transition`}
              >
                <item.icon className="w-8 h-8 text-primary" />
                <div>
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="text-muted-foreground text-sm">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT — Contact Form */}
          <div className="p-8 rounded-2xl bg-background/50 backdrop-blur-md border border-primary/30 shadow-lg">
            <form className="space-y-5">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-3 rounded-xl bg-background/60 border border-primary/20 text-foreground focus:border-primary outline-none"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 rounded-xl bg-background/60 border border-primary/20 text-foreground focus:border-primary outline-none"
              />
              <textarea
                placeholder="Your Message"
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-background/60 border border-primary/20 text-foreground focus:border-primary outline-none"
              />

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-white font-medium transition hover:brightness-110"
              >
                Send Message <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

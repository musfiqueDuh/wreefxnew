"use client";

import AnimatedSection from "./ParallaxWrapper";

const steps = [
  { title: "You Apply", desc: "Click the button and fill out a short form." },
  { title: "We Onboard", desc: "If it’s a fit, you pay the one-time fee and I start." },
  { title: "I Deliver", desc: "In 7 days, you get your report + Story Kit and a quick review call." },
  { title: "You Decide", desc: "Keep the assets or upgrade to a full monthly system." },
];

const Process = () => {
  return (
    <section className="py-20 bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-4 text-center">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-10">
            How It Works
          </h2>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
          {steps.map((s, i) => (
            <AnimatedSection key={s.title} delay={i * 150}>
              <div className="bg-gray-800/40 border border-gray-700 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-indigo-400 mb-2">
                  {s.title}
                </h3>
                <p className="text-gray-300 text-sm">{s.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;

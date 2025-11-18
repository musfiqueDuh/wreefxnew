"use client";

import AnimatedSection from "./ParallaxWrapper";

const faqs = [
  {
    q: "How is this different from a free audit?",
    a: "A free audit tells you what's wrong. This gives you the first step of the solution — a ready-to-use Product Story Kit.",
  },
  {
    q: "What if I don’t want to continue after 7 days?",
    a: "No problem! You keep the report and kit. It’s a one-time service with no obligation.",
  },
  {
    q: "What do you need from me to start?",
    a: "Just access to your website/social links and a short chat about your top-selling product.",
  },
];

const FAQ = () => {
  return (
    <section className="py-20 bg-gray-950 border-t border-gray-800">
      <div className="container mx-auto px-4 max-w-3xl">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-10">
            FAQ
          </h2>
        </AnimatedSection>

        <div className="space-y-6">
          {faqs.map((item, i) => (
            <AnimatedSection key={i} delay={i * 150}>
              <div className="border border-gray-800 bg-gray-900/40 rounded-xl p-5">
                <h3 className="text-lg font-semibold text-indigo-400 mb-2">
                  {item.q}
                </h3>
                <p className="text-gray-300 text-sm">{item.a}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

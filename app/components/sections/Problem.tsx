"use client";

import AnimatedSection from "./ParallaxWrapper";

const problems = [
  "😥 You have website traffic, but the 'Add to Cart' button isn't getting clicked.",
  "😥 Your product descriptions are boring and don't convince anyone.",
  "😥 You don't have time or skill to make engaging Reels and posts that actually sell.",
  "😥 Customers don't trust your brand because it looks unprofessional.",
  "😥 You're posting on social media, but it feels like shouting into a void.",
];

const Problem = () => {
  return (
    <section className="py-20 bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-4 text-center">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            The Problem You Face
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-12">
            You’re working hard but not seeing the sales you deserve.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          {problems.map((p, i) => (
            <AnimatedSection key={i} delay={i * 150}>
              <div className="bg-gray-800/40 border border-gray-700 rounded-xl p-5 text-left text-gray-300">
                {p}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problem;

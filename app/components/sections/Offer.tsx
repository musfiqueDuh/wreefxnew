"use client";

import AnimatedSection from "./ParallaxWrapper";

const Offer = () => {
  return (
    <section className="py-24 bg-gray-950">
      <div className="container mx-auto px-4 text-center">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Introducing: The 7-Day Conversion Catalyst
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-12">
            A no-fluff, one-time audit & action plan to unlock sales on your store.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="max-w-3xl mx-auto bg-gray-900/60 border border-gray-800 rounded-3xl shadow-xl p-8 text-left">
            <h3 className="text-2xl font-semibold text-indigo-400 mb-6">
              In Just 7 Days, You Will Receive:
            </h3>
            <ul className="space-y-4 text-gray-300">
              <li>
                <strong className="text-white">📊 The “Profit Leak” Report:</strong>{" "}
                A detailed analysis of your top 3 product pages and social media.
              </li>
              <li>
                <strong className="text-white">🧠 Product Story Kit:</strong> AI-powered
                copy, story-driven descriptions, and a short video script to convert buyers.
              </li>
              <li>
                <strong className="text-white">📞 15-Minute Strategy Call:</strong> Review
                findings, next steps, and optional upgrade path.
              </li>
            </ul>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Offer;


import React, { useRef, useEffect } from 'react';
import AnimatedText from '../components/AnimatedText';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AiConsultancyPage: React.FC = () => {
  const sectionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (sectionsRef.current) {
        const sections = sectionsRef.current.children;
        Array.from(sections).forEach(section => {
          gsap.from(section, {
            opacity: 0,
            y: 50,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
            }
          });
        });
      }
    }, sectionsRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="pt-24 pb-16 min-h-screen animate-fade-in">
      <div className="container mx-auto px-6">
        <AnimatedText text="AI Consultancy." className="text-4xl md:text-6xl font-extrabold text-brand-light mb-4" />
        <p className="text-lg text-gray-400 max-w-3xl mb-16">
          Leverage our expertise to integrate artificial intelligence into your business, driving innovation, efficiency, and growth. We offer tailored solutions across various domains.
        </p>

        <div ref={sectionsRef} className="space-y-16">
          {/* Section 1: Casos de uso */}
          <section id="use-cases" className="p-8 bg-brand-gray border border-gray-800 rounded-lg">
            <h2 className="text-3xl font-bold mb-4">
              <span className="text-brand-accent">01.</span> Casos de Uso (Use Cases)
            </h2>
            <p className="text-gray-300 leading-relaxed">
              We identify and implement high-impact AI use cases for your specific needs. From natural language processing for customer support to computer vision for quality control, we translate complex AI capabilities into tangible business value. Our process involves deep analysis of your operations to uncover opportunities for automation and intelligence.
            </p>
          </section>

          {/* Section 2: Laboratorio */}
          <section id="laboratory" className="p-8 bg-brand-gray border border-gray-800 rounded-lg">
            <h2 className="text-3xl font-bold mb-4">
              <span className="text-brand-accent">02.</span> Laboratorio (AI Lab as a Service)
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Access our R&D capabilities to prototype and validate new AI concepts without the overhead of building an in-house team. We help you explore emerging trends, conduct feasibility studies, and develop proof-of-concepts, turning ambitious ideas into market-ready innovations.
            </p>
          </section>

          {/* Section 3: Soluciones para la industria financiera */}
          <section id="finance-solutions" className="p-8 bg-brand-gray border border-gray-800 rounded-lg">
            <h2 className="text-3xl font-bold mb-4">
              <span className="text-brand-accent">03.</span> Soluciones para la Industria Financiera
            </h2>
            <p className="text-gray-300 leading-relaxed">
              We provide specialized AI solutions for the financial sector. Our expertise includes algorithmic trading strategies, fraud detection systems, credit risk assessment models, and personalized financial advisory platforms. We help financial institutions enhance security, optimize performance, and deliver superior customer experiences through data-driven intelligence.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AiConsultancyPage;

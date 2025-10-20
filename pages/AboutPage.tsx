
import React from 'react';
import AnimatedText from '../components/AnimatedText';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-24 pb-16 min-h-screen animate-fade-in">
      <div className="container mx-auto px-6">
        <AnimatedText text="About Us." className="text-4xl md:text-6xl font-extrabold text-brand-light mb-12" />
        
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="p-8 bg-brand-gray border border-gray-800 rounded-lg animate-slide-in-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-2xl font-bold text-brand-accent mb-4">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed">
              Our mission is to bridge the gap between artificial intelligence and human-centric design. We believe that the most powerful technologies are those that feel invisible, intuitive, and empowering. We strive to build solutions that not only solve complex problems but also create delightful and meaningful experiences for users.
            </p>
          </div>

          <div className="p-8 bg-brand-gray border border-gray-800 rounded-lg animate-slide-in-up" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-2xl font-bold text-brand-accent mb-4">Our Vision</h2>
            <p className="text-gray-300 leading-relaxed">
              We envision a future where AI is a creative partner, augmenting human potential and opening up new frontiers of possibility. From generative art to intelligent data analysis, we are committed to exploring the ethical and creative applications of AI to build a smarter, more beautiful world.
            </p>
          </div>

          <div className="p-8 bg-brand-gray border border-gray-800 rounded-lg animate-slide-in-up" style={{ animationDelay: '0.6s' }}>
            <h2 className="text-2xl font-bold text-brand-accent mb-4">Our Team</h2>
            <p className="text-gray-300 leading-relaxed">
              We are a collective of engineers, designers, artists, and strategists united by a passion for innovation. Our diverse backgrounds allow us to approach challenges from multiple perspectives, ensuring our solutions are not only technically robust but also thoughtfully designed and strategically sound.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

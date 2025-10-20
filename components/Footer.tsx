
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-gray border-t border-gray-800">
      <div className="container mx-auto px-6 py-8 text-center text-gray-400 text-sm">
        <p>&copy; {new Date().getFullYear()} STUDIO.AI. All rights reserved.</p>
        <p className="mt-2">Crafting the future of intelligence and design.</p>
      </div>
    </footer>
  );
};

export default Footer;

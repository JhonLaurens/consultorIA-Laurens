
import React from 'react';
import AnimatedText from '../components/AnimatedText';

const ContactPage: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle form submission here.
    alert('Thank you for your message! We will get back to you soon.');
  };

  return (
    <div className="pt-24 pb-16 min-h-screen flex items-center justify-center animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
            <AnimatedText text="Let's build together." className="text-4xl md:text-6xl font-extrabold text-brand-light mb-4" />
            <p className="text-lg text-gray-400 mb-12">
                Have a project in mind or just want to say hello? Drop us a line.
            </p>
        </div>
        
        <div className="max-w-xl mx-auto bg-brand-gray p-8 rounded-lg border border-gray-800">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                    <input 
                        type="text" 
                        id="name" 
                        required 
                        className="w-full bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-brand-light focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition"
                    />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                    <input 
                        type="email" 
                        id="email" 
                        required 
                        className="w-full bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-brand-light focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition"
                    />
                </div>
                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                    <textarea 
                        id="message" 
                        rows={5} 
                        required
                        className="w-full bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-brand-light focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition"
                    ></textarea>
                </div>
                <div>
                    <button type="submit" className="w-full bg-brand-accent text-brand-dark font-bold py-3 px-8 rounded-full hover:bg-white transition-colors duration-300">
                        Send Message
                    </button>
                </div>
            </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

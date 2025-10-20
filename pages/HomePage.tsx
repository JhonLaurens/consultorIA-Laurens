import React, { Suspense, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, TorusKnot, Html } from '@react-three/drei';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ThreeScene: React.FC = () => {
  // FIX: Provide an initial `null` value to `useRef`.
  // The no-argument `useRef()` can be problematic in some environments,
  // and initializing with `null` is safer and more explicit.
  const knotRef = useRef<any>(null);

  useFrame(({ clock }) => {
    if (knotRef.current) {
      knotRef.current.rotation.x = clock.getElapsedTime() * 0.1;
      knotRef.current.rotation.y = clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00ffff" />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <TorusKnot ref={knotRef} args={[1.5, 0.4, 256, 32]} scale={1.2}>
        <meshStandardMaterial color="#ffffff" wireframe={true} wireframeLinewidth={0.5} />
      </TorusKnot>
    </>
  );
};

const Loader: React.FC = () => {
    return <Html center className="text-brand-accent">Loading 3D Scene...</Html>;
};

const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
        gsap.fromTo(".hero-title", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, delay: 0.5, ease: 'power3.out' });
        gsap.fromTo(".hero-subtitle", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, delay: 0.8, ease: 'power3.out' });
        gsap.fromTo(".hero-cta", { opacity: 0 }, { opacity: 1, duration: 1, delay: 1.2 });

        if (parallaxRef.current) {
             gsap.to(parallaxRef.current, {
                backgroundPosition: '50% 100%',
                ease: 'none',
                scrollTrigger: {
                    trigger: parallaxRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                },
            });
        }
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <div>
      <section ref={heroRef} className="h-screen w-full relative flex flex-col justify-center items-center">
        <div className="absolute inset-0 z-0">
          <Canvas>
            <Suspense fallback={<Loader/>}>
              <ThreeScene />
            </Suspense>
          </Canvas>
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="hero-title text-5xl md:text-7xl font-extrabold text-brand-light tracking-tighter">
            Innovate<span className="text-brand-accent">.</span> Create<span className="text-brand-accent">.</span> Evolve<span className="text-brand-accent">.</span>
          </h1>
          <p className="hero-subtitle text-lg md:text-xl text-gray-300 mt-6 max-w-2xl mx-auto">
            We merge cutting-edge AI with visionary design to build the solutions of tomorrow.
          </p>
          <div className="hero-cta mt-10">
            <a href="#/projects" className="bg-brand-accent text-brand-dark font-bold py-3 px-8 rounded-full hover:bg-white transition-colors duration-300">
              Explore Our Work
            </a>
          </div>
        </div>
        <div className="absolute bottom-10 animate-bounce">
            <svg className="w-6 h-6 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
        </div>
      </section>

      <section 
        ref={parallaxRef}
        className="min-h-[70vh] bg-cover bg-center bg-no-repeat bg-fixed flex items-center justify-center"
        style={{ backgroundImage: `url('https://picsum.photos/seed/parallax/1920/1080')`}}
      >
        <div className="text-center bg-black/50 p-10 rounded-lg backdrop-blur-sm">
            <h2 className="text-4xl font-bold">Where Logic Meets Imagination</h2>
            <p className="mt-4 max-w-xl">We build intelligent systems that are not only powerful but also intuitive and beautiful.</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

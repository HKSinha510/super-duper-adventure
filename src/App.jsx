import React, { useRef, useLayoutEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, ContactShadows } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// --- 3D COMPONENT ---
function HeroGeometry() {
  const meshRef = useRef();
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.y = time * 0.2;
    meshRef.current.rotation.x = Math.sin(time * 0.5) * 0.1;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} scale={2.5}>
        <torusKnotGeometry args={[1, 0.3, 128, 16]} />
        <meshStandardMaterial 
          color="#4285F4" 
          roughness={0.1}
          metalness={0.8}
          emissive="#4285F4"
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  );
}

// --- BENTO BOX CARD COMPONENT ---
const BentoCard = ({ title, subtitle, color, colSpan = "col-span-1", children }) => (
  <div className={`${colSpan} group relative p-6 bg-[#303134] rounded-2xl overflow-hidden hover:scale-[1.02] transition-transform duration-300 border border-white/5 hover:border-${color}`}>
    {/* Hover Glow Effect */}
    <div className={`absolute -right-10 -top-10 w-32 h-32 bg-[${color}] blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity`} />
    
    <div className="relative z-10 h-full flex flex-col justify-between">
      <div>
        <h3 className="text-sm uppercase tracking-widest opacity-60 mb-1">{subtitle}</h3>
        <h2 className="text-2xl font-bold">{title}</h2>
      </div>
      <div className="mt-4">
        {children}
      </div>
    </div>
  </div>
);

// --- MAIN APP ---
export default function GDSCWebsite() {
  const heroTextRef = useRef();
  const bentoRef = useRef();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Text Animation
      gsap.from(".hero-text-line", {
        y: 100, opacity: 0, duration: 1, stagger: 0.2, ease: "power4.out", delay: 0.5
      });

      // Bento Grid Animation (Trigger on Scroll)
      gsap.from(".bento-item", {
        scrollTrigger: {
          trigger: bentoRef.current,
          start: "top 80%", // Starts when top of grid hits 80% of viewport height
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
      });
    }, heroTextRef); // Scope to a ref that wraps everything if needed, or use a wrapper div

    return () => ctx.revert();
  }, []);

  return (
    // w-full ensures full width, overflow-x-hidden prevents horizontal scrollbars
    <div className="w-full bg-[#202124] min-h-screen text-white font-sans overflow-x-hidden selection:bg-[#EA4335]">
      
      {/* NAVBAR */}
      <nav className="absolute top-0 w-full p-8 flex justify-between items-center z-50 mix-blend-difference">
        <div className="text-2xl font-bold tracking-tighter cursor-pointer">
          GDSC <span className="text-[#4285F4]">.</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-widest uppercase opacity-80">
          <a href="#events" className="hover:text-[#FBBC05] transition-colors">Events</a>
          <a href="#projects" className="hover:text-[#34A853] transition-colors">Projects</a>
          <a href="#team" className="hover:text-[#EA4335] transition-colors">Team</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={10} color="#FBBC05" />
            <pointLight position={[-10, -10, -10]} intensity={5} color="#EA4335" />
            <HeroGeometry />
            <Environment preset="city" />
            <ContactShadows position={[0, -3.5, 0]} opacity={0.5} scale={20} blur={2} far={4.5} />
          </Canvas>
        </div>

        <div ref={heroTextRef} className="relative z-10 text-center pointer-events-none mix-blend-exclusion">
          <h1 className="hero-text-line text-[12vw] leading-[0.8] font-black tracking-tighter uppercase">Build</h1>
          <h1 className="hero-text-line text-[12vw] leading-[0.8] font-black tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#4285F4] via-[#EA4335] to-[#FBBC05]">Together</h1>
          <div className="hero-text-line mt-8 flex justify-center pointer-events-auto">
            <button className="px-8 py-3 bg-white text-black font-bold uppercase hover:bg-[#4285F4] hover:text-white transition-all duration-300 rounded-full">
              Join the Club
            </button>
          </div>
        </div>
      </section>

      {/* BENTO GRID SECTION (New) */}
      <section id="events" className="py-20 px-4 md:px-12 bg-[#202124] relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-black uppercase mb-12 tracking-tighter">
            Mission Control <span className="text-[#34A853]">.</span>
          </h2>

          <div ref={bentoRef} className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[300px]">
            
            {/* Large Item: Upcoming Event */}
            <div className="bento-item col-span-1 md:col-span-2 row-span-1 bg-[#4285F4] rounded-2xl p-8 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
               <div className="absolute top-0 right-0 p-4 opacity-20 text-9xl font-black -rotate-12 select-none">NOV</div>
               <h3 className="text-white/80 font-bold tracking-widest uppercase text-sm mb-2">Next Workshop</h3>
               <h2 className="text-4xl font-bold mb-4">Intro to AI & ML</h2>
               <p className="max-w-md mb-6 opacity-90">Learn the basics of TensorFlow and build your first neural network with us.</p>
               <button className="bg-white text-[#4285F4] px-6 py-2 font-bold rounded-full uppercase text-xs hover:bg-[#202124] hover:text-white transition-colors">Register Now</button>
            </div>

            {/* Medium Item: Member Count */}
            <BentoCard title="500+" subtitle="Active Members" color="#EA4335" colSpan="col-span-1">
              <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                <div className="bg-[#EA4335] w-[80%] h-full" />
              </div>
              <p className="text-xs mt-2 opacity-50">Growing every day</p>
            </BentoCard>

            {/* Medium Item: Projects */}
            <BentoCard title="12" subtitle="Live Projects" color="#FBBC05" colSpan="col-span-1">
               <div className="flex -space-x-2 mt-2">
                 {[1,2,3].map(i => (
                   <div key={i} className="w-8 h-8 rounded-full bg-gray-600 border-2 border-[#303134]" />
                 ))}
                 <div className="w-8 h-8 rounded-full bg-[#303134] border-2 border-gray-600 flex items-center justify-center text-xs">+9</div>
               </div>
            </BentoCard>

             {/* Wide Item Bottom */}
             <BentoCard title="Hackathon 2025" subtitle="Coming Soon" color="#34A853" colSpan="col-span-1 md:col-span-4">
               <div className="flex justify-between items-end">
                 <p className="max-w-2xl opacity-60">Get ready for 48 hours of coding, pizza, and innovation. Teams formation starts next week.</p>
                 <div className="text-[#34A853] text-xl font-bold animate-pulse">● Registration Closed</div>
               </div>
             </BentoCard>

          </div>
        </div>
      </section>
      
      <div className='h-20'></div>
    </div>
  );
}
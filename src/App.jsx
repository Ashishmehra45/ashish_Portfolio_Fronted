import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import img from "./assets/img/Ashish.jpg"; // Keep your existing image

// --- Global Progress Bar ---
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1.5 bg-black origin-left z-[100]"
      style={{ scaleX }}
    />
  );
};

// --- Hero Section (Heavy Parallax) ---
const Hero = () => {
 const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 1000], [0, 400]);
  const yImage = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacityText = useTransform(scrollY, [0, 500], [1, 0]);
  const scaleImage = useTransform(scrollY, [0, 800], [1, 1.2]);

  // Description ko words mein split kiya hai animated reveal ke liye
  const description = "Full Stack Web Developer with hands-on experience designing and building scalable applications using the MERN stack. Skilled in developing RESTful APIs, backend services, and secure, user-friendly systems for real-world platforms.";
  const descWords = description.split(" ");

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Background Animated Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          style={{ y: yText, opacity: opacityText }}
          className="space-y-6 z-20 mix-blend-difference text-black"
        >
          <div className="overflow-hidden">
            <motion.p
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, type: "spring" }}
              className="font-mono text-sm md:text-base font-bold uppercase tracking-[0.3em] mb-4 text-gray-500"
            >
              Full Stack Web Developer
            </motion.p>

            {/* Fully Animated Name (Letter by Letter) */}
            <motion.h1
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.08, delayChildren: 0.4 },
                },
              }}
              initial="hidden"
              animate="visible"
              className="text-6xl sm:text-8xl lg:text-[7rem] font-black tracking-tighter leading-[0.9] flex flex-col"
            >
              <div className="overflow-hidden flex">
                {"ASHISH".split("").map((char, i) => (
                  <motion.span
                    key={`first-${i}`}
                    variants={{
                      hidden: { opacity: 0, y: 100 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { type: "spring", damping: 14, stiffness: 100 },
                      },
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
              <div className="overflow-hidden flex">
                {"MERHA.".split("").map((char, i) => (
                  <motion.span
                    key={`last-${i}`}
                    variants={{
                      hidden: { opacity: 0, y: 100 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { type: "spring", damping: 14, stiffness: 100 },
                      },
                    }}
                    className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-500"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
            </motion.h1>
          </div>

          {/* Fully Animated Description (Word by Word) */}
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.02, delayChildren: 1.2 },
              },
            }}
            initial="hidden"
            animate="visible"
            className="text-lg md:text-xl font-light text-gray-600 max-w-lg leading-relaxed flex flex-wrap gap-x-1"
          >
            {descWords.map((word, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 10, filter: "blur(5px)" },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: { type: "spring", damping: 12, stiffness: 200 },
                  },
                }}
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Image Section - Fully Colored with Clip-Path Reveal */}
        <motion.div
          style={{ y: yImage, scale: scaleImage }}
          className="relative h-[400px] lg:h-[600px] w-full flex items-center justify-center pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, type: "spring" }}
            className="w-[280px] h-[350px] md:w-[380px] md:h-[480px] relative"
          >
            {/* Animated background box */}
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "100%" }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeInOut" }}
              className="absolute inset-0 bg-black translate-x-4 translate-y-4 rounded-2xl"
            />
            
            {/* Image reveal effect (Colored) */}
            <motion.img
              initial={{ clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)" }}
              animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
              transition={{ duration: 1, delay: 0.9, ease: "easeInOut" }}
              src={img}
              alt="Ashish Merha"
              className="relative z-10 w-full h-full object-cover rounded-2xl border-2 border-black"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// --- Horizontal Scroll Projects Section ---
const Projects = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-65%"]);

  const projects = [
    {
      title: "GlobalPlanet.in",
      subtitle: "Agricultural Export Platform",
      desc: "Developed an agricultural export platform showcasing rice, spices, soy products, and oilseeds for global buyers. Implemented product catalogues, certifications, sustainability information, quotation requests, and contact/inquiry functionality.",
      tech: ["MERN", "Responsive Design", "UI/UX"],
      num: "01",
    },
    {
      title: "Lead Management System",
      subtitle: "CRM System",
      desc: "Built a high-performance CRM system using the MERN stack, featuring real-time notifications and automated activity tracking. Designed architecture for Admin/Worker collaboration with RBAC security and dynamic lead timelines.",
      tech: ["Node.js", "React.js", "RBAC", "REST APIs"],
      num: "02",
    },
    {
      title: "Source From MP",
      subtitle: "B2B Marketplace & Exporter Portal",
      desc: "Developed a production-grade B2B marketplace connecting Madhya Pradesh businesses with global markets. Enabled exporters to showcase products, manage business profiles, and connect with potential buyers.",
      tech: ["Next.js", "MongoDB", "Express", "Secure Data"],
      num: "03",
    },
  ];

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-white">
      <div className="sticky top-0 h-screen flex flex-col items-start justify-center overflow-hidden pt-20">
        <div className="px-6 md:px-24 mb-12">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-black">
            FEATURED <br /> WORK.
          </h2>
        </div>

        <motion.div style={{ x }} className="flex gap-8 px-6 md:px-24">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="w-[85vw] md:w-[650px] h-[500px] shrink-0 bg-gray-50 border-2 border-black rounded-3xl p-8 md:p-12 flex flex-col justify-between group hover:bg-black transition-colors duration-500"
            >
              <div className="flex justify-between items-start text-black group-hover:text-white transition-colors duration-500">
                <div>
                  <p className="font-mono text-sm uppercase tracking-widest mb-2 font-bold">{project.subtitle}</p>
                  <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight max-w-[90%] leading-none">
                    {project.title}
                  </h3>
                </div>
                <span className="text-2xl font-mono font-light ml-4">
                  {project.num}
                </span>
              </div>

              <div>
                <p className="text-gray-600 group-hover:text-gray-300 text-base md:text-lg font-light mb-8 transition-colors duration-500 leading-relaxed">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-3">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-4 py-2 border border-black group-hover:border-white text-black group-hover:text-white rounded-full text-xs font-mono font-bold transition-colors duration-500"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// --- Experience Scroll Reveal ---
const Experience = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yTransform = useTransform(scrollYProgress, [0, 1], [150, -150]);

  return (
    <section
      ref={containerRef}
      className="py-32 bg-black text-white px-6 overflow-hidden border-t border-gray-900"
    >
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-black tracking-tighter mb-20"
        >
          EXPERIENCE.
        </motion.h2>

        <motion.div
          style={{ y: yTransform }}
          className="border-l-4 border-white pl-8 md:pl-12 relative"
        >
          <div className="absolute w-6 h-6 bg-white rounded-full -left-[14px] top-0 shadow-[0_0_20px_rgba(255,255,255,0.8)]" />

          <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-2">
            Full Stack Web Developer
          </h3>
          <p className="text-lg md:text-xl font-mono text-gray-400 mb-10">
            Incubation Master Pvt. Ltd. | Bhopal, M.P. | Dec 2025 - Present
          </p>

          <ul className="space-y-6 text-base md:text-xl font-light text-gray-300">
            {[
              "Developed and maintained multiple production-grade web platforms using the MERN stack across export, trade, investment, and business acceleration domains.",
              "GlobalPlanet.in Agricultural Export Platform: built product catalogues, certifications, sustainability information, quotation requests, and buyer inquiry functionality.",
              "MexicoIndia.org Mexico-India Business Council: developed an investment and trade promotion platform with sector information, memberships, and initiatives.",
              "Gwalior Carpet Accelerator - MPIDC Initiative: built a digital accelerator platform for artisans and exporters with applications, mentorship resources, and export-readiness content.",
              "MP Trade Portal: enhanced a trade-focused platform, implementing new features and improving performance, usability, and responsive UI/UX.",
              "Designed and integrated RESTful APIs, backend services, database operations, authentication, and third-party integrations across platforms.",
              "Handled deployment, debugging, performance optimization, media management, and production support."
            ].map((point, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.15 }}
                className="flex items-start gap-4"
              >
                <span className="text-white mt-1">→</span>
                <span className="leading-relaxed">{point}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

// --- Education & Leadership (Grid Section) ---
const Education = () => {
  return (
    <section className="py-32 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-black tracking-tighter text-black mb-20"
        >
          BACKGROUND.
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education Block */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border-2 border-black p-8 md:p-12 rounded-3xl bg-gray-50 hover:-translate-y-2 transition-transform duration-500"
          >
            <h3 className="text-3xl font-extrabold mb-8 uppercase border-b-2 border-black pb-4">Education</h3>
            <div className="space-y-8">
              <div>
                <h4 className="text-xl font-bold">Bachelor of Technology in CSE</h4>
                <p className="text-gray-600 mt-1 font-mono text-sm">Sagar Group of Institutions - SISTec GN | 2022-2026</p>
              </div>
              <div>
                <h4 className="text-xl font-bold">Higher Secondary Education (12th)</h4>
                <p className="text-gray-600 mt-1 font-mono text-sm">Govt. Raja Bhoj HS School, Bhopal | 2022</p>
              </div>
              <div>
                <h4 className="text-xl font-bold">Secondary Education (10th)</h4>
                <p className="text-gray-600 mt-1 font-mono text-sm">Govt. Raja Bhoj HS School, Bhopal | 2020</p>
              </div>
            </div>
          </motion.div>

          {/* Accomplishments Block */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.2 }}
            className="border-2 border-black p-8 md:p-12 rounded-3xl bg-black text-white hover:-translate-y-2 transition-transform duration-500"
          >
            <h3 className="text-3xl font-extrabold mb-8 uppercase border-b-2 border-white pb-4">Accomplishments & Leadership</h3>
            <div className="space-y-8">
              <div>
                <h4 className="text-xl font-bold text-white mb-2">State-Level Coordinator & Lead Developer</h4>
                <p className="text-gray-400 font-light leading-relaxed">Hack and Make: Developed and managed the official platform for the flagship hackathon.</p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Member, Corporate Crew (T&P)</h4>
                <p className="text-gray-400 font-light leading-relaxed">Actively selected as a member for Training and Placement initiatives.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// --- Fast Double Marquee Skills ---
const Skills = () => {
  const row1 = [
    "JavaScript", "Node.js", "React.js", "Next.js", "MERN", "MongoDB", "Express", "REST APIs", "C", "Java", "SQL"
  ];
  const row2 = [
    "Tailwind CSS", "GSAP", "Postman", "Git", "Cloudinary", "Responsive Design", "HTML5", "CSS3", "API Design", "Agile Methodology", "Testing & Debugging"
  ];

  return (
    <section className="py-24 bg-white overflow-hidden flex flex-col justify-center border-y-2 border-black gap-12">
      
     
     

      {/* Marquee Containers */}
      <div className="flex flex-col gap-6 w-full">
        {/* Scroll Left */}
        <div className="flex whitespace-nowrap animate-marquee">
          {[...row1, ...row1, ...row1].map((skill, index) => (
            <span
              key={index}
              className="text-4xl md:text-7xl font-black text-transparent bg-clip-text inline-block px-6 uppercase tracking-tight"
              style={{ WebkitTextStroke: "2px black" }}
            >
              {skill}
            </span>
          ))}
        </div>
        
        {/* Scroll Right */}
        <div className="flex whitespace-nowrap animate-marquee-reverse">
          {[...row2, ...row2, ...row2].map((skill, index) => (
            <span
              key={index}
              className="text-4xl md:text-7xl font-black text-black inline-block px-6 uppercase tracking-tight"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Big Text Contact ---
const Contact = () => {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0.8, 1], [0.8, 1]);

  return (
    <section className="h-screen bg-white flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <motion.div style={{ scale }} className="text-center z-10 flex flex-col items-center">
        <h2 className="text-[12vw] font-black tracking-tighter leading-none mb-8 text-black">
          LET'S TALK.
        </h2>
        
        <div className="flex flex-col gap-4 text-center">
          <a
            href="mailto:ashishmehra6266@gmail.com"
            className="text-2xl md:text-4xl font-bold border-b-4 border-black hover:text-gray-500 hover:border-gray-500 transition-colors inline-block"
          >
            ashishmehra6266@gmail.com
          </a>
          <a
            href="tel:+916266059687"
            className="text-2xl md:text-4xl font-mono border-b-4 border-black hover:text-gray-500 hover:border-gray-500 transition-colors inline-block mt-2"
          >
            +91 6266059687
          </a>
          <p className="mt-6 text-lg font-mono text-gray-500">Bhopal, India</p>
        </div>
      </motion.div>

      <div className="absolute bottom-8 flex flex-col md:flex-row justify-between w-full max-w-7xl px-6 text-sm font-mono font-bold text-gray-400 uppercase tracking-widest gap-4 md:gap-0">
        <div>&copy; {new Date().getFullYear()} Ashish Mehra. All Rights Reserved.</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-black transition-colors">GitHub</a>
          <a href="#" className="hover:text-black transition-colors">LinkedIn</a>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  useEffect(() => {
    const styles = `
      html { scroll-behavior: smooth; }
      body { margin: 0; background-color: #ffffff; color: #000; overflow-x: hidden; }
      ::selection { background-color: #000; color: #fff; }
      
      @keyframes marquee {
        0% { transform: translateX(0%); }
        100% { transform: translateX(-33.33%); }
      }
      @keyframes marquee-reverse {
        0% { transform: translateX(-33.33%); }
        100% { transform: translateX(0%); }
      }
      .animate-marquee {
        animation: marquee 20s linear infinite;
      }
      .animate-marquee-reverse {
        animation: marquee-reverse 25s linear infinite;
      }
    `;
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);
  }, []);

  return (
    <div className="font-sans antialiased">
      <ScrollProgress />
      <Hero />
      <Projects />
      <Experience />
      <Education />
      <Skills />
      <Contact />
    </div>
  );
}
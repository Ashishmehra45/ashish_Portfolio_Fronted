import React, { useEffect, useState, useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  AnimatePresence,
} from "framer-motion";
import img from "./assets/img/Ashish.jpg";

// --- Premium Emerald Mouse Glow ---
const MouseGlow = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-0 w-[500px] h-[500px] rounded-full hidden md:block"
      animate={{
        x: mousePosition.x - 250,
        y: mousePosition.y - 250,
      }}
      transition={{ type: "spring", damping: 50, stiffness: 200, mass: 0.5 }}
      style={{
        background:
          "radial-gradient(circle, rgba(0, 229, 155, 0.08) 0%, rgba(0,0,0,0) 70%)",
      }}
    />
  );
};

// --- FadeIn Wrapper with Blur ---
const FadeIn = ({
  children,
  delay = 0,
  direction = "up",
  fullWidth = false,
}) => {
  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction], filter: "blur(10px)" }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1, delay, type: "spring", bounce: 0.2 }}
      className={fullWidth ? "w-full" : ""}
    >
      {children}
    </motion.div>
  );
};

// --- 3D Tilt effect hook ---
const useTilt = (ref) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  const onMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = (mouseX / width - 0.5) * 200;
    const yPct = (mouseY / height - 0.5) * 200;
    x.set(xPct);
    y.set(yPct);
  };

  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { rotateX, rotateY, onMouseMove, onMouseLeave };
};

const Navbar = () => {
  const links = ["About", "Skills", "Experience", "Projects", "Contact"];
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [isMenuOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -120 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, type: "spring", bounce: 0.3 }}
        className={`fixed top-0 w-full z-50 transition-all duration-700 ${
          scrolled
            ? "bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/50 py-4 shadow-2xl shadow-black/30"
            : "bg-transparent py-5 md:py-7"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <motion.div
              whileHover={{
                scale: 1.05,
                filter: "drop-shadow(0 0 8px rgba(0, 229, 155, 0.6))",
              }}
              className="font-extrabold text-2xl tracking-tighter text-white cursor-pointer flex items-center gap-1.5"
            >
              <span className="text-[#00E59B] font-mono text-xl">[</span>
              <span>AM.</span>
              <span className="text-[#00E59B] font-mono text-xl">]</span>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-10 items-center">
              {links.map((link, i) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.2 + 0.1 * i,
                    type: "spring",
                    bounce: 0.2,
                  }}
                  className="relative text-zinc-400 hover:text-white transition-colors text-sm font-semibold tracking-wider uppercase group"
                >
                  {link}
                  <span className="absolute left-1/2 bottom-[-6px] h-[2px] bg-[#00E59B] w-0 group-hover:w-full group-hover:left-0 transition-all duration-300 ease-out"></span>
                </motion.a>
              ))}
            </div>

            {/* Mobile Hamburger Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(true)}
                className="text-[#00E59B] p-2 focus:outline-none"
              >
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Slide-out Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm md:hidden"
            onClick={() => setIsMenuOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 w-3/4 max-w-[300px] h-full bg-zinc-950 border-l border-zinc-800 flex flex-col justify-center shadow-2xl p-8"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
            >
              {/* Close Button */}
              <button
                onClick={() => setIsMenuOpen(false)}
                className="absolute top-6 right-6 text-zinc-400 hover:text-[#00E59B] transition-colors"
              >
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              <div className="flex flex-col space-y-8">
                {links.map((link, i) => (
                  <motion.a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                    className="text-2xl font-bold text-zinc-300 hover:text-[#00E59B] tracking-widest uppercase transition-colors"
                  >
                    {link}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.25, delayChildren: 0.2 },
    },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { type: "spring", damping: 20, stiffness: 100 },
    },
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-32 pb-16 px-6 md:pt-28 relative z-10 overflow-hidden"
    >
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-emerald-950/20 blur-[150px] rounded-full -z-10 pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center"
      >
        {/* --- LEFT SIDE: Content --- */}
        <div className="space-y-6 text-center lg:text-left order-2 lg:order-1 pt-6 lg:pt-0">
          <motion.p
            variants={itemVariants}
            className="font-mono text-[#00E59B] tracking-wider text-sm md:text-base"
          >
            # Full_Stack_Developer / MERN
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-extrabold tracking-tighter text-white leading-[1] drop-shadow-sm"
          >
            Crafting Digital
            <br />
            <span className="text-[#00E59B] relative inline-block mt-2">
              Experiences
            </span>
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="text-lg md:text-2xl text-zinc-200 font-medium tracking-tight max-w-xl mx-auto lg:mx-0 leading-snug mt-6"
          >
            Hi, I'm Ashish Mehra. I build robust, user-centric web applications
            and solve complex problems with clean code.
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-sm md:text-base text-zinc-500 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light"
          >
            I specialize in MongoDB, Express, React, Node.js and modern frontend
            tech. Currently improving scalable backend solutions.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 sm:gap-5 pt-8 w-full"
          >
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#projects"
              className="w-full sm:w-auto px-8 py-3.5 text-sm font-bold text-black bg-[#00E59B] rounded-lg transition-all uppercase tracking-widest text-center"
            >
              Explore Projects
            </motion.a>
            <motion.a
              whileHover={{
                scale: 1.03,
                backgroundColor: "rgba(0, 229, 155, 0.05)",
              }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="w-full sm:w-auto px-8 py-3.5 text-sm font-bold text-[#00E59B] border-2 border-[#00E59B] rounded-lg transition-all uppercase tracking-widest text-center"
            >
              Get in Touch
            </motion.a>
          </motion.div>
        </div>

        {/* --- RIGHT SIDE: Image --- */}
        <motion.div
          variants={itemVariants}
          className="order-1 lg:order-2 flex justify-center lg:justify-end lg:pr-12"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative group w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] md:w-[420px] md:h-[420px]"
          >
            <div className="relative z-10 w-full h-full rounded-[2rem] overflow-hidden border border-zinc-800 bg-zinc-900">
              <img
                src={img}
                alt="Ashish Mehra"
                className="w-full h-full object-cover  hover:grayscale-0 transition-all duration-700 ease-in-out scale-105 group-hover:scale-100"
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

const SectionHeading = ({ title }) => (
  <div className="flex items-center gap-4 md:gap-6 mb-16 md:mb-20 px-2 md:px-4">
    <motion.div
      initial={{ width: 0 }}
      whileInView={{ width: "30px" }}
      viewport={{ once: true }}
      className="hidden md:block h-[6px] bg-[#00E59B] rounded-full"
    />
    <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tighter lowercase flex items-center">
      <span className="text-zinc-600 font-mono text-xl md:text-3xl mr-2 md:mr-3 opacity-60">
        /&gt;
      </span>
      {title}
    </h2>
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      className="h-[1px] flex-grow bg-gradient-to-r from-zinc-700 to-transparent origin-left"
    />
  </div>
);

const About = () => {
  const cardRef = useRef(null);
  const { rotateX, rotateY, onMouseMove, onMouseLeave } = useTilt(cardRef);

  return (
    <section id="about" className="py-24 md:py-32 px-4 relative z-10">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <SectionHeading title="About" />

          <motion.div
            ref={cardRef}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="bg-zinc-900/50 backdrop-blur-md p-6 md:p-12 lg:p-16 rounded-3xl border border-zinc-800 shadow-2xl transition-all duration-300 hover:border-[#00E59B]/30 hover:bg-zinc-900 md:cursor-alias"
          >
            <div
              style={{ transform: "translateZ(50px)" }}
              className="space-y-6 md:space-y-7 text-base md:text-lg text-zinc-300 leading-relaxed font-light"
            >
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-start gap-3 md:gap-4"
              >
                <span className="text-[#00E59B] mt-1">▹</span>
                <span>
                  I am a final year BTech CSE student with a relentless drive
                  for building impactful digital products. My core focus lies in
                  the **MERN Stack**, where I craft performant full-stack web
                  applications.
                </span>
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="flex items-start gap-3 md:gap-4"
              >
                <span className="text-[#00E59B] mt-1">▹</span>
                <span>
                  Currently, as a Full Stack Developer at{" "}
                  <strong className="text-[#00E59B] font-semibold">
                    Incubation Masters Pvt. Limited
                  </strong>
                  , I develop and maintain mission-critical business platforms,
                  enhancing features and implementing complex requirements.
                </span>
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="flex items-start gap-3 md:gap-4 tracking-tight"
              >
                <span className="text-[#00E59B] mt-1">▹</span>
                <span>
                  My passion is creating clean, efficient, scalable code and
                  turning abstract ideas into intuitive user experiences. Always
                  learning, always building.
                </span>
              </motion.p>
            </div>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  );
};

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        "React",
        "HTML5",
        "CSS3",
        "JavaScript",
        "Tailwind CSS",
        "GSAP",
        "Framer Motion",
        "ScrollTrigger",
      ],
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "REST APIs", "JWT", "RBAC"],
    },
    { title: "Database", skills: ["MongoDB", "MySQL"] },
    {
      title: "Tools / Others",
      skills: ["GitHub", "Postman", "Render", "Vercel"],
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 md:py-32 px-4 relative z-10 overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] md:w-full h-[70%] bg-[#00E59B]/10 blur-[120px] md:blur-[180px] rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="flex items-center gap-4 md:gap-6 mb-16 md:mb-20 px-2 md:px-4">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="h-[1px] flex-grow bg-gradient-to-l from-[#00E59B] to-transparent origin-right hidden sm:block"
            />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold whitespace-nowrap tracking-tight text-white drop-shadow-[0_0_15px_rgba(0,229,155,0.3)] w-full sm:w-auto text-center">
              Core Technologies
            </h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="h-[1px] flex-grow bg-gradient-to-r from-cyan-500 to-transparent origin-left"
            />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {skillCategories.map((category, index) => (
            <FadeIn key={category.title} delay={index * 0.1} fullWidth>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, bounce: 0.1 }}
                className="relative bg-zinc-900/60 backdrop-blur-xl p-6 md:p-9 rounded-2xl border border-zinc-800 hover:border-[#00E59B]/50 transition-all duration-300 group h-full overflow-hidden"
              >
                <div className="absolute -top-32 -right-32 w-64 h-64 bg-cyan-600/10 rounded-full blur-[100px] group-hover:bg-cyan-600/20 transition-all duration-1000"></div>
                <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-[#00E59B]/10 rounded-full blur-[100px] group-hover:bg-[#00E59B]/20 transition-all duration-1000"></div>

                <h3 className="relative z-10 text-xl md:text-2xl font-bold mb-8 md:mb-10 text-white group-hover:text-[#00E59B] transition-colors duration-300 tracking-tight flex items-center gap-3">
                  <span className="text-[#00E59B]">::</span>
                  {category.title}
                </h3>

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: { staggerChildren: 0.08 },
                    },
                  }}
                  className="relative z-10 flex flex-wrap gap-3 md:gap-4"
                >
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={{
                        hidden: { opacity: 0, scale: 0.5, y: 15 },
                        visible: {
                          opacity: 1,
                          scale: 1,
                          y: 0,
                          transition: { type: "spring", damping: 12 },
                        },
                      }}
                      whileHover={{
                        scale: 1.1,
                        backgroundColor: "#00E59B",
                        color: "#09090B",
                        borderColor: "#00E59B",
                        boxShadow: "0 0 15px rgba(0,229,155,0.7)",
                      }}
                      className="bg-zinc-950 text-zinc-300 px-4 py-2 md:px-5 md:py-2.5 rounded-lg md:rounded-xl text-xs md:text-sm font-semibold border border-zinc-800 cursor-default transition-all duration-300"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="py-24 md:py-32 px-4 relative z-10">
      <div className="max-w-4xl mx-auto">
        <FadeIn>
          <SectionHeading title="experience_log" />

          <div className="relative pl-8 md:pl-0">
            {/* Animated Timeline Line */}
            <motion.div
              style={{ scaleY, originY: 0 }}
              className="absolute left-[15px] md:hidden top-2 bottom-0 w-[2px] bg-gradient-to-b from-[#00E59B] to-transparent shadow-[0_0_10px_rgba(0,229,155,0.5)]"
            />

            <motion.div
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative bg-zinc-900/50 backdrop-blur-md p-6 md:p-10 rounded-2xl border border-zinc-800 hover:border-[#00E59B]/30 group transition-all duration-300 hover:bg-zinc-900"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[26px] md:-left-[14px] top-8 md:top-11">
                <motion.div
                  animate={{ scale: [1, 1.4, 1] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-4 h-4 md:w-5 md:h-5 bg-[#00E59B]/30 rounded-full blur-[6px] absolute -inset-0.5"
                />
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", bounce: 0.6, delay: 0.3 }}
                  className="relative w-4 h-4 md:w-5 md:h-5 bg-[#00E59B] rounded-full border-4 border-zinc-950 shadow-[0_0_20px_rgba(0,229,155,0.9)]"
                />
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-white mb-1.5 tracking-tight group-hover:text-[#00E59B] transition-colors">
                Full Stack Web Developer
              </h3>
              <h4 className="text-base md:text-xl text-[#00E59B] font-medium mb-2 font-mono">
                @ Incubation Masters Pvt. Limited
              </h4>
              <p className="text-xs md:text-sm text-zinc-500 mb-6 md:mb-8 border-b border-zinc-800 pb-4 inline-block font-light">
                December 2025 - Present
              </p>

              <motion.ul
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
                  },
                }}
                className="space-y-4 md:space-y-5 text-zinc-400 text-sm md:text-lg font-light pl-1 md:pl-2"
              >
                {[
                  "Architecting and developing Source From MP and India Mexico Business Council platforms.",
                  "Implementing complex features in both frontend (React) and backend (Node/Express).",
                  "Optimizing database queries and enhancing application performance.",
                  "Collaborating in an agile environment to deliver user-centric features.",
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    variants={{
                      hidden: { opacity: 0, x: -15 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: { type: "spring", damping: 15 },
                      },
                    }}
                    whileHover={{
                      x: 5,
                      color: "#e4e4e7",
                      transition: { duration: 0.2 },
                    }}
                    className="flex gap-3 md:gap-4 items-start"
                  >
                    <span className="text-[#00E59B] mt-1 md:mt-1.5 text-xs md:text-sm">
                      ▹
                    </span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);
  const { rotateX, rotateY, onMouseMove, onMouseLeave } = useTilt(cardRef);

  return (
    <FadeIn delay={index * 0.1}>
      {/* Poore card ko clickable banane ke liye motion.a use kiya hai */}
      <motion.a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full cursor-pointer"
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        <motion.div
          ref={cardRef}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="h-full bg-zinc-900 rounded-3xl border border-zinc-800 p-6 md:p-9 flex flex-col group transition-all duration-300 hover:border-[#00E59B]/50 hover:bg-zinc-800 overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-32 h-32 md:w-40 md:h-40 bg-[#00E59B]/0 rounded-full blur-[100px] group-hover:bg-[#00E59B]/20 transition-all duration-1000 pointer-events-none" />

          {/* External Link Icon - Top Right me chhota sa dikhega */}
          <div className="absolute top-6 right-6 text-zinc-500 group-hover:text-[#00E59B] transition-colors">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </div>

          <div
            style={{ transform: "translateZ(30px)" }}
            className="absolute -left-2 -top-2 md:-left-5 md:-top-5 text-zinc-800/60 font-mono text-[120px] md:text-[160px] opacity-20 group-hover:text-[#00E59B] group-hover:opacity-10 transition-all duration-700 pointer-events-none select-none z-0"
          >
            {index === 0 ? "{/}" : "</>"}
          </div>

          <div
            style={{ transform: "translateZ(60px)" }}
            className="relative z-10 flex flex-col h-full mt-2 md:mt-4"
          >
            <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white group-hover:text-[#00E59B] transition-colors duration-300 tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm md:text-base text-zinc-400 mb-8 md:mb-10 flex-grow leading-relaxed font-light">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 md:gap-3 mt-auto">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="text-[10px] md:text-xs font-mono text-zinc-300 bg-zinc-950 px-2 py-1 md:px-3 md:py-2 rounded-lg border border-zinc-800 group-hover:border-[#00E59B]/40 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.a>
    </FadeIn>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Source From MP Platform",
      description:
        "A comprehensive buyer-seller marketplace enabling Madhya Pradesh sellers to list products. Features include intricate request approval flows and order inquiry tracking systems.",
      tech: ["MongoDB", "Express", "React", "Node.js", "Redux"],
      link: "https://source-from-mp.vercel.app/", // <-- Yahan link badal lena
    },
    {
      title: "India Mexico Business Council",
      description:
        "A business networking platform connecting Indian and Mexican business entities. Facilitates member profiles, event updates, and B2B communication channels.",
      tech: ["MongoDB", "Express", "React", "Node.js", "Redux"],
      link: "https://mexicoindia.org/", // <-- Yahan link badal lena
    },
  ];

  return (
    <section id="projects" className="py-24 md:py-32 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <SectionHeading title="projects_portfolio" />
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [focused, setFocused] = useState(null);

  // --- Form States ---
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: null,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: null });

    try {
      // Backend URL (Agar local hai toh http://localhost:5000/api/contact)
      // 1. Pehle base URL set karo (Live aur Local dono handle honge)
      const API_BASE_URL =
        window.location.hostname === "localhost"
          ? "http://localhost:5000"
          : "https://ashish-portfolio-backend-q4t7.onrender.com"; // <-- Yahan apna live backend link daal dena

      // 2. Ab fetch call mein variable use karo
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ loading: false, success: true, error: null });
        setFormData({ name: "", email: "", message: "" }); // Form clear
        setTimeout(
          () => setStatus((prev) => ({ ...prev, success: false })),
          5000,
        );
      } else {
        setStatus({
          loading: false,
          success: false,
          error: data.message || "Transmission failed",
        });
      }
    } catch (err) {
      setStatus({
        loading: false,
        success: false,
        error: "Server unreachable. Please try again.",
      });
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-4 relative z-10">
      <div className="absolute top-3/4 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-[300px] bg-cyan-950/20 blur-[150px] rounded-full -z-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-6 md:mb-8 text-white tracking-tighter lowercase flex items-center justify-center gap-2 md:gap-4 break-words">
            <span className="text-zinc-600 opacity-60 hidden sm:inline">
              ▹▹
            </span>
            connect
          </h2>
          <p className="text-base md:text-xl text-zinc-400 mb-12 md:mb-16 max-w-xl mx-auto font-light leading-relaxed px-2">
            I am always interested in discussing new projects, modern web tech,
            and innovative business ideas. Let's create something meaningful.
          </p>

          <motion.div
            whileHover={{
              scale: 1.01,
              boxShadow: "0px 20px 60px rgba(0,0,0,0.5)",
            }}
            className="bg-zinc-900/50 backdrop-blur-md p-6 md:p-12 rounded-3xl border border-zinc-800 text-left hover:border-[#00E59B]/30 transition-all duration-500"
          >
            {/* --- Status Notifications --- */}
            <AnimatePresence>
              {status.success && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/50 text-emerald-400 rounded-xl text-center font-mono text-sm"
                >
                  SUCCESS: Message received. I'll get back to you soon!
                </motion.div>
              )}
              {status.error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-6 p-4 bg-red-500/10 border border-red-500/50 text-red-400 rounded-xl text-center font-mono text-sm"
                >
                  ERROR: {status.error}
                </motion.div>
              )}
            </AnimatePresence>

            <form className="space-y-5 md:space-y-7" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-7">
                {[
                  { id: "name", type: "text", placeholder: "your_name" },
                  {
                    id: "email",
                    type: "email",
                    placeholder: "email@address.com",
                  },
                ].map((input) => (
                  <motion.div key={input.id} whileTap={{ scale: 0.99 }}>
                    <label className="block text-[10px] md:text-xs font-mono text-[#00E59B] mb-2 md:mb-2.5 uppercase tracking-widest pl-1">
                      {input.id}
                    </label>
                    <motion.input
                      required
                      type={input.type}
                      name={input.id}
                      value={formData[input.id]}
                      onChange={handleChange}
                      onFocus={() => setFocused(input.id)}
                      onBlur={() => setFocused(null)}
                      animate={
                        focused === input.id
                          ? {
                              borderColor: "#00E59B",
                              boxShadow: "0 0 10px rgba(0,229,155,0.3)",
                            }
                          : {
                              borderColor: "rgba(39, 39, 42, 1)",
                              boxShadow: "0 0 0px rgba(0,0,0,0)",
                            }
                      }
                      className="w-full px-4 md:px-5 py-3.5 md:py-4.5 bg-zinc-950 border border-zinc-800 rounded-xl outline-none transition-colors text-white placeholder-zinc-700 font-light text-sm md:text-base"
                      placeholder={input.placeholder}
                    />
                  </motion.div>
                ))}
              </div>

              <motion.div whileTap={{ scale: 0.995 }}>
                <label className="block text-[10px] md:text-xs font-mono text-[#00E59B] mb-2 md:mb-2.5 uppercase tracking-widest pl-1">
                  message
                </label>
                <motion.textarea
                  required
                  rows="4"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  animate={
                    focused === "message"
                      ? {
                          borderColor: "#00E59B",
                          boxShadow: "0 0 10px rgba(0,229,155,0.3)",
                        }
                      : {
                          borderColor: "rgba(39, 39, 42, 1)",
                          boxShadow: "0 0 0px rgba(0,0,0,0)",
                        }
                  }
                  className="w-full px-4 md:px-5 py-3.5 md:py-4.5 bg-zinc-950 border border-zinc-800 rounded-xl outline-none transition-colors text-white placeholder-zinc-700 resize-none font-light text-sm md:text-base"
                  placeholder="briefly_describe_your_project..."
                />
              </motion.div>

              <motion.button
                disabled={status.loading}
                whileHover={
                  !status.loading
                    ? { scale: 1.03, backgroundColor: "#00E59B" }
                    : {}
                }
                whileTap={!status.loading ? { scale: 0.96 } : {}}
                className={`w-full bg-[#00D8A1] text-zinc-950 py-4 md:py-5 rounded-xl font-bold uppercase tracking-widest shadow-2xl shadow-[#00E59B]/20 text-sm md:text-base transition-opacity ${status.loading ? "opacity-50 cursor-not-allowed" : "opacity-100"}`}
              >
                {status.loading
                  ? "Transmitting Data..."
                  : "Execute Transmission"}
              </motion.button>
            </form>
          </motion.div>

          <div className="mt-16 md:mt-20 flex flex-wrap justify-center items-center gap-6 md:gap-9 text-zinc-500 font-mono text-xs md:text-sm tracking-wide">
            {["Email", "GitHub", "LinkedIn"].map((item, i) => {
              // Logic to define href based on item name
              let href = "#";
              if (item === "Email") href = "mailto:ashishmehra6266@gmail.com";
              if (item === "GitHub") href = "https://github.com/Ashishmehra45"; // <-- Apni link yahan daal
              if (item === "LinkedIn")
                href = "https://www.linkedin.com/in/ashish-mehra-a60879268/"; // <-- Apni link yahan daal

              return (
                <React.Fragment key={item}>
                  <motion.a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer" // Security ke liye zaroori hai
                    whileHover={{
                      y: -4,
                      color: "#00E59B",
                      textShadow: "0 0 10px rgba(0,229,155,0.5)",
                    }}
                    className="transition-colors uppercase hover:text-[#00E59B] font-medium"
                  >
                    {`>_ ${item}`}
                  </motion.a>
                  {i !== 2 && (
                    <div className="text-zinc-800 text-lg md:text-xl hidden sm:block">
                      |
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-8 md:py-10 text-center border-t border-zinc-800/50 relative z-10 mt-6 md:mt-12 bg-zinc-950/30">
      <p className="text-[10px] md:text-xs text-zinc-600 font-mono tracking-wider uppercase opacity-80 px-4">
        &copy; {new Date().getFullYear()} ASHISH_MEHRA |
        Built_with_React_&_Tailwind
      </p>
    </footer>
  );
};

export default function App() {
  useEffect(() => {
    const styles = `
      html { 
        scroll-behavior: smooth; 
        background-color: #09090b; 
      }
      body {
        margin: 0;
        overflow-x: hidden;
      }
      .bg-dot-grid {
        background-size: 36px 36px;
        background-image: radial-gradient(circle, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
      }
      ::selection {
        background-color: rgba(0, 229, 155, 0.25);
        color: #fff;
      }
    `;
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);
  }, []);

  return (
    <div className="min-h-screen font-sans bg-[#09090b] text-zinc-300 relative selection:bg-[#00E59B]/20 selection:text-white">
      <div className="fixed inset-0 z-0 pointer-events-none bg-dot-grid opacity-60" />
      <MouseGlow />
      <Navbar />
      <main className="relative pt-8 md:pt-12">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

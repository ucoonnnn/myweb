"use client";

import { motion, AnimatePresence } from "framer-motion";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Projects from "../components/Projects";

import Contact from "../components/Contact";
import Footer from "../components/Footer";
import ScrollProgress from "../components/ScrollProgress";
import LoadingScreen from "../components/LoadingScreen";

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Page() {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="page"
        variants={pageVariants}
        initial="hidden"
        animate="visible"
      >
        <LoadingScreen />
        <ScrollProgress />
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />

        <Contact />
        <Footer />

      </motion.div>
    </AnimatePresence>
  );
}

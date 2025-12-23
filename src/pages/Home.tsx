import { motion } from "framer-motion";

export default function Home() {

  return (
    <main className="pt-24 pb-16 px-6 text-center text-gray-800 select-none space-y-8">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="rounded-2xl bg-white/50 backdrop-blur-md shadow-lg p-8 max-w-3xl mx-auto text-3xl font-semibold"
      >
        Wincy Leung: Navigating Narratives at the Intersection of Communication, Mind, and Society
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="rounded-2xl bg-white/50 backdrop-blur-md shadow-lg p-8 max-w-3xl mx-auto text-justify"
      >
        Welcome! I am a passionate Communication student at the University of Ottawa, crafting a unique academic path at the crossroads of Psychology and Sociology. I believe that to truly understand how messages shape our world—from a compelling social media campaign to the visual storytelling of a film—we must listen to the individual's mind and map the social landscape simultaneously.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="rounded-2xl bg-white/50 backdrop-blur-md shadow-lg p-8 max-w-3xl mx-auto text-justify"
      >
        {/* <h3 className="text-xl font-medium mb-2">{t("home.anime_bg_title")}</h3> */}
        <p className="text-black text-sm">
          This website is my digital canvas, where I connect my creative instincts with interdisciplinary analysis. Explore my journey, my academic blueprint, and the integrated lens I am building to contribute meaningfully to the future of media and creative industries.
        </p>
      </motion.div>
    </main>
  );
}

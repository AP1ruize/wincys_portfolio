import { motion } from "framer-motion";

export default function AboutMe() {

  return (
    <main className="pt-24 pb-16 px-6 text-center text-gray-800 select-none space-y-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="rounded-2xl bg-white/50 backdrop-blur-md shadow-lg p-8 max-w-3xl mx-auto"
      >
        Hello, I'm Wincy
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="rounded-2xl bg-white/50 backdrop-blur-md shadow-lg p-8 max-w-3xl mx-auto text-justify"
      >
        My story begins in Hong Kong and found a new chapter in Canada, where I completed high school in Hamilton before embarking on my undergraduate studies in Communication at the University of Ottawa.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="rounded-2xl bg-white/50 backdrop-blur-md shadow-lg p-8 max-w-3xl mx-auto  space-y-4"
      >
        <p className="text-black text-sm text-justify margin-bottom-20px">
          I have always been drawn to the power of stories and visual expression. My hobbies—drawing, painting, cooking, and immersing myself in films—are more than pastimes; they are my foundation for understanding how creativity connects with people. Spending hours on a sketch or testing a new recipe teaches me patience, attention to detail, and the subtle ways form evokes feeling.
        </p>
        <p className="text-black text-sm text-justify">
            Initially, I considered paths in Fine Arts or Film. I chose Communication because it provides a wider, more analytical framework for understanding the very connections I’ve always been fascinated by. It allows me to study the “how” and “why” behind influence and perception, while keeping my ultimate dream in sight: to contribute to the film industry through costume, set design, or other creative roles that define a story's visual and emotional core.
        </p>
        <p className="text-black text-sm text-justify">
            This site documents my journey of merging this artistic sensibility with rigorous academic exploration.
        </p>
      </motion.div>
    </main>
  );
}

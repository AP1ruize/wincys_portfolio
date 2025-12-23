import { motion } from "framer-motion";

export default function ILens() {

  return (
    <main className="pt-24 pb-16 px-6 text-center text-gray-800 select-none space-y-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="rounded-2xl bg-white/50 backdrop-blur-md shadow-lg p-8 max-w-3xl mx-auto text-3xl"
      >
        My Interdisciplinary Lens
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="rounded-2xl bg-white/50 backdrop-blur-md shadow-lg p-8 max-w-3xl mx-auto font-semibold text-2xl"
      >
        Connecting the Dots: My First-Year Perspective
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="rounded-2xl bg-white/50 backdrop-blur-md shadow-lg p-8 max-w-3xl mx-auto  space-y-4"
      >
        <h3 className="text-xl font-medium mb-2">Introduction</h3>
        <p className="text-black text-sm text-justify">
          I am at the very start of my university journey. While I have much more to learn, choosing to study Communication, Psychology, and Sociology together from the beginning is already shaping how I see the world of media and messages. It's helping me build a more complete picture, piece by piece.
        </p>
        <h3 className="text-xl font-medium mb-2 font-semibold">How I See It Coming Together:</h3>
        <p className="text-black text-sm text-justify">
          Based on what I've learned so far, here’s how each discipline helps me understand a different part of the story:
        </p>
        <p className="text-black text-sm text-justify">
            Communication gives me the tools to analyze how messages are shared. It's about understanding the craft—how to use an image or words to catch an audience's eye, how different platforms shape a story, and what makes content effective. My introductory courses are my first step into this world of strategic creation and analysis.
        </p>
        <p className="text-black text-sm text-justify">
            Psychology helps me ask questions about how people respond. Why does some content resonate emotionally? What drives someone to like, share, or comment? My first psychology course introduces me to the fundamentals of human behavior, attention, and social influence, which are key to understanding the audience behind the screen.
        </p>
        <p className="text-black text-sm text-justify">
            Sociology helps me see the social patterns and cultural influences. It reminds me that individuals are part of something bigger—communities, trends, and cultural moments. My sociology class teaches me to look for these larger contexts, to see how communication both reflects and shapes the society we live in.
        </p>
        <p className="text-black text-sm text-justify font-semibold">
          The Integrated View:
        </p>
        <p className="text-black text-sm text-justify">
            The real insight happens when I try to use these perspectives together. Let’s say I see a successful influencer campaign:
        </p>
        <p className="text-black text-sm text-justify">
            My Communication knowledge makes me look at the quality of the visuals and the clarity of the message.
        </p>
        <p className="text-black text-sm text-justify">
            My Psychology mindset makes me wonder about the emotional hooks and the sense of connection it fosters with followers.
        </p>
        <p className="text-black text-sm text-justify">
            My Sociology perspective encourages me to consider what current social values or group identities it appeals to.
        </p>
        <p className="text-black text-sm text-justify">
            This integrated way of thinking is exactly why I chose this path. It directly prepares me for my goal of working in digital communication or social media marketing. In a fast-paced media environment, creativity alone isn't enough. Success comes from content that is not only well-designed (Communication) but also psychologically resonant (Psychology) and culturally relevant (Sociology).
        </p>

        <p className="text-black text-sm text-justify font-semibold">
            Moving Forward:
        </p>
        <p className="text-black text-sm text-justify">
            I am excited to develop this lens further. With every new course and project, I will add more depth to each perspective and find stronger links between them. My goal is to build a flexible and thoughtful approach to communication—one that values genuine human connection, understands audience behavior, and responsibly navigates the social landscape. This interdisciplinary foundation is my first step toward becoming an effective and aware communicator.
        </p>

      </motion.div>
    </main>
  );
}

import { motion } from "framer-motion";

export default function AcademicPath() {

  return (
    <main className="pt-24 pb-16 px-6 text-center text-gray-800 select-none space-y-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="rounded-2xl bg-white/50 backdrop-blur-md shadow-lg p-8 max-w-3xl mx-auto"
      >
        My Academic Path
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="rounded-2xl bg-white/50 backdrop-blur-md shadow-lg p-8 max-w-3xl mx-auto font-semibold text-2xl"
      >
        Designing My Learning Map: Why I Chose These Three Disciplines
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="rounded-2xl bg-white/50 backdrop-blur-md shadow-lg p-8 max-w-3xl mx-auto  space-y-4"
      >
        <h3 className="text-xl font-medium mb-2">Introduction</h3>
        <p className="text-black text-sm text-justify">
          As a first-year student, I'm at the starting point of my academic exploration. I've chosen to pursue an Honors BA in Communication with a planned Minor in Psychology, while actively incorporating Sociology courses. This choice wasn't accidental—it stems from a core idea: to truly understand communication in our modern world, I must learn to listen to both the individual's voice and observe the pulse of society. Below is the interdisciplinary learning blueprint I've designed for myself in my first year.
        </p>
        <h3 className="text-xl font-medium mb-2">My Three Core Pillars</h3>
        <p className="text-black text-sm text-justify">
          My course selection revolves around three interconnected pillars:
        </p>
        <p className="text-black text-sm text-justify font-semibold">
          1. Communication – Understanding the How
        </p>
        <p className="text-black text-sm text-justify">
            This is my major's core. I aim to systematically understand how messages are created, shared, and interpreted.
        </p>
        <p className="text-black text-sm text-justify">
            Current Focus: In courses like Introduction to Media Studies (CMN 1160), I'm beginning to analyze various media content. In Introduction to Organizational Communication (CMN 1148), I explore how communication functions within groups. Looking ahead, I'll take courses in Visual Communication, Media Theories, and more.
        </p>
        <p className="text-black text-sm text-justify">
            For Me: It teaches me to analyze why a piece of communication works and how to strategically use words or images to connect. It provides the essential "toolkit" for communication.
        </p>
        <p className="text-black text-sm text-justify font-semibold">
            2. Psychology – Understanding the Why
        </p>
        <p className="text-black text-sm text-justify">
            This is my chosen minor. I'm taking Psychology to explore the internal logic behind why people behave and react the way they do.
        </p>
        <p className="text-black text-sm text-justify">
            Current Focus: In Introduction to Psychology: Foundations (PSY 1101), I'm being introduced to basic concepts like perception, learning, motivation, and social influence.
        </p>

        <p className="text-black text-sm text-justify">
            For Me: It helps me understand the audience—why are people drawn to certain content? How do emotions and cognitive processes shape their decisions? This adds a crucial layer of depth about the "person" to my Communication studies.
        </p>
        <p className="text-black text-sm text-justify font-semibold">
            3. Sociology – Understanding the Where
        </p>
        <p className="text-black text-sm text-justify">
            This is the perspective I'm weaving in through electives. Sociology helps me place communication within a broader context.
        </p>
        <p className="text-black text-sm text-justify">
            Current Focus: In Introduction to Sociology (SOC 1101), I'm learning to observe social structures, cultural norms, and patterns of group behavior.
        </p>
        <p className="text-black text-sm text-justify">
            For Me: It shows me that no communication happens in a vacuum. An individual's response is always influenced by social trends, cultural backgrounds, and group dynamics. It provides me with a necessary "wide-angle lens."
        </p>
        <p className="text-black text-sm text-justify font-semibold">
            Connecting Them Together:
        </p>
        <p className="text-black text-sm text-justify">     
            Even in my first year, I can start to see the connections on a basic level. For example, when discussing a social media trend:
        </p>
        <p className="text-black text-sm text-justify">
            I use my Communication perspective to look at how it's presented.
        </p>
        <p className="text-black text-sm text-justify">
            I use my Psychology curiosity to think about why it triggers specific emotions or engagement from people.
        </p>
        <p className="text-black text-sm text-justify">
            I use my Sociology lens to notice if it reflects a larger youth culture or social trend.
        </p>
        <p className="text-black text-sm text-justify">
            This intentional combination of disciplines is my preparation for a future in digital communication or social media marketing. I believe that effective communicators will need not only creativity and skill but also a mindset capable of synthesizing an understanding of individual psychology with the rhythms of society.
        </p>
        <h3 className="text-xl font-medium mb-2">The Path Ahead</h3>
        <p className="text-black text-sm text-justify">
            This is just the beginning. As I move into courses like Research Methods in Communication, Communication and Culture, and Contemporary Social Issues, I will continue to build this framework, making the connections between these three fields stronger and clearer. My academic path is a self-designed map toward deeper understanding.
        </p>
        


      </motion.div>
    </main>
  );
}

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/swiper-bundle.css";

const images=[
    ["11", "12"],
    ["21", "22", "23"],
    ["31", "32", "33", "34"],
    ["41", "42", "43", "44"],
    ["51", "52", "53", "54", "55", "56"]
];



export default function Portfolio() {

  return (
    <main className="pt-24 pb-16 px-6 text-center text-gray-800 select-none space-y-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="rounded-2xl bg-white/50 backdrop-blur-md shadow-lg p-8 max-w-3xl mx-auto"
      >
        Portfolio
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="rounded-2xl bg-white/50 backdrop-blur-md shadow-lg p-8 max-w-3xl mx-auto text-justify"
      >
        Here's my portfolio.
      </motion.p>
      {
        images.map((group, idx) => (
        <motion.div key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="rounded-2xl bg-white/50 backdrop-blur-md shadow-lg p-8 max-w-3xl mx-auto space-y-6"
        >
            <Swiper
            modules={[Pagination, Navigation]}
            pagination={{ type: "fraction" }}
            navigation
            spaceBetween={16}
            className="rounded-xl bg-black"
            >
            {images[idx].map((src, index) => (
            <SwiperSlide key={index} className="flex items-center justify-center bg-black">
              <img
                src={"/images/"+src+".jpg"}
                alt={`Portfolio image ${group}-${index + 1}`}
                className="block mx-auto max-h-[520px] w-auto max-w-full object-contain h-auto"
              />
            </SwiperSlide>
            ))}
            </Swiper>

            {/* 一行说明文字 */}
            <p className="text-black text-sm text-justify leading-relaxed">
            </p>
        </motion.div> 
        ))
      }


    

    </main>
  );
}

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

// IMAGES
import saf1 from "./assets/saf1.jpeg";
import saf2 from "./assets/saf2.jpeg";
import saf3 from "./assets/saf3.jpeg";
import saf4 from "./assets/saf4.jpeg";
import saf5 from "./assets/saf5.jpeg";
import saf6 from "./assets/saf6.jpeg";
import saf7 from "./assets/saf7.jpeg";
import saf8 from "./assets/saf8.jpeg";
import saf9 from "./assets/saf9.jpeg";
import saf11 from "./assets/saf11.jpeg";

// AUDIO
import music from "./assets/music.mp3";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [startParty, setStartParty] = useState(false);
  const [playMusic, setPlayMusic] = useState(false);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleStart = () => {
    setStartParty(true);
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const images = [
    { img: saf8, text: "حلوة مايو" },
    { img: saf2, text: "حلوه بردو اي الجديد" },
    { img: saf3, text: " شبه الورده ربنا يحميها 🌸" },
    { img: saf4, text: "قمر  " },
    { img: saf5, text: "  عسل 💕" },
    { img: saf6, text: "عسل بردو" },
    { img: saf7, text: "كل سنه وانت عسوله كدا" },
    { img: saf1, text: "السنه الجايه اشوفك احلى خريجه في الدنيا🎓" },
    { img: saf9, text: "كل سنه وانت طيبه يحبيبي🥰" },
  ];

  return (
    <div className="bg-[#0f0f14] min-h-screen text-white overflow-hidden relative">
      {/* AUDIO */}
      <audio
        ref={audioRef}
        loop
        src={music}
        onLoadedMetadata={() => {
          setDuration(audioRef.current.duration);
        }}
        onTimeUpdate={() => {
          setCurrentTime(audioRef.current.currentTime);
        }}
      />

      {/* LOADING */}
      <AnimatePresence>
        {loading && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-pink-500 via-purple-500 to-black"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-6xl"
            >
              💖
            </motion.div>

            <h1 className="mt-6 text-2xl sm:text-3xl font-bold text-center px-4 font-en">
              Happy Birthday 🎀
            </h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* INTRO */}
      {!loading && !startParty && (
        <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-gradient-to-b from-[#151520] to-[#0f0f14]">
          <motion.h1 className="text-5xl sm:text-6xl md:text-8xl font-bold text-pink-400 leading-tight font-en">
            Happy Birthday 🎀
          </motion.h1>

          <motion.p className="mt-6 text-base sm:text-lg md:text-2xl text-pink-100 max-w-xl font-ar">
            لأحلى بنوته كبرت سنة النهارده ❤️
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStart}
            className="mt-10 px-8 sm:px-10 py-4 rounded-full bg-pink-500 text-white text-lg sm:text-xl shadow-[0_0_40px_rgba(236,72,153,0.7)] font-ar"
          >
            اضغطي يلا ✨
          </motion.button>
        </div>
      )}

      {/* MAIN */}
      {startParty && (
        <>
          <Confetti numberOfPieces={250} recycle />

          <div className="absolute top-[-200px] left-[-100px] w-[400px] h-[400px] bg-pink-500/30 blur-[150px]" />

          <div className="relative z-10 px-4 sm:px-5 pb-44">
            {/* MESSAGE */}
            <div className="mt-10 bg-white/10 border border-white/10 backdrop-blur-xl rounded-3xl p-6 text-center font-ar">
              <h2 className="text-3xl md:text-5xl font-bold text-pink-300">
                كل سنة وانتي أجمل حاجة حصلت في مايو، كل سنه وانت طيبه يا منونه
                وكل سنه وانت يارب اشوفك محققه اللي نفسك فيه يارب وبتضحكي علطول
                كدا❤️{" "}
              </h2>
            </div>

            {/* AGE */}
            <div className="mt-10 text-center font-ar">
              <h1 className="text-7xl md:text-9xl font-bold text-pink-400">
                22
              </h1>
              <p className="text-pink-100">Years of Being Beautiful ✨</p>
            </div>

            {/* SPECIAL IMAGE */}
            {/* SPECIAL IMAGE */}
            <div className="mt-14 max-w-md mx-auto">
              <div className="relative rounded-[32px] overflow-hidden border border-pink-400/30 shadow-[0_0_40px_rgba(236,72,153,0.35)] bg-black">
                <img src={saf11} className="w-full h-auto object-contain" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                <div className="absolute bottom-6 left-0 w-full text-center px-4 font-ar">
                  <h2 className="text-3xl sm:text-4xl font-bold text-pink-200 drop-shadow-lg">
                    Birthday Girl 🎀
                  </h2>

                  <p className="mt-2 text-white/90 text-sm sm:text-base">
                    أجمل حد كمل 22 سنة ✨
                  </p>
                </div>
              </div>
            </div>

            {/* CALENDAR */}
            <div className="mt-14 max-w-md mx-auto bg-white/10 backdrop-blur-xl rounded-3xl p-6 font-ar">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-2xl font-bold">May 2026</h3>
                <span>🎀</span>
              </div>

              <div className="grid grid-cols-7 gap-3 text-center">
                {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
                  <div key={d} className="text-pink-200">
                    {d}
                  </div>
                ))}

                {Array.from({ length: 31 }).map((_, i) => {
                  const day = i + 1;

                  return (
                    <div
                      key={day}
                      className={`h-10 w-10 mx-auto flex items-center justify-center rounded-full
                      ${
                        day === 20
                          ? "bg-pink-500 shadow-[0_0_25px_rgba(236,72,153,0.8)]"
                          : "bg-white/5"
                      }`}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SLIDER */}
            <div className="mt-16">
              <Swiper modules={[Autoplay]} autoplay={{ delay: 2500 }} loop>
                {images.map((item, i) => (
                  <SwiperSlide key={i}>
                    <div className="relative h-[450px] w-full rounded-3xl overflow-hidden bg-black/30">
                      <img
                        src={item.img}
                        className="w-full h-full object-contain"
                      />

                      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black via-black/60 to-transparent" />

                      <div className="absolute bottom-6 left-0 w-full text-center px-4">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white drop-shadow-lg font-ar">
                          {item.text}
                        </h2>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          {/* MUSIC PLAYER */}
          <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[90%] md:w-[650px] z-50 bg-pink-500/20 backdrop-blur-xl rounded-3xl p-4 font-ar">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <img
                  src={saf6}
                  className="w-12 h-12 rounded-xl object-cover flex-shrink-0 shadow-md"
                />

                <div className="leading-tight">
                  <h3>عيد ميلاد منونه🥰</h3>
                </div>
              </div>

              <button
                onClick={async () => {
                  try {
                    if (!audioRef.current) return;

                    if (playMusic) {
                      audioRef.current.pause();
                    } else {
                      audioRef.current.currentTime = 0;
                      await audioRef.current.play();
                    }

                    setPlayMusic(!playMusic);
                  } catch (e) {
                    console.log(e);
                  }
                }}
                className="w-12 h-12 rounded-full bg-pink-400 flex items-center justify-center text-xl"
              >
                {playMusic ? "⏸" : "▶"}
              </button>
            </div>

            <div className="mt-3 h-1 bg-white/20 rounded-full">
              <div
                className="h-full bg-pink-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

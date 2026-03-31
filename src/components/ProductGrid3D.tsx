import { motion } from "framer-motion";
import React from "react";

const products = [
  {
    name: "3D Hologram",
    video: "https://dqs5mp0tvnxs.cloudfront.net/Hologram_Gif_New_9c8ad70289.webm",
  },
  {
    name: "Interactive Screens",
    video: "https://dqs5mp0tvnxs.cloudfront.net/Interactive_Screens_Gif_New_7bd0ee49ac.webm",
  },
  {
    name: "AR & VR",
    video: "https://dqs5mp0tvnxs.cloudfront.net/VR_Gif_New_f25d2d6910_1_aa1913c0e7.webm",
  },
  {
    name: "Projection Mapping",
    video: "https://dqs5mp0tvnxs.cloudfront.net/Projection_Mapping_Gif_58b83346e9.webm",
  },
  {
    name: "Kinetics",
    video: "https://dqs5mp0tvnxs.cloudfront.net/Kinetics_Gif_New_362317ff8e.webm",
  },
  {
    name: "Custom LED Display",
    video: "https://dqs5mp0tvnxs.cloudfront.net/LED_Display_Gif_New_4b52b5a6b7.webm",
  },
  {
    name: "Interactive Games",
    video: "https://dqs5mp0tvnxs.cloudfront.net/Interactive_Games_Gif_New_c113b94c32.webm",
  },
  {
    name: "Dynamic LED Wall",
    video: "https://dqs5mp0tvnxs.cloudfront.net/Dynamic_Wall_Gif_New_cef0388e2a.webm",
  },
  {
    name: "Robotics",
    video: "https://dqs5mp0tvnxs.cloudfront.net/Robotics_Gif_5b9e934e4f.webm",
  },
];

const ProductGrid = () => {
  return (
    <section className="bg-[#000000] py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
          <p className="font-mono text-xs tracking-[0.3em] text-primary mb-4 uppercase">OUR CAPABILITIES</p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Emotional, Human-like Experiences
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Cutting-edge technology solutions that bridge the gap between digital innovation and physical interaction.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-10">
          {products.map((item, i) => (
            <div
              key={i}
              className={`relative group w-[180px] h-[190px] ${
                i % 2 !== 0 ? "mt-6" : ""
              }`}
            >

            <div
              className="
                absolute inset-0 rounded-2xl
                bg-gradient-to-b from-[#0b1c2c] to-[#07101a]
                border border-cyan-500/20
                backdrop-blur-md
                transition-all duration-300
                group-hover:from-[#12324a]
                group-hover:to-[#0a1f2f]
                group-hover:border-cyan-400/40
                group-hover:shadow-[0_0_20px_rgba(0,255,255,0.2)]
              "
            ></div>
              <video
                src={item.video}
                autoPlay
                loop
                muted
                playsInline
                className="
                  relative z-10
                  mt-[-32%]
                  mx-auto
                  scale-[1.37]
                  transition-transform duration-300 ease-out
                  group-hover:scale-[1.5]
                  group-hover:-translate-y-2
                "
                />
              <h3 className="text-white text-center mt-2 text-sm relative z-10 transition-all duration-300 group-hover:text-cyan-300">
                {item.name}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProductGrid;
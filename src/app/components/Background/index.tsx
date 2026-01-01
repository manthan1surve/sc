"use client";

import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { type ISourceOptions } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

const Background = () => {
  const [init, setInit] = useState(false);
  const [dynamicOptions, setDynamicOptions] = useState({
    number: 10,
    distance: 250,
  });

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  useEffect(() => {
    const viewPortWidth = document.body.clientWidth;
    viewPortWidth < 768
      ? setDynamicOptions({
          number: 10,
          distance: 250,
        })
      : setDynamicOptions({
          number: 15,
          distance: 500,
        });
  }, []);

  const options: ISourceOptions = useMemo(
  () => ({
    autoPlay: true,
    fpsLimit: 120,

    background: {
      color: "#000000",
      image: "url('Background.png')",
      position: "50% 50%",
      repeat: "no-repeat",
      size: "cover",
    },

    // =========================
    // 🔷 TRIANGLE NETWORK
    // =========================
    particles: {
      number: { value: dynamicOptions.number },

      color: { value: "#151341" },
      opacity: { value: 0.5 },

      links: {
        enable: true,
        distance: dynamicOptions.distance,
        color: "#2c1c48",
        opacity: 0.5,
        width: 1,
        triangles: {
          enable: true,
          color: "#7e60c0",
          opacity: 0.25,
        },
      },

      move: {
        enable: true,
        speed: 0.5,
        direction: "none",
        outModes: "out",
      },
    },

    // =========================
    // 🔥 FIRE EMITTER (NEW)
    // =========================
    emitters: {
      position: { x: 50, y: 100 }, // bottom-center
      rate: { quantity: 4, delay: 0.1 },
      size: { width: 140, height: 0 },

      particles: {
        shape: { type: "circle" },

        color: {
          value: ["#ff4500", "#ff8c00", "#ffd700"],
        },

        opacity: {
          value: { min: 0.3, max: 0.7 },
          animation: {
            enable: true,
            speed: 2,
            startValue: "max",
            destroy: "min",
          },
        },

        size: {
          value: { min: 1, max: 3 },
          animation: {
            enable: true,
            speed: 3,
            startValue: "min",
            destroy: "max",
          },
        },

        move: {
          enable: true,
          direction: "top",
          speed: { min: 0.6, max: 1.4 },
          outModes: { default: "destroy" },
        },

        life: {
          duration: { value: { min: 1, max: 2 } },
          count: 1,
        },
      },
    },

    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: "repulse",
        },
      },
      modes: {
        repulse: { distance: 80 },
      },
    },

    detectRetina: true,
  }),
  [dynamicOptions.distance, dynamicOptions.number]
);


  

  if (init) {
    return (
      <Particles id="tsparticles" options={options} className="fixed inset-0" />
    );
  }

  return null;
};

export default Background;

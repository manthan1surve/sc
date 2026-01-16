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
    }).then(() => setInit(true));
  }, []);

  useEffect(() => {
    const viewPortWidth = document.body.clientWidth;
    viewPortWidth < 768
      ? setDynamicOptions({ number: 10, distance: 250 })
      : setDynamicOptions({ number: 15, distance: 500 });
  }, []);

  const options: ISourceOptions = useMemo(
    () => ({
      autoPlay: true,
      fpsLimit: 120,

      background: {
        color: "#000000",
        image: "url('Background3.png')",
        position: "50% 50%",
        repeat: "no-repeat",
        size: "cover",
      },

      particles: {
        number: { value: dynamicOptions.number },
        color: { value: "#151341" },
        opacity: { value: 1 },

        links: {
          enable: true,
          distance: dynamicOptions.distance,
          color: "#2c1c48",
          opacity: 0.5,
          width: 1,
          triangles: {
            enable: true,
            color: "#182841",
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
    [dynamicOptions.number, dynamicOptions.distance]
  );

  if (!init) return null;

  return <Particles id="tsparticles" options={options} className="fixed inset-0" />;
};

export default Background;

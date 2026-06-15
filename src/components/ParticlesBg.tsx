import { useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine, ISourceOptions } from "@tsparticles/engine";

/**
 * Interactive constellation background (the classic "particles.js" effect,
 * via the maintained tsParticles engine). Lines reach toward the cursor on
 * hover, particles bubble in size, and clicking spawns more.
 */
export default function ParticlesBg() {
  const options = useMemo<ISourceOptions>(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 60,
      detectRetina: true,
      background: { color: "transparent" },
      particles: {
        number: { value: 80, density: { enable: true, width: 1920, height: 1080 } },
        color: { value: ["#8ea2ff", "#6e5cff", "#b9c4ff"] },
        links: {
          enable: true,
          color: "#6e5cff",
          distance: 140,
          opacity: 0.22,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.8,
          direction: "none",
          random: true,
          outModes: { default: "out" },
        },
        opacity: { value: { min: 0.2, max: 0.6 } },
        size: { value: { min: 1, max: 3 } },
      },
      interactivity: {
        // listen on the window so hover works even though the canvas
        // is behind the page content (pointer-events: none)
        detectsOn: "window",
        events: {
          onHover: { enable: true, mode: ["grab", "bubble"] },
          onClick: { enable: true, mode: "push" },
        },
        modes: {
          grab: { distance: 180, links: { opacity: 0.55 } },
          bubble: { distance: 160, size: 5, duration: 2, opacity: 0.8 },
          push: { quantity: 3 },
        },
      },
    }),
    []
  );

  return (
    <ParticlesProvider
      init={async (engine: Engine) => {
        await loadSlim(engine);
      }}
    >
      <Particles id="tsparticles" className="particles-bg" options={options} />
    </ParticlesProvider>
  );
}

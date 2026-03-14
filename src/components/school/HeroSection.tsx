import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-illustration.png";

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-hero-gradient h-[calc(100dvh-116px)] flex flex-col justify-center gap-20">
      {/* Decorative blobs */}
      <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-soft-pink opacity-60 blur-3xl" />
      <div className="absolute top-20 right-1/3 w-64 h-64 rounded-full bg-soft-blue opacity-50 blur-3xl" />
      <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-soft-green opacity-50 blur-3xl" />

      <div className="container relative z-10 pt-4 pb-20">
        {/* <div className="container relative z-10 py-16 md:py-24 lg:pt-20"> */}
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            {/* <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse-soft" />
              Ліцензована школа МОН
            </div> */}

            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] mb-4">
              {/* Ліщинська Гімназія —{" "}
              <span className="text-gradient-primary">якісна освіта</span> для
              вашої дитини */}
              {/*  */}
              Сучасна школа —{" "}
              <span className="text-gradient-primary">найкращий вибір</span> для
              вашої дитини
              {/*  */}
              {/* <span className="text-gradient-primary">
                Ліщинська гімназія
              </span>{" "}
              Станишівської сільської ради Житомирського району Житомирської
              області */}
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6 max-w-lg">
              Сучасний навчальний заклад з багаторічними традиціями та
              індивідуальним підходом до кожного учня.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="lg">
                Спробувати безкоштовно
              </Button>
              <Button variant="hero-outline" size="lg">
                Отримати консультацію
              </Button>
            </div>

            {/* Mini stats */}
            <div className="flex flex-wrap gap-8 mt-8">
              {[
                { value: "60 000+", label: "учнів" },
                { value: "39", label: "країн" },
                { value: "98%", label: "задоволених" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-heading text-2xl font-black text-primary">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-2xl scale-95" />
              <img
                src={heroImage}
                alt="Учні онлайн школи"
                className="relative z-10 w-full max-w-md lg:max-w-lg animate-float"
              />
              {/* Floating card */}
              {/* <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute -bottom-4 -left-4 bg-card rounded-2xl shadow-card p-4 border border-border"
              >
                <div className="text-sm font-heading font-bold">🎯 Профорієнтація</div>
                <div className="text-xs text-muted-foreground mt-1">Дізнайся свої сильні сторони</div>
              </motion.div> */}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="bg-highlight rounded-full mx-auto max-w-2xl mb-8 py-3 px-6 text-center absolute bottom-0 left-[50%] translate-x-[-50%]">
        <p className="text-sm font-heading font-semibold text-highlight-foreground">
          Скрольте далі. Будемо знайомитися ближче. ⬇
        </p>
      </div>
    </section>
  );
};

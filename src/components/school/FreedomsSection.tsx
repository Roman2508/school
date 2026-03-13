import { motion } from "framer-motion";
import { Clock, MapPin, BookOpen, Users, Headphones } from "lucide-react";

const freedoms = [
  {
    icon: Clock,
    title: "Графік",
    description: "Самі складайте графік занять відповідно до стилю життя дитини. Усі матеріали доступні 24/7.",
    color: "bg-soft-blue",
  },
  {
    icon: BookOpen,
    title: "Пріоритет",
    description: "Більше годин улюблених предметів та заглиблюйтесь у них. Інші складете потім.",
    color: "bg-soft-yellow",
  },
  {
    icon: MapPin,
    title: "Локація",
    description: "Слухайте уроки будь-де — школа буде з вами всюди. Тільки подбайте про інтернет.",
    color: "bg-soft-green",
  },
  {
    icon: Headphones,
    title: "Стиль навчання",
    description: "Дитина вчиться так, як їй подобається, у комфортній для себе атмосфері.",
    color: "bg-soft-pink",
  },
  {
    icon: Users,
    title: "Вільний час",
    description: "Виспатися, зайнятися хобі — святе право дитини, яка самостійно планує свій час.",
    color: "bg-soft-blue",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export const FreedomsSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black mb-4">
            Школа, де{" "}
            <span className="text-gradient-primary">вчать обирати</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Розуміти себе – найцінніше, чого може навчити сучасна школа. Довкола цієї здорової уваги до себе ми й будуємо навчання.
          </p>
        </motion.div>

        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-heading text-xl md:text-2xl font-bold text-center mb-10"
        >
          5 Свобод нашої школи
        </motion.h3>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {freedoms.map((freedom) => (
            <motion.div
              key={freedom.title}
              variants={item}
              className="group relative bg-card rounded-2xl border border-border p-6 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
            >
              <div className={`w-14 h-14 ${freedom.color} rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
                <freedom.icon className="w-7 h-7 text-primary" />
              </div>
              <h4 className="font-heading font-bold text-lg mb-2">{freedom.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {freedom.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

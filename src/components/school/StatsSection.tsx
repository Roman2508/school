import { motion } from "framer-motion";

const stats = [
  { value: "60 000+", label: "людей користується платформою", emoji: "👨‍🎓" },
  { value: "26 340+", label: "навчальних матеріалів", emoji: "📚" },
  { value: "39 країн", label: "дивляться наші уроки", emoji: "🌍" },
  { value: "98%", label: "родин задоволені", emoji: "❤️" },
];

export const StatsSection = () => {
  return (
    <section className="py-20 bg-stats-gradient relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary-foreground blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-primary-foreground blur-3xl" />
      </div>

      <div className="container relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl md:text-4xl font-black text-center mb-14 text-primary-foreground"
        >
          Освітня спільнота
        </motion.h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <div className="text-4xl mb-3">{stat.emoji}</div>
              <div className="font-heading text-3xl md:text-4xl font-black text-primary-foreground mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-primary-foreground/80">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

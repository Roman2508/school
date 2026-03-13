import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Реєстрація на сайті",
    description: "Заповніть коротку заявку. Ми даємо безкоштовний демо-доступ на 14 днів.",
  },
  {
    step: "02",
    title: "Підготовка документів",
    description: "Свідоцтво про народження, паспорт батьків та документи з попередньої школи. Все онлайн.",
  },
  {
    step: "03",
    title: "Початок навчання",
    description: "Після оформлення ви отримаєте доступ до платформи і можете розпочинати навчання!",
  },
];

export const HowToJoinSection = () => {
  return (
    <section className="py-20 md:py-28 bg-accent/20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black mb-4">
            Як{" "}
            <span className="text-gradient-primary">приєднатися</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Долучитися до нашої школи легко — лише 3 кроки
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-card">
                <span className="font-heading font-black text-xl text-primary-foreground">
                  {s.step}
                </span>
              </div>
              <h3 className="font-heading font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {s.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

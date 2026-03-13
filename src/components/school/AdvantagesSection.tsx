import { motion } from "framer-motion";
import { BarChart3, Users, Gamepad2, ShieldCheck, GraduationCap, HeartHandshake } from "lucide-react";

const advantages = [
  {
    icon: BarChart3,
    title: "Освітня аналітика",
    items: ["Детальний формат звіту для батьків", "Оновлений прогрес учня", "Профорієнтаційне тестування"],
    color: "bg-soft-blue",
  },
  {
    icon: Users,
    title: "Соціалізація",
    items: ["Групові проєкти 1–11 класів", "Клуби за інтересами", "Шкільне самоврядування"],
    color: "bg-soft-pink",
  },
  {
    icon: Gamepad2,
    title: "Гейміфікація",
    items: ["Фокус-режим навчання", "Розділ «Мій прогрес»", "Персоналізований інтерфейс"],
    color: "bg-soft-green",
  },
  {
    icon: ShieldCheck,
    title: "Офіційна освіта",
    items: ["Ліцензія МОН", "Державна програма", "Визнані документи"],
    color: "bg-soft-yellow",
  },
  {
    icon: GraduationCap,
    title: "Індивідуальний підхід",
    items: ["Комфортний темп навчання", "Увага до цікавих предметів", "Без стресу"],
    color: "bg-soft-blue",
  },
  {
    icon: HeartHandshake,
    title: "Підтримка вчителів",
    items: ["Регулярні консультації", "Допомога в чаті", "Мотивація дітей"],
    color: "bg-soft-pink",
  },
];

export const AdvantagesSection = () => {
  return (
    <section id="features" className="py-20 md:py-28 bg-accent/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black mb-4">
            Переваги, яких{" "}
            <span className="text-gradient-primary">немає в інших</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Чому нам довіряють тисячі родин по всьому світу
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((adv, i) => (
            <motion.div
              key={adv.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="bg-card rounded-2xl border border-border p-6 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 group"
            >
              <div className={`w-12 h-12 ${adv.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <adv.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-lg mb-3">{adv.title}</h3>
              <ul className="space-y-2">
                {adv.items.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

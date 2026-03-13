import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const programs = [
  {
    grades: "1-4 клас",
    title: "Початкова школа",
    features: [
      "Ніжна адаптація дитини до школи",
      "Навчання за програмою НУШ",
      "Онлайн-уроки або перегляди записів",
      "Класи до 20 учнів",
      "Постійний зв'язок з батьками",
    ],
    color: "bg-soft-green",
    borderColor: "border-soft-green",
  },
  {
    grades: "5-11 клас",
    title: "Середня та старша школа",
    features: [
      "Індивідуальна траєкторія навчання",
      "Індивідуальний графік",
      "Підготовка до ЗНО/НМТ",
      "Набірна система оцінювання",
      "Розмовні клуби з англійської",
    ],
    color: "bg-soft-blue",
    borderColor: "border-soft-blue",
    popular: true,
  },
  {
    grades: "За кордоном",
    title: "Для учнів за кордоном",
    features: [
      "Навчання в іноземній та українській школах",
      "Перезарахування оцінок",
      "Матеріали українською мовою",
      "1-11 класи включно",
      "Свідоцтво державного зразка",
    ],
    color: "bg-soft-yellow",
    borderColor: "border-soft-yellow",
  },
];

export const ProgramsSection = () => {
  return (
    <section id="programs" className="py-20 md:py-28 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black mb-4">
            Навчальні{" "}
            <span className="text-gradient-primary">програми</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Обирайте програму, яка найкраще підходить вашій дитині
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, i) => (
            <motion.div
              key={program.grades}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className={`relative bg-card rounded-2xl border-2 ${program.popular ? "border-primary shadow-hero" : "border-border shadow-card"} p-8 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1`}
            >
              {program.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary rounded-full px-4 py-1 text-xs font-heading font-bold text-primary-foreground">
                  Популярне
                </div>
              )}

              <div className={`inline-block ${program.color} rounded-xl px-4 py-2 mb-4`}>
                <span className="font-heading font-bold text-sm">{program.grades}</span>
              </div>

              <h3 className="font-heading text-xl font-bold mb-4">{program.title}</h3>

              <ul className="space-y-3 mb-8">
                {program.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="text-primary mt-0.5">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={program.popular ? "hero" : "hero-outline"}
                size="default"
                className="w-full"
              >
                Дізнатись більше <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

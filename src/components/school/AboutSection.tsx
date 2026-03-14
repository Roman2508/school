import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

import schoolPhoto from "../../assets/school-photo.jpg";

const highlights = [
  "Індивідуальний підхід до кожного учня",
  "Міжнародні освітні стандарти",
  "Сучасне обладнання та STEM-лабораторії",
  "Розвиток критичного мислення та soft skills",
];

export const AboutSection = () => {
  return (
    <section className="py-20 md:py-28 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Про нашу школу
            </span> */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground mb-6 font-heading leading-tight">
              Сучасна освіта для{" "}
              <span className="text-gradient-primary">майбутніх лідерів</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-base md:text-lg">
              <p>
                Наша школа — це сучасний освітній простір, де кожна дитина
                отримує індивідуальний підхід та якісну освіту. Ми поєднуємо
                найкращі українські освітні традиції з інноваційними
                міжнародними методиками.
              </p>
              <p>
                Наша місія — виховати покоління свідомих, творчих та впевнених у
                собі особистостей, здатних змінювати світ на краще.
              </p>
            </div>

            <ul className="mt-8 space-y-3">
              {highlights.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="flex items-center gap-3 text-foreground"
                >
                  <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                  <span className="font-medium">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Image collage */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-card-hover">
              <img
                src={schoolPhoto}
                alt="Учні в сучасному класі"
                className="w-full h-[420px] object-cover"
                loading="lazy"
              />
              {/* Overlay accent card */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent p-6 pt-16">
                <p className="text-primary-foreground font-heading font-bold text-xl">
                  15+ років досвіду
                </p>
                <p className="text-primary-foreground/80 text-sm mt-1">
                  Більше 800 учнів щороку обирають нашу школу
                </p>
              </div>
            </div>

            {/* Floating accent card */}
            {/* <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -top-6 -right-16"
            >
              <div className="flex flex-col gap-4">
                <div className="bg-card border border-border rounded-2xl shadow-card-hover p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                    <span className="text-2xl">🏆</span>
                  </div>
                  <div>
                    <p className="font-bold text-foreground text-sm">
                      98% випускників
                    </p>
                    <p className="text-xs text-muted-foreground">
                      вступають до ВНЗ
                    </p>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-2xl shadow-card-hover p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                    <span className="text-2xl">🏆</span>
                  </div>
                  <div>
                    <p className="font-bold text-foreground text-sm">
                      98% випускників
                    </p>
                    <p className="text-xs text-muted-foreground">
                      вступають до ВНЗ
                    </p>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-2xl shadow-card-hover p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                    <span className="text-2xl">🏆</span>
                  </div>
                  <div>
                    <p className="font-bold text-foreground text-sm">
                      98% випускників
                    </p>
                    <p className="text-xs text-muted-foreground">
                      вступають до ВНЗ
                    </p>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-2xl shadow-card-hover p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                    <span className="text-2xl">🏆</span>
                  </div>
                  <div>
                    <p className="font-bold text-foreground text-sm">
                      98% випускників
                    </p>
                    <p className="text-xs text-muted-foreground">
                      вступають до ВНЗ
                    </p>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-2xl shadow-card-hover p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                    <span className="text-2xl">🏆</span>
                  </div>
                  <div>
                    <p className="font-bold text-foreground text-sm">
                      98% випускників
                    </p>
                    <p className="text-xs text-muted-foreground">
                      вступають до ВНЗ
                    </p>
                  </div>
                </div>
              </div>
            </motion.div> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export const CTASection = () => {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-stats-gradient rounded-3xl p-10 md:p-16 text-center overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-primary-foreground blur-3xl" />
            <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-primary-foreground blur-3xl" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl font-black text-primary-foreground mb-4">
              2 тижні вільного доступу
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8">
              Заходьте, поклацайте та відчуйте, чи підходить вам і дитині наша платформа
            </p>
            <Button variant="highlight" size="xl">
              Тестувати платформу безкоштовно
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

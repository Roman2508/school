import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const news = [
  {
    date: "10 березня 2026",
    category: "Освіта",
    title: "Нова STEM-лабораторія відкрита для учнів",
    excerpt: "Сучасна лабораторія з робототехніки, 3D-друку та програмування тепер доступна для всіх учнів школи.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&h=400&fit=crop",
    color: "bg-primary/10 text-primary",
  },
  {
    date: "5 березня 2026",
    category: "Спорт",
    title: "Команда школи перемогла на міських змаганнях",
    excerpt: "Наші баскетболісти здобули перше місце на змаганнях серед шкіл Києва.",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=400&fit=crop",
    color: "bg-soft-green text-foreground",
  },
  {
    date: "28 лютого 2026",
    category: "Мистецтво",
    title: "Виставка учнівських робіт у галереї міста",
    excerpt: "Талановиті учні презентували свої роботи на міській виставці сучасного мистецтва.",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop",
    color: "bg-soft-pink text-foreground",
  },
  {
    date: "20 лютого 2026",
    category: "Наука",
    title: "Учні представили проєкти на науковій конференції",
    excerpt: "П'ятеро учнів старших класів успішно виступили на Всеукраїнській науковій конференції.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=400&fit=crop",
    color: "bg-soft-yellow text-foreground",
  },
];

export const NewsAltSection = () => {
  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4"
        >
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-3">
              Варіант 2
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black">
              Новини <span className="text-gradient-primary">школи</span>
            </h2>
          </div>
          <Button variant="outline" className="rounded-full gap-2 group">
            Усі новини
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>

        {/* 2-column masonry-like grid: big left + 3 right */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Featured big card */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden border border-border bg-card shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
          >
            <div className="relative overflow-hidden aspect-[16/10]">
              <img
                src={news[0].image}
                alt={news[0].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${news[0].color}`}>
                {news[0].category}
              </span>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                <Calendar className="w-3.5 h-3.5" />
                {news[0].date}
              </div>
              <h3 className="font-heading font-bold text-xl mb-2 group-hover:text-primary transition-colors">
                {news[0].title}
              </h3>
              <p className="text-muted-foreground line-clamp-3">{news[0].excerpt}</p>
            </div>
          </motion.article>

          {/* 3 smaller horizontal cards */}
          <div className="flex flex-col gap-4">
            {news.slice(1).map((item, i) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-border bg-card shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group flex overflow-hidden flex-1"
              >
                <div className="relative overflow-hidden w-36 md:w-44 shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 flex flex-col justify-center min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${item.color}`}>
                      {item.category}
                    </span>
                    <span className="text-[11px] text-muted-foreground">{item.date}</span>
                  </div>
                  <h4 className="font-heading font-bold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-muted-foreground line-clamp-2 mt-1 hidden sm:block">
                    {item.excerpt}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

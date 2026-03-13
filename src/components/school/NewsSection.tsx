import { motion } from 'framer-motion'
import { Calendar, ArrowRight } from 'lucide-react'

const news = [
  {
    id: 1,
    date: '10 березня 2026',
    category: 'Навчання',
    title: 'Нові курси з програмування для учнів 5–11 класів',
    excerpt:
      'Цього семестру ми запускаємо поглиблені курси з Python та веб-розробки. Учні зможуть створювати власні проєкти під керівництвом досвідчених менторів.',
    image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=600&h=400&fit=crop',
  },
  {
    id: 2,
    date: '5 березня 2026',
    category: 'Досягнення',
    title: 'Наші учні перемогли на міжнародній олімпіаді з математики',
    excerpt:
      'Команда школи здобула 3 золоті та 2 срібні медалі на International Math Olympiad у Відні. Вітаємо переможців!',
    image: 'https://api.pharm.zt.ua:9443/uploads/pharm_main_bg_min_213ec9bd83.jpg',
  },
  {
    id: 3,
    date: '28 лютого 2026',
    category: 'Оновлення',
    title: 'Оновлена платформа з новим інтерфейсом та функціоналом',
    excerpt:
      'Ми повністю перепроєктували навчальну платформу з урахуванням побажань учнів та батьків. Тепер навчатися стало ще зручніше.',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop',
  },
]

const categoryColors: Record<string, string> = {
  Навчання: 'bg-soft-blue text-accent-foreground',
  Досягнення: 'bg-soft-green text-primary',
  Оновлення: 'bg-soft-yellow text-highlight-foreground',
}

export const NewsSection = () => {
  return (
    <section id="news" className="py-20 md:py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12"
        >
          <div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black mb-3">
              Шкільні <span className="text-gradient-primary">новини</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl">
              Слідкуйте за останніми подіями та досягненнями нашої школи
            </p>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            Усі новини <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {news.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-card rounded-2xl border border-border overflow-hidden shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[3/2]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span
                  className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold ${categoryColors[item.category] || 'bg-muted text-muted-foreground'}`}
                >
                  {item.category}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.date}
                </div>
                <h3 className="font-heading font-bold text-base mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-3">{item.excerpt}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

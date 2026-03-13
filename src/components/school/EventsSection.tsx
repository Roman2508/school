import { motion } from "framer-motion";
import { MapPin, Clock, ArrowRight } from "lucide-react";

const events = [
  {
    id: 1,
    day: "15",
    month: "БЕР",
    title: "День відкритих дверей",
    description: "Запрошуємо познайомитися з нашою школою, поспілкуватися з викладачами та побачити навчальну платформу в дії.",
    time: "11:00 – 14:00",
    location: "Онлайн (Zoom)",
    color: "bg-primary",
  },
  {
    id: 2,
    day: "22",
    month: "БЕР",
    title: "Хакатон для учнів 7–11 класів",
    description: "48-годинний марафон ідей та коду. Учасники створять цифрові продукти, які вирішують реальні проблеми.",
    time: "10:00 – 18:00",
    location: "Онлайн + офлайн",
    color: "bg-secondary",
  },
  {
    id: 3,
    day: "05",
    month: "КВІ",
    title: "Батьківська конференція",
    description: "Обговорення нових навчальних програм, результатів семестру та планів на літні активності.",
    time: "18:00 – 20:00",
    location: "Онлайн (Google Meet)",
    color: "bg-highlight",
  },
  {
    id: 4,
    day: "12",
    month: "КВІ",
    title: "Наукова виставка «Юний дослідник»",
    description: "Учні презентують свої дослідницькі проєкти перед журі. Найкращі роботи будуть відзначені нагородами.",
    time: "09:00 – 15:00",
    location: "Онлайн",
    color: "bg-primary",
  },
];

export const EventsSection = () => {
  return (
    <section id="events" className="py-20 md:py-28 bg-accent/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12"
        >
          <div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black mb-3">
              Найближчі <span className="text-gradient-primary">події</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl">
              Цікаві заходи для учнів та батьків
            </p>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            Усі події <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {events.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="bg-card rounded-2xl border border-border p-5 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 group cursor-pointer flex gap-5"
            >
              <div className={`${event.color} rounded-xl min-w-[72px] h-[72px] flex flex-col items-center justify-center text-primary-foreground flex-shrink-0`}>
                <span className="text-2xl font-black leading-none">{event.day}</span>
                <span className="text-[10px] font-bold tracking-wider mt-0.5">{event.month}</span>
              </div>
              <div className="min-w-0">
                <h3 className="font-heading font-bold text-base mb-1 group-hover:text-primary transition-colors truncate">
                  {event.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                  {event.description}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {event.time}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {event.location}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

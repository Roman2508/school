import { motion } from "framer-motion";
import { MapPin, Clock, ArrowRight, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";

const events = [
  {
    day: "22",
    month: "БЕР",
    title: "День відкритих дверей",
    time: "10:00 – 14:00",
    location: "Головний корпус",
    tag: "Для батьків",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=300&fit=crop",
  },
  {
    day: "28",
    month: "БЕР",
    title: "Шкільний науковий фестиваль",
    time: "09:00 – 16:00",
    location: "Актова зала",
    tag: "STEM",
    image: "https://images.unsplash.com/photo-1567168544646-208fa5d408fb?w=400&h=300&fit=crop",
  },
  {
    day: "05",
    month: "КВІ",
    title: "Весняний концерт учнів",
    time: "17:00 – 19:00",
    location: "Актова зала",
    tag: "Мистецтво",
    image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=300&fit=crop",
  },
  {
    day: "12",
    month: "КВІ",
    title: "Спортивний турнір між класами",
    time: "10:00 – 15:00",
    location: "Спортзал",
    tag: "Спорт",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop",
  },
];

export const EventsAltSection = () => {
  return (
    <section className="py-20 md:py-28 bg-background">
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
              Найближчі <span className="text-gradient-primary">події</span>
            </h2>
          </div>
          <Button variant="outline" className="rounded-full gap-2 group">
            Календар подій
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-card overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
            >
              {/* Image with date badge overlay */}
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-primary rounded-xl w-14 h-14 flex flex-col items-center justify-center text-primary-foreground shadow-lg">
                  <span className="text-xl font-black leading-none">{event.day}</span>
                  <span className="text-[9px] font-bold tracking-wider mt-0.5">{event.month}</span>
                </div>
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-card/90 backdrop-blur-sm text-[11px] font-bold text-foreground">
                  {event.tag}
                </span>
              </div>

              <div className="p-4">
                <h3 className="font-heading font-bold text-sm mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {event.title}
                </h3>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3" />
                    {event.time}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3 h-3" />
                    {event.location}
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

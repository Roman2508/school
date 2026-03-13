import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const team = [
  {
    name: 'Іваненко Олена Петрівна',
    role: 'Директор школи',
    phone: '+380 (44) 123-45-67',
    email: 'director@school.ua',
    initials: 'ІО',
    gradient: 'from-primary to-primary/70',
  },
  {
    name: 'Петренко Андрій Васильович',
    role: 'Заступник директора з НВР',
    phone: '+380 (44) 123-45-68',
    email: 'zavuch@school.ua',
    initials: 'ПА',
    gradient: 'from-green-600/80 to-green-500/70',
  },
  {
    name: 'Коваленко Марія Ігорівна',
    role: 'Заступник директора з ВР',
    phone: '+380 (44) 123-45-69',
    email: 'vr@school.ua',
    initials: 'КМ',
    gradient: 'from-secondary to-secondary/70',
  },
  {
    name: 'Шевченко Тарас Олексійович',
    role: 'Керівник початкової школи',
    phone: '+380 (44) 123-45-70',
    email: 'primary@school.ua',
    initials: 'ШТ',
    gradient: 'from-red-600/80 to-red-500/70',
  },
]

export const ContactsSection = () => {
  return (
    <section id="contacts" className="py-20 md:py-28 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent/40 via-background to-background" />
      <div className="absolute top-20 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -left-32 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black mb-4">
            Зв'яжіться <span className="text-gradient-primary">з нами</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Наша школа завжди на зв'язку та готова вам відповісти на всі ваші запитання
          </p>
        </motion.div>

        {/* Team cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {team.map((person, i) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-border bg-card overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 group"
            >
              {/* Gradient header strip */}
              <div className={`h-20 bg-gradient-to-r ${person.gradient} relative`}>
                <div className="absolute -bottom-7 left-1/2 -translate-x-1/2">
                  <Avatar className="w-14 h-14 border-4 border-card shadow-md">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-primary text-primary-foreground font-bold text-sm">
                      {person.initials}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </div>

              <div className="pt-10 pb-5 px-5 text-center">
                <h4 className="font-bold text-foreground text-sm leading-tight mb-0.5">{person.name}</h4>
                <p className="text-xs text-primary font-semibold mb-4">{person.role}</p>
                <div className="space-y-2">
                  <a
                    href={`tel:${person.phone.replace(/[^+\d]/g, '')}`}
                    className="flex items-center justify-center gap-2 text-muted-foreground hover:text-primary text-xs transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    {person.phone}
                  </a>
                  <a
                    href={`mailto:${person.email}`}
                    className="flex items-center justify-center gap-2 text-muted-foreground hover:text-primary text-xs transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    {person.email}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Address + Map row */}
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Address info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-card flex flex-col justify-center"
          >
            <h3 className="font-heading font-bold text-xl text-foreground mb-6">Наша адреса</h3>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">Адреса закладу</p>
                  <p className="text-muted-foreground text-sm mt-0.5">м. Київ, вул. Хрещатик, 1, 01001</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">Графік роботи</p>
                  <p className="text-muted-foreground text-sm mt-0.5">Пн–Пт: 08:00–18:00</p>
                  <p className="text-muted-foreground text-sm">Сб: 09:00–14:00</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">Приймальня</p>
                  <p className="text-muted-foreground text-sm mt-0.5">+380 (44) 123-45-00</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 rounded-2xl overflow-hidden border border-border shadow-card min-h-[350px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2540.6556858509774!2d30.52175631573394!3d50.44969797947429!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4ce56b2456d3b%3A0xd062ae171b57e947!2z0YPQuy4g0KXRgNC10YnQsNGC0LjQuiwg0JrQuNC10LIsIDAyMDAw!5e0!3m2!1suk!2sua!4v1710000000000!5m2!1suk!2sua"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 350 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Розташування школи на карті"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

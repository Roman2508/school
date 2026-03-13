import { Mail, Phone, MapPin } from "lucide-react";

export const SchoolFooter = () => {
  return (
    <footer className="bg-foreground py-16">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-black text-xl">S</span>
              </div>
              <span className="font-heading font-bold text-lg text-background">
                Сучасна Школа
              </span>
            </div>
            <p className="text-sm text-background/60 leading-relaxed">
              Ліцензована онлайн-школа дистанційного навчання для 1-11 класів.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="font-heading font-bold text-background mb-4">Навчання</h4>
            <ul className="space-y-2">
              {["1-4 класи", "5-11 класи", "За кордоном", "Позашкілля"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-background/60 hover:text-background transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-background mb-4">Про школу</h4>
            <ul className="space-y-2">
              {["Про нас", "Ліцензії", "Вартість", "Відгуки"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-background/60 hover:text-background transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="font-heading font-bold text-background mb-4">Контакти</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-background/60">
                <Phone className="w-4 h-4" />
                +380 (XX) XXX-XX-XX
              </li>
              <li className="flex items-center gap-2 text-sm text-background/60">
                <Mail className="w-4 h-4" />
                info@school.com.ua
              </li>
              <li className="flex items-center gap-2 text-sm text-background/60">
                <MapPin className="w-4 h-4" />
                Україна
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 text-center">
          <p className="text-sm text-background/40">
            © {new Date().getFullYear()} Сучасна Школа. Всі права захищені.
          </p>
        </div>
      </div>
    </footer>
  );
};

import { SchoolHeader } from "@/components/school/SchoolHeader";
import { SchoolFooter } from "@/components/school/SchoolFooter";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

// CMS content block types
interface HeroBlock {
  type: "hero";
  title: string;
  subtitle?: string;
  backgroundImage?: string;
}

interface TextBlock {
  type: "text";
  heading?: string;
  body: string;
}

interface ImageTextBlock {
  type: "image-text";
  heading?: string;
  body: string;
  image: string;
  imageAlt?: string;
  imagePosition?: "left" | "right";
}

interface GalleryBlock {
  type: "gallery";
  heading?: string;
  images: { src: string; alt?: string }[];
}

interface CTABlock {
  type: "cta";
  heading: string;
  body?: string;
  buttonText: string;
  buttonLink: string;
}

interface FAQBlock {
  type: "faq";
  heading?: string;
  items: { question: string; answer: string }[];
}

type ContentBlock = HeroBlock | TextBlock | ImageTextBlock | GalleryBlock | CTABlock | FAQBlock;

// Example CMS data – replace with real CMS fetch
const exampleBlocks: ContentBlock[] = [
  {
    type: "hero",
    title: "Про нашу школу",
    subtitle: "Дізнайтеся більше про нашу місію, цінності та підхід до навчання",
    backgroundImage: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1400&h=500&fit=crop",
  },
  {
    type: "text",
    heading: "Наша місія",
    body: "Ми створюємо освітній простір, де кожна дитина може розкрити свій потенціал. Наша місія — зробити якісну освіту доступною для кожного учня, незалежно від місця проживання. Ми поєднуємо кращі практики традиційної та онлайн-освіти, щоб забезпечити індивідуальний підхід до кожного.",
  },
  {
    type: "image-text",
    heading: "Сучасний підхід до навчання",
    body: "Наша навчальна платформа поєднує інтерактивні уроки, відеоматеріали, тести та практичні завдання. Кожен учень має персональний кабінет з відстеженням прогресу та рекомендаціями щодо покращення результатів.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=500&fit=crop",
    imageAlt: "Учні працюють за ноутбуками",
    imagePosition: "right",
  },
  {
    type: "gallery",
    heading: "Наше життя",
    images: [
      { src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=400&h=300&fit=crop", alt: "Урок" },
      { src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=400&h=300&fit=crop", alt: "Конференція" },
      { src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=300&fit=crop", alt: "Проєкт" },
      { src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=300&fit=crop", alt: "Лекція" },
    ],
  },
  {
    type: "faq",
    heading: "Часті запитання",
    items: [
      { question: "Як записатися до школи?", answer: "Заповніть форму на сайті або зателефонуйте нам. Ми зв'яжемося з вами протягом 24 годин для обговорення деталей." },
      { question: "Чи є пробний період?", answer: "Так, ви можете спробувати навчання протягом 7 днів безкоштовно, щоб зрозуміти, чи підходить наш формат вашій дитині." },
      { question: "Як відбувається навчання?", answer: "Учні навчаються онлайн через нашу платформу. Уроки можна переглядати в зручний час, а консультації з вчителями — за розкладом." },
    ],
  },
  {
    type: "cta",
    heading: "Готові почати?",
    body: "Приєднуйтесь до нашої школи та відкрийте нові можливості для вашої дитини",
    buttonText: "Записатися на консультацію",
    buttonLink: "#contact",
  },
];

// Block renderers
const HeroBlockRenderer = ({ block }: { block: HeroBlock }) => (
  <section className="relative py-24 md:py-36 overflow-hidden">
    {block.backgroundImage && (
      <div className="absolute inset-0">
        <img src={block.backgroundImage} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/60" />
      </div>
    )}
    <div className="container relative z-10 text-center">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-primary-foreground mb-4"
      >
        {block.title}
      </motion.h1>
      {block.subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto"
        >
          {block.subtitle}
        </motion.p>
      )}
    </div>
  </section>
);

const TextBlockRenderer = ({ block }: { block: TextBlock }) => (
  <section className="py-16 md:py-20">
    <div className="container max-w-3xl">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        {block.heading && (
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-black mb-6">
            {block.heading}
          </h2>
        )}
        <div className="text-muted-foreground leading-relaxed text-base md:text-lg whitespace-pre-line">
          {block.body}
        </div>
      </motion.div>
    </div>
  </section>
);

const ImageTextBlockRenderer = ({ block }: { block: ImageTextBlock }) => {
  const isRight = block.imagePosition !== "left";
  return (
    <section className="py-16 md:py-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`flex flex-col ${isRight ? "lg:flex-row" : "lg:flex-row-reverse"} gap-10 lg:gap-16 items-center`}
        >
          <div className="flex-1 min-w-0">
            {block.heading && (
              <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-black mb-5">
                {block.heading}
              </h2>
            )}
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
              {block.body}
            </p>
          </div>
          <div className="flex-1 min-w-0">
            <img
              src={block.image}
              alt={block.imageAlt || ""}
              className="rounded-2xl shadow-hero w-full object-cover"
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const GalleryBlockRenderer = ({ block }: { block: GalleryBlock }) => (
  <section className="py-16 md:py-20 bg-accent/30">
    <div className="container">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        {block.heading && (
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-black mb-10 text-center">
            {block.heading}
          </h2>
        )}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {block.images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-xl overflow-hidden aspect-[4/3] group"
            >
              <img
                src={img.src}
                alt={img.alt || ""}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

const CTABlockRenderer = ({ block }: { block: CTABlock }) => (
  <section className="py-16 md:py-20">
    <div className="container max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-stats-gradient rounded-3xl p-10 md:p-14 text-center text-primary-foreground"
      >
        <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-black mb-4">
          {block.heading}
        </h2>
        {block.body && <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">{block.body}</p>}
        <a
          href={block.buttonLink}
          className="inline-flex items-center justify-center rounded-full bg-primary-foreground text-primary px-8 py-3.5 font-bold text-base shadow-hero hover:shadow-card-hover hover:scale-105 transition-all duration-300"
        >
          {block.buttonText}
        </a>
      </motion.div>
    </div>
  </section>
);

const FAQBlockRenderer = ({ block }: { block: FAQBlock }) => {
  return (
    <section className="py-16 md:py-20">
      <div className="container max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          {block.heading && (
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-black mb-10 text-center">
              {block.heading}
            </h2>
          )}
          <div className="space-y-4">
            {block.items.map((item, i) => (
              <details
                key={i}
                className="bg-card rounded-2xl border border-border p-5 shadow-card group open:shadow-card-hover transition-shadow"
              >
                <summary className="font-heading font-bold text-base cursor-pointer list-none flex items-center justify-between gap-4">
                  {item.question}
                  <span className="text-primary text-xl leading-none group-open:rotate-45 transition-transform duration-200">+</span>
                </summary>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const blockRenderers: Record<ContentBlock["type"], React.FC<{ block: any }>> = {
  hero: ({ block }) => <HeroBlockRenderer block={block} />,
  text: ({ block }) => <TextBlockRenderer block={block} />,
  "image-text": ({ block }) => <ImageTextBlockRenderer block={block} />,
  gallery: ({ block }) => <GalleryBlockRenderer block={block} />,
  cta: ({ block }) => <CTABlockRenderer block={block} />,
  faq: ({ block }) => <FAQBlockRenderer block={block} />,
};

// Main page component
interface DefaultPageProps {
  blocks?: ContentBlock[];
}

const DefaultPage = ({ blocks = exampleBlocks }: DefaultPageProps) => {
  return (
    <div className="min-h-screen bg-background">
      <SchoolHeader />
      <main>
        {blocks.map((block, i) => {
          const Renderer = blockRenderers[block.type];
          return Renderer ? <Renderer key={i} block={block} /> : null;
        })}
      </main>
      <SchoolFooter />
    </div>
  );
};

export default DefaultPage;

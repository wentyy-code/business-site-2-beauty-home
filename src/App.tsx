import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowRight, ChevronUp, Clock3, Instagram, MapPin, Menu, Phone, Sparkles, X } from 'lucide-react'
import { gallery, reasons, services } from './data'

const PHONE = '+7 900 211-41-15'
const PHONE_HREF = 'tel:+79002114115'
const WHATSAPP = 'https://wa.me/79002114115'
const VK = 'https://vk.ru/beauty_home109'
const MAP = 'https://yandex.ru/maps/org/beauty_home/34510991439/'

function Fade({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref} className={`soft-rise ${shown ? 'shown' : ''} ${className}`}>{children}</div>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    ['О салоне', '#about'],
    ['Услуги', '#services'],
    ['Галерея', '#gallery'],
    ['Контакты', '#contacts'],
  ]

  return (
    <div className="overflow-hidden bg-cream text-cocoa">
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? 'bg-cream/95 shadow-[0_1px_0_rgba(51,39,34,.08)] backdrop-blur' : ''}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <a href="#top" className="flex items-baseline gap-2" aria-label="Beauty Home — наверх">
            <span className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">Beauty</span>
            <span className="font-serif text-2xl italic text-clay sm:text-3xl">Home</span>
          </a>
          <nav className="hidden items-center gap-9 md:flex">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="text-[13px] font-medium tracking-wide text-taupe transition-colors hover:text-clay">{label}</a>
            ))}
          </nav>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full border border-cocoa/25 px-5 py-2.5 text-[13px] font-medium transition-all hover:border-clay hover:bg-clay hover:text-white md:inline-flex">
            Записаться <ArrowRight size={15} />
          </a>
          <button type="button" aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-full border border-cocoa/20 md:hidden">
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-cocoa/10 bg-cream px-5 pb-6 pt-2 md:hidden">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="block border-b border-cocoa/10 py-3 text-sm text-taupe">{label}</a>
            ))}
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="mt-5 flex items-center justify-center gap-2 rounded-full bg-cocoa px-5 py-3 text-sm text-cream">Записаться <ArrowRight size={16} /></a>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="relative pt-28 sm:pt-36">
          <div className="absolute -left-40 top-32 h-[28rem] w-[28rem] rounded-full bg-rose/50 blur-3xl" aria-hidden="true" />
          <div className="absolute right-0 top-0 h-[30rem] w-[30rem] rounded-full bg-[#EFE3DA]/70 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 sm:px-8 lg:grid-cols-[1fr_0.95fr] lg:pb-24">
            <Fade>
              <div className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-clay">
                <span className="h-px w-10 bg-clay" /> Салон красоты · Екатеринбург
              </div>
              <h1 className="font-serif text-[clamp(3.2rem,8vw,6.5rem)] font-medium leading-[0.95] tracking-tight">
                Красота,<br /><span className="italic text-clay">которая</span><br />выглядит вашей
              </h1>
              <p className="mt-7 max-w-lg text-base font-light leading-relaxed text-taupe sm:text-lg">
                Beauty Home — уютный салон на улице Победы, где маникюр, уход за лицом и работа с ресницами собраны в одном месте. Запись удобно согласовать в мессенджере.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="group inline-flex items-center justify-center gap-3 rounded-full bg-cocoa px-7 py-4 text-sm font-medium text-cream transition-all hover:bg-clay">
                  Записаться в салон <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                </a>
                <a href={PHONE_HREF} className="inline-flex items-center justify-center gap-2 rounded-full border border-cocoa/20 px-7 py-4 text-sm transition-colors hover:border-clay">
                  <Phone size={15} /> {PHONE}
                </a>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-2 text-xs tracking-wide text-taupe">
                <span className="inline-flex items-center gap-2"><MapPin size={14} className="text-clay" /> м. Уралмаш, ул. Победы, 11</span>
                <span className="inline-flex items-center gap-2"><Sparkles size={14} className="text-clay" /> 4,6 в 2ГИС · 61 отзыв</span>
              </div>
            </Fade>
            <Fade className="relative">
              <div className="relative mx-auto max-w-md">
                <div className="aspect-[4/5] overflow-hidden rounded-[2rem_2rem_2rem_6rem] shadow-[0_30px_80px_-40px_rgba(51,39,34,.5)]">
                  <img src="./images/photo-1.jpg" alt="Интерьер салона красоты Beauty Home" className="h-full w-full object-cover" />
                </div>
                <div className="absolute -bottom-6 -left-6 w-40 overflow-hidden rounded-2xl border-4 border-cream shadow-xl sm:w-52">
                  <img src="./images/photo-4.jpg" alt="Атмосфера салона" className="h-36 w-full object-cover" />
                </div>
                <div className="absolute -right-3 top-10 rounded-2xl bg-cream/95 px-4 py-3 shadow-xl backdrop-blur sm:-right-8">
                  <div className="font-serif text-3xl leading-none text-clay">4,6</div>
                  <div className="mt-1 text-[10px] uppercase tracking-widest text-taupe">оценка в 2ГИС</div>
                </div>
              </div>
            </Fade>
          </div>
          <div className="border-y border-cocoa/10 bg-white/40">
            <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-8 gap-y-2 px-5 py-4 font-serif text-lg italic text-taupe sm:justify-between sm:px-8">
              <span>маникюр</span><span className="text-clay">·</span><span>педикюр</span><span className="text-clay">·</span><span>ресницы</span><span className="text-clay">·</span><span>уход за лицом</span><span className="text-clay">·</span><span>шугаринг</span>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <Fade>
              <div className="text-[11px] uppercase tracking-[0.3em] text-clay">01 / О салоне</div>
              <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">Место, куда хочется вернуться</h2>
            </Fade>
            <Fade>
              <p className="font-serif text-2xl leading-relaxed sm:text-3xl">
                В карточке салона посетители отмечают внимательных мастеров, аккуратную работу и то, что за один визит можно решить несколько задач.
              </p>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-taupe">
                Здесь нет задачи убедить вас в лишнем: мастер объясняет процедуру и предлагает то, что действительно подходит. Рядом — метро и парковка, поэтому визит легко вписать в день.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-px bg-cocoa/10">
                {[['61', 'отзыв в 2ГИС'], ['42', 'фото в карточке'], ['1', 'адрес на Победы']].map(([value, label]) => (
                  <div key={label} className="bg-cream px-4 py-5">
                    <div className="font-serif text-3xl text-clay">{value}</div>
                    <div className="mt-1 text-[11px] leading-snug text-taupe">{label}</div>
                  </div>
                ))}
              </div>
            </Fade>
          </div>
        </section>

        <section id="services" className="bg-white/60 py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Fade>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.3em] text-clay">02 / Услуги</div>
                  <h2 className="mt-4 font-serif text-4xl sm:text-5xl">Выберите свою процедуру</h2>
                </div>
                <p className="max-w-sm text-xs leading-relaxed text-taupe">
                  Цены приведены по данным карточек 2ГИС, Яндекс Карт и Zoon. Уточняйте стоимость при записи.
                </p>
              </div>
            </Fade>
            <div className="mt-12 grid gap-x-12 md:grid-cols-2">
              {services.map((service, i) => (
                <Fade key={service.name}>
                  <div className="group flex items-start justify-between gap-6 border-b border-cocoa/10 py-6 transition-colors hover:border-clay">
                    <div className="flex gap-5">
                      <span className="font-serif text-sm text-clay">0{i + 1}</span>
                      <div>
                        <h3 className="font-serif text-2xl">{service.name}</h3>
                        <p className="mt-1 max-w-xs text-xs leading-relaxed text-taupe">{service.detail}</p>
                      </div>
                    </div>
                    <span className="shrink-0 font-serif text-xl text-clay">{service.price}</span>
                  </div>
                </Fade>
              ))}
            </div>
            <Fade>
              <div className="mt-10 text-center">
                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border-b border-clay pb-1 font-serif text-xl italic text-clay hover:text-cocoa">
                  Уточнить стоимость и записаться <ArrowRight size={18} />
                </a>
              </div>
            </Fade>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <Fade>
            <div className="text-[11px] uppercase tracking-[0.3em] text-clay">03 / Почему выбирают</div>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl sm:text-5xl">Маленькие детали, из которых складывается визит</h2>
          </Fade>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {reasons.map((reason, i) => (
              <Fade key={reason.title}>
                <article className="h-full rounded-3xl border border-cocoa/10 bg-cream p-7 transition-transform duration-500 hover:-translate-y-1">
                  <div className="mb-6 grid h-11 w-11 place-items-center rounded-full bg-rose font-serif text-xl text-clay">0{i + 1}</div>
                  <h3 className="font-serif text-2xl">{reason.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-taupe">{reason.text}</p>
                </article>
              </Fade>
            ))}
          </div>
        </section>

        <section id="gallery" className="bg-[#F2E9E3] py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Fade>
              <div className="mb-10 flex items-end justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.3em] text-clay">04 / Атмосфера</div>
                  <h2 className="mt-4 font-serif text-4xl sm:text-5xl">Внутри салона</h2>
                </div>
                <span className="hidden text-[11px] uppercase tracking-widest text-taupe sm:block">Тематические фото · заменить на фото салона</span>
              </div>
            </Fade>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {gallery.map((item, i) => (
                <Fade key={item.src} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
                  <figure className="group relative h-full min-h-40 overflow-hidden rounded-2xl">
                    <img src={item.src} alt={item.alt} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-cocoa/70 to-transparent px-4 py-6 font-serif text-lg text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      {item.caption}
                    </figcaption>
                  </figure>
                </Fade>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <Fade>
            <blockquote className="relative mx-auto max-w-3xl text-center">
              <span className="font-serif text-6xl leading-none text-rose">“</span>
              <p className="font-serif text-2xl italic leading-relaxed sm:text-3xl">
                «Очень понравилось, Светлана внимательная, аккуратная, всё подробно рассказывает и отвечает на все вопросы. Ничего не навязывает».
              </p>
              <footer className="mt-6 text-[11px] uppercase tracking-[0.25em] text-taupe">Отзыв на Яндекс Картах</footer>
            </blockquote>
          </Fade>
        </section>

        <section className="bg-cocoa text-cream">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-16 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
            <Fade>
              <div className="text-[11px] uppercase tracking-[0.3em] text-rose">05 / Запись</div>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Оставьте время для себя</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/70">Напишите, какая процедура вас интересует, и удобное время — так запись займёт меньше минуты.</p>
            </Fade>
            <Fade>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-7 py-4 text-sm font-medium text-cocoa transition-colors hover:bg-rose">Написать в WhatsApp <ArrowRight size={16} /></a>
                <a href={VK} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 px-7 py-4 text-sm transition-colors hover:bg-white/10">ВКонтакте</a>
              </div>
            </Fade>
          </div>
        </section>

        <section id="contacts" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <div className="grid gap-10 md:grid-cols-2">
            <Fade>
              <div className="text-[11px] uppercase tracking-[0.3em] text-clay">06 / Контакты</div>
              <h2 className="mt-4 font-serif text-4xl sm:text-5xl">Найти нас просто</h2>
              <div className="mt-8 space-y-6">
                <div className="flex gap-4"><MapPin className="mt-1 shrink-0 text-clay" size={20} /><div><div className="text-xs uppercase tracking-widest text-taupe">Адрес</div><p className="mt-1 text-lg">Екатеринбург, ул. Победы, 11, 1 этаж</p><p className="text-sm text-taupe">Метро «Уралмаш»</p></div></div>
                <div className="flex gap-4"><Phone className="mt-1 shrink-0 text-clay" size={20} /><div><div className="text-xs uppercase tracking-widest text-taupe">Телефон</div><a href={PHONE_HREF} className="mt-1 block text-lg hover:text-clay">{PHONE}</a></div></div>
                <div className="flex gap-4"><Clock3 className="mt-1 shrink-0 text-clay" size={20} /><div><div className="text-xs uppercase tracking-widest text-taupe">Режим работы</div><p className="mt-1 text-lg">Открыто до 21:00</p><p className="text-sm text-taupe">Уточняйте график при записи</p></div></div>
              </div>
              <a href={MAP} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 border-b border-clay pb-1 font-serif text-lg italic text-clay">Карточка на Яндекс Картах <ArrowRight size={16} /></a>
            </Fade>
            <Fade>
              <div className="relative h-full min-h-[320px] overflow-hidden rounded-[2rem_2rem_2rem_6rem]">
                <img src="./images/photo-6.jpg" alt="Интерьер салона красоты" className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-cream/90 p-5 backdrop-blur">
                  <div className="flex items-center gap-3"><Instagram size={18} className="text-clay" /><span className="text-sm">Beauty Home · Екатеринбург</span></div>
                  <p className="mt-2 text-xs text-taupe">Фотографии и отзывы доступны в карточках 2ГИС и Яндекс Карт.</p>
                </div>
              </div>
            </Fade>
          </div>
        </section>
      </main>

      <footer className="border-t border-cocoa/10 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="font-serif text-2xl">Beauty <span className="italic text-clay">Home</span></div>
          <p className="max-w-xl text-[11px] leading-relaxed text-taupe">Демонстрационный макет. Данные о услугах, ценах и отзывах взяты из открытых карточек и требуют подтверждения владельцем салона. Изображения тематические, не являются фотографиями салона.</p>
          <a href="#top" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-taupe hover:text-clay"><ChevronUp size={14} /> Наверх</a>
        </div>
      </footer>
    </div>
  )
}

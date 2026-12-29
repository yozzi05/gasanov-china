import Link from "next/link";
import { site, whatsappLink } from "@/content/site";
import { caseAnchor, cases } from "@/content/cases";
import manifest from "@/content/images.json";
import { Hanzi, HanziWord } from "./Hanzi";
import { HanziTitle } from "./HanziTitle";
import { InkEdge } from "./InkEdge";
import { InkButton } from "./InkButton";
import { Flap } from "./Flap";
import { Pic } from "./Pic";
import { Seal } from "./Seal";
import { Calculator } from "./Calculator";
import { RateValue } from "./Rate";
import { ReviewsNav } from "./ReviewsNav";
import { CopyAddress } from "./CopyAddress";
import { TelegramIcon, WhatsAppIcon } from "./icons";

type ImageName = keyof typeof manifest;
const INK = "#111010";
const PAPER = "#F4EFE6";
const RED = "#C8102E";
const d = (i: number) => ({ "--d": i }) as React.CSSProperties;
const pad = (n: number) => String(n).padStart(2, "0");

// ── 3. Цифры ────────────────────────────────────────────────────────────────
export function Stats() {
  return (
    <section className="stats grain" aria-label="Цифры">
      <InkEdge color={INK} />
      <ul className="stats__grid">
        {site.stats.map((s, i) => (
          <li key={i} className="stat" data-reveal style={d(i)}>
            <p className="stat__value">
              <span className="sr-only">
                {s.value} {s.label}
              </span>
              <Flap value={s.value} />
            </p>
            <p className="stat__label" aria-hidden>
              {s.label}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ── 4. Услуги ───────────────────────────────────────────────────────────────
export function Services() {
  const { services } = site;
  return (
    <section id="services" className="services grain" aria-label="Услуги">
      <InkEdge color={PAPER} variant={1} />
      <div className="wrap">
        <HanziTitle word={services.hanzi} lines={services.title} />
        <ul className="services__grid">
          {services.items.map((s, i) => (
            <li key={i} className="service" data-reveal style={d(i % 3)}>
              <div className="service__head">
                <span className="service__num">{pad(i + 1)}</span>
                <HanziWord word={s.hanzi} className="service__hanzi" charClassName="service__char" />
              </div>
              <h3 className="service__title">{s.title}</h3>
              <p className="service__text">{s.text}</p>
            </li>
          ))}
          <li className="service service--cta" data-reveal style={d(2)}>
            <p className="service__title">Не знаете, с чего начать?</p>
            <p className="service__text">Напишите, что хотите привезти, - подскажем, как лучше.</p>
            <InkButton href={whatsappLink()} variant="paper" external>
              <WhatsAppIcon className="h-5 w-5" />
              Написать нам
            </InkButton>
          </li>
        </ul>
      </div>
    </section>
  );
}

// ── 6. Почему мы ────────────────────────────────────────────────────────────
export function Why() {
  const { why } = site;
  return (
    <section className="why grain" aria-label="Почему нам доверяют">
      <InkEdge color={RED} />
      <div className="why__mark" aria-hidden>
        <Hanzi char={why.hanzi[0]} className="w-full" />
      </div>
      <div className="wrap">
        <HanziTitle word={why.hanzi} lines={why.title} strokeColor={PAPER} />
        <ol className="why__grid">
          {why.items.map((w, i) => (
            <li key={i} className="why__item" data-reveal style={d(i % 3)}>
              <span className="why__num">{pad(i + 1)}</span>
              <h3 className="why__title">{w.title}</h3>
              <p className="why__text">{w.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ── Акция: каждая пятая отгрузка - упаковка бесплатно ───────────────────────
// Собрана из существующих элементов: красная секция с кляксой-переходом, заголовок
// раздела, кнопка InkButton. Справа - пять «отметок» отгрузок, пятая выделена.
export function Promo() {
  const { promo, messages } = site;
  const steps = Array.from({ length: promo.steps }, (_, i) => i + 1);
  return (
    <section id="promo" className="promo grain" aria-label={promo.label}>
      <InkEdge color={RED} />
      <div className="wrap promo__grid">
        <div>
          <p className="promo__kicker" data-reveal>
            {promo.kicker}
          </p>
          <h2 className="htitle__text promo__title" data-reveal>
            {promo.title.map((l, i) => (
              <span key={i} className="block">
                {l}{" "}
              </span>
            ))}
          </h2>
          <p className="promo__text" data-reveal style={d(1)}>
            {promo.text}
          </p>
          <div className="promo__cta" data-reveal style={d(2)}>
            <InkButton href={whatsappLink(messages.promo)} variant="paper" external>
              <WhatsAppIcon className="h-5 w-5" />
              {promo.cta}
            </InkButton>
          </div>
          <p className="promo__note" data-reveal style={d(3)}>
            {promo.note}
          </p>
        </div>
        <ol className="promo__steps" aria-label={`${promo.steps} отгрузок: на пятой упаковка бесплатно`}>
          {steps.map((n) => {
            const free = n === promo.steps;
            return (
              <li key={n} className="promo__step" data-free={free} data-reveal style={d(n - 1)}>
                <span aria-hidden>{n}</span>
                <span className="sr-only">{free ? `${n}-я отгрузка - упаковка бесплатно` : `${n}-я отгрузка`}</span>
                {free && (
                  <span className="promo__badge" aria-hidden>
                    {promo.badge}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

// ── 8. Калькулятор ──────────────────────────────────────────────────────────
export function CalcSection() {
  const { tariffs, calc } = site;
  const price = (p: readonly [number, number] | readonly number[]) =>
    p[0] === p[1] ? `${String(p[0]).replace(".", ",")} $/кг` : `${String(p[0]).replace(".", ",")}-${String(p[1]).replace(".", ",")} $/кг`;
  return (
    <section id="calc" className="calc-section grain" aria-label="Калькулятор доставки">
      <InkEdge color={PAPER} />
      <div className="wrap calc-section__grid">
        <div>
          <HanziTitle word={calc.hanzi} lines={calc.title} />
          <p className="calc-section__note" data-reveal>
            {tariffs.note}
          </p>
          <ul className="tariffs" data-reveal>
            {tariffs.plans.map((p) => (
              <li key={p.id}>
                <span className="tariffs__name">{p.label}</span>
                <span className="tariffs__days">
                  {p.days[0]}-{p.days[1]} дней
                  {"minKgLabel" in p && ` · ${p.minKgLabel}`}
                </span>
                <span className="tariffs__price">{price(p.pricePerKg)}</span>
              </li>
            ))}
            <li>
              <span className="tariffs__name">От {tariffs.individualFromKg} кг</span>
              <span className="tariffs__days">любая категория</span>
              <span className="tariffs__price">индивидуально</span>
            </li>
          </ul>
        </div>
        <div data-reveal style={d(1)}>
          <Calculator />
        </div>
      </div>
    </section>
  );
}

// ── 9. Курс юаня ────────────────────────────────────────────────────────────
export function RateSection() {
  const { rate, messages } = site;
  return (
    <section className="rate grain" aria-label="Курс юаня">
      <InkEdge color={RED} variant={1} />
      <div className="wrap rate__grid">
        <div>
          <HanziTitle word={rate.hanzi} lines={rate.title} strokeColor={PAPER} />
          <p className="rate__text" data-reveal>
            {rate.text}
          </p>
        </div>
        <div className="rate__side">
          <RateValue />
          <div className="rate__links" data-reveal style={d(1)}>
            <InkButton
              href={`${rate.whatsapp}?text=${encodeURIComponent(messages.rate)}`}
              variant="paper"
              external
            >
              <WhatsAppIcon className="h-5 w-5" />
              {rate.cta}
            </InkButton>
            <InkButton
              href={`${rate.telegram}?text=${encodeURIComponent(messages.rate)}`}
              variant="outline"
              external
            >
              <TelegramIcon className="h-5 w-5" />
              {rate.telegramLabel}
            </InkButton>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 10. О Зауре ─────────────────────────────────────────────────────────────
export function About() {
  const { about, contacts } = site;
  return (
    <section id="about" className="about grain" aria-label="О Зауре">
      <InkEdge color={PAPER} />
      <div className="wrap about__grid">
        <div className="about__photo" data-reveal>
          <Pic name="zaur-about" alt="Заур Гасанов" sizes="(max-width: 1023px) 100vw, 40vw" />
          <Seal className="about__seal" />
        </div>
        <div>
          <h2 className="htitle__text" data-reveal>
            {about.title.join(" ")}
          </h2>
          <div className="about__text" data-reveal style={d(1)}>
            {about.text.map((t, i) => (
              <p key={i}>{t}</p>
            ))}
          </div>
          <ul className="about__facts" data-reveal style={d(2)}>
            {about.facts.map((f) => (
              <li key={f.label}>
                <b>{f.value}</b>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
          <div className="about__links" data-reveal style={d(3)}>
            <InkButton href={contacts.telegramChannel} variant="ink" external>
              <TelegramIcon className="h-5 w-5" />
              Telegram-канал
            </InkButton>
            <InkButton href={contacts.instagram} variant="ink-outline" external>
              Instagram
            </InkButton>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 11. Отзывы ──────────────────────────────────────────────────────────────
export function Reviews() {
  const { reviews } = site;
  return (
    <section className="reviews grain" aria-label="Отзывы">
      <InkEdge color={INK} variant={1} />
      <div className="wrap reviews__head">
        <h2 className="htitle__text" data-reveal>
          {reviews.title.map((l, i) => (
            <span key={i} className="block">
              {l}
            </span>
          ))}
        </h2>
        <ReviewsNav target="[data-reviews-track]" />
      </div>
      <ul className="reviews__track" tabIndex={0} aria-label="Лента отзывов" data-reviews-track>
        {/* Отзывы из кейсов: цитата или скриншот переписки, открывают окно кейса */}
        {cases
          .flatMap((c) => c.reviews.map((r) => ({ c, r })))
          .map(({ c, r }, i) => {
            const anchor = caseAnchor(c.id);
            const label = `Кейс ${c.id} · ${c.title}`;
            return r.type === "quote" ? (
              <li key={`${c.id}-${i}`} className="review review--quote" data-reveal style={d(i % 3)}>
                <blockquote className="review__quote">
                  <p>«{r.text}»</p>
                </blockquote>
                <p className="review__case">{label}</p>
                <InkButton
                  href={`#${anchor}`}
                  variant="outline"
                  className="review__btn"
                  data-case-open={anchor}
                  aria-haspopup="dialog"
                  aria-label={`${reviews.caseLabel} ${c.id}: ${c.title}`}
                >
                  {reviews.caseLabel}
                </InkButton>
              </li>
            ) : (
              <li key={`${c.id}-${i}`} className="review review--shot" data-reveal style={d(i % 3)}>
                <a
                  href={`#${anchor}`}
                  data-case-open={anchor}
                  aria-haspopup="dialog"
                  aria-label={`${reviews.caseLabel} ${c.id}: ${c.title}`}
                >
                  <Pic name={r.src as ImageName} alt={r.alt} sizes="(max-width: 767px) 78vw, 340px" />
                  <span className="review__case review__case--shot">
                    {label} <span aria-hidden>→</span>
                  </span>
                </a>
              </li>
            );
          })}
        {reviews.items.map((r, i) => (
          <li key={r.image} className="review" data-reveal style={d(i % 3)}>
            <Pic name={r.image as ImageName} alt={r.alt} sizes="(max-width: 767px) 78vw, 340px" />
          </li>
        ))}
        <li className="review review--more" data-reveal style={d(3)}>
          <p>Больше отзывов и свежих отправок - в Telegram-канале</p>
          <InkButton href={site.contacts.telegramChannel} variant="paper" external>
            <TelegramIcon className="h-5 w-5" />
            Открыть канал
          </InkButton>
        </li>
      </ul>
    </section>
  );
}

// ── 12. Финальный блок ──────────────────────────────────────────────────────
export function Final() {
  const { final, contacts } = site;
  return (
    <section className="final grain" aria-label="Связаться">
      <InkEdge color={RED} />
      <div className="wrap">
        <h2 className="final__title" data-reveal>
          {final.title.map((l, i) => (
            <span key={i} className="block">
              {l}
            </span>
          ))}
        </h2>
        <p className="final__text" data-reveal style={d(1)}>
          {final.text}
        </p>
        <div className="final__cta" data-reveal style={d(2)}>
          <InkButton href={whatsappLink()} variant="paper" external className="final__btn">
            <WhatsAppIcon className="h-7 w-7" />
            WhatsApp
          </InkButton>
          <InkButton href={contacts.telegram} variant="outline" external className="final__btn">
            <TelegramIcon className="h-7 w-7" />
            Telegram
          </InkButton>
        </div>
      </div>
    </section>
  );
}

// ── 13. Подвал ──────────────────────────────────────────────────────────────
export function Footer() {
  const { contacts, footer } = site;
  return (
    <footer className="footer grain">
      <InkEdge color={INK} variant={1} />
      <div className="wrap">
        <div className="footer__top">
          <a href="#top" className="flex items-center gap-3" aria-label={`${site.name} - наверх`}>
            <Seal className="h-12 w-12" />
            <span className="font-display text-4xl leading-none font-black tracking-[0.04em]">{site.name}</span>
          </a>
          <HanziWord word="货运" className="footer__hanzi" charClassName="h-8 w-8" />
        </div>
        <div className="footer__grid">
          <div>
            <h3>Связаться</h3>
            <p>
              <a href={contacts.phoneHref}>{contacts.phone}</a>
            </p>
            <p>
              <a href={contacts.telegram} target="_blank" rel="noopener noreferrer">
                Telegram {contacts.telegramHandle}
              </a>
            </p>
            <p>
              <a href={`mailto:${contacts.email}`}>{contacts.email}</a>
            </p>
          </div>
          <div className="footer__places">
            <div>
              <h3>{contacts.warehouse.label}</h3>
              <p>{contacts.warehouse.addressRu}</p>
              <p id="warehouse-zh" className="footer__zh" lang="zh-CN">
                {contacts.warehouse.addressZh}
              </p>
              <CopyAddress text={contacts.warehouse.addressZh} targetId="warehouse-zh" />
            </div>
            <div>
              <h3>{contacts.office.label}</h3>
              <p>
                <a href={contacts.office.map} target="_blank" rel="noopener noreferrer">
                  {contacts.office.address}
                </a>
              </p>
            </div>
          </div>
          <nav aria-label="Разделы сайта">
            <h3>Разделы</h3>
            {site.nav.map((n) => (
              <p key={n.href}>
                <a href={n.href}>{n.label}</a>
              </p>
            ))}
          </nav>
        </div>
        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} {site.person} · {site.brand}
          </p>
          <p>
            <Link href={footer.policy.href}>{footer.policy.label}</Link>
          </p>
          <p>{footer.cookies}</p>
        </div>
        <p className="footer__dev">
          {footer.developer.label}:{" "}
          <a
            href={footer.developer.site.href}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__dev-site"
          >
            {/* логотип разработчика (kaspace) - его фирменные цвета, как на kaspace.pro */}
            <svg viewBox="0 0 64 64" width="20" height="20" aria-hidden="true" focusable="false">
              <rect width="64" height="64" rx="15" fill="#F0EEE8" />
              <g transform="translate(-13.4 -13.4) scale(0.0818)">
                <path fill="#0A1122" d="M304 330H403V615L549 436H654L549 558L663 739H551L486 630L393 739H304Z" />
                <rect fill="#1E86EA" x="699" y="393" width="108" height="383" />
              </g>
            </svg>
            {footer.developer.site.label}
          </a>{" "}
          ·{" "}
          <a href={footer.developer.telegram.href} target="_blank" rel="noopener noreferrer">
            {footer.developer.telegram.label}
          </a>
        </p>
      </div>
    </footer>
  );
}

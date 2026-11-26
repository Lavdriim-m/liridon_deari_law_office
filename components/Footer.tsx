import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n/routing";
import { LogoMark } from "./LogoMark";

export function Footer() {
  const tNav = useTranslations("nav");
  const tFooter = useTranslations("footer");
  const tContact = useTranslations("contact.card");

  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 border-t border-brass-300/30 bg-parchment-100 pb-10 pt-16 md:pt-20">
      <div className="mx-auto grid max-w-[1360px] gap-14 px-6 md:grid-cols-12 md:gap-10 md:px-10">
        <div className="md:col-span-5">
          <div className="flex items-start gap-5">
            <LogoMark size={64} />
            <div>
              <p className="caps-sm text-brass-300">
                {tFooter("officeLabel")}
              </p>
              <p className="mt-1 font-display text-[1.75rem] leading-[1.1] text-ink-900">
                {tFooter("name")}
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-[42ch] font-serif text-[0.98rem] leading-relaxed text-ink-900/80">
            {tFooter("addressLine")}
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="caps-sm mb-5 text-brass-300">
            {tFooter("sections.navigate")}
          </p>
          <ul className="space-y-3 font-serif text-[1rem]">
            {[
              { href: "/", label: tNav("home") },
              { href: "/services", label: tNav("services") },
              { href: "/about", label: tNav("about") },
              { href: "/biography", label: tNav("biography") },
              { href: "/contact", label: tNav("contact") },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="link-underline-draw text-ink-900 hover:text-ink-900"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="caps-sm mb-5 text-brass-300">
            {tFooter("sections.contact")}
          </p>
          <dl className="space-y-4 font-serif text-[1rem] text-ink-900">
            <div>
              <dt className="sr-only">{tContact("phoneLabel")}</dt>
              <dd>
                <a
                  href={`tel:${tContact("phone").replace(/\s/g, "")}`}
                  className="link-underline-draw"
                >
                  {tContact("phone")}
                </a>
              </dd>
            </div>
            <div>
              <dt className="sr-only">{tContact("emailLabel")}</dt>
              <dd>
                <a
                  href={`mailto:${tContact("email")}`}
                  className="link-underline-draw break-all"
                >
                  {tContact("email")}
                </a>
              </dd>
            </div>
            <div>
              <dt className="caps-sm mt-2 text-ink-900/60">
                {tContact("hoursLabel")}
              </dt>
              <dd className="mt-2 text-ink-900/80">
                <div>{tContact("hoursWeekdays")}</div>
                <div>{tContact("hoursSaturday")}</div>
                <div>{tContact("hoursSunday")}</div>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-[1360px] px-6 md:px-10">
        <div className="gold-rule-solid opacity-30" />
        <p className="caps-sm mt-6 text-ink-900/50">
          {tFooter("colophon", { year })}
        </p>
      </div>
    </footer>
  );
}

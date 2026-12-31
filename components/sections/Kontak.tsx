import { MailIcon, PhoneIcon, PinIcon, socialIcons } from "@/components/ui/Icons";
import { contact, socialLinks } from "@/data/portfolio";

export function Kontak() {
  const details = [
    { Icon: MailIcon, text: contact.email.text, href: contact.email.href },
    { Icon: PhoneIcon, text: contact.phone.text, href: contact.phone.href },
    { Icon: PinIcon, text: contact.location },
  ];

  return (
    <section id="kontak" className="relative isolate pb-20 lg:pb-[3.1rem]">
      {/* Gelombang di belakang card, naik ke kanan sampai sedikit di atas card */}
      <svg
        viewBox="0 0 1024 233"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-60 w-full lg:h-[calc(100%+1.75rem)]"
      >
        <defs>
          <linearGradient id="gelombang-bawah">
            <stop offset=".45" stopColor="var(--color-wave-deep)" />
            <stop offset="1" stopColor="var(--color-wave)" />
          </linearGradient>
        </defs>
        <path d="M840 60C890 14 950-2 1024 1v232H840z" className="fill-wave" />
        <path
          d="M458 233c58-24 92-32 128-50 80-40 180-60 280-60s120-10 158-20v130z"
          fill="url(#gelombang-bawah)"
        />
        <path d="M0 230c50-18 104-18 162 3H0z" className="fill-wave" />
        <path d="M925 233c30-8 66-10 99-5v5z" className="fill-footer" />
      </svg>

      <div className="mx-auto max-w-[64rem] px-3 sm:px-8">
        <div className="reveal grid gap-8 rounded-[1.65rem] bg-contact px-6 py-9 text-white sm:px-10 md:grid-cols-2 lg:h-[9.7rem] lg:grid-cols-[19.1rem_14.5rem_1fr] lg:gap-0 lg:px-0 lg:py-[1.35rem] lg:pl-[2.65rem]">
          <div>
            <h2 className="text-3xl leading-tight font-bold tracking-[-0.03em] text-white lg:text-[1.55rem]">
              {contact.title}
            </h2>
            <p className="mt-2 max-w-md text-white/95 lg:mt-1 lg:max-w-[17.5rem] lg:text-[0.78rem] lg:leading-[1.36]">
              {contact.description}
            </p>
            <ul className="mt-5 flex flex-wrap gap-3 lg:mt-3 lg:gap-[0.95rem]">
              {socialLinks.map(({ icon, label, href }) => {
                const Icon = socialIcons[icon];
                const external = href.startsWith("http");
                return (
                  <li key={icon}>
                    <a
                      href={href}
                      aria-label={external ? `${label} (buka tab baru)` : label}
                      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                      className="grid size-11 place-items-center rounded-full bg-white text-primary transition duration-200 hover:-translate-y-0.5 hover:bg-badge focus-visible:outline-white lg:size-[2.15rem]"
                    >
                      <Icon className="size-5 lg:size-[1.15rem]" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <address className="border-white/70 not-italic max-md:border-t max-md:pt-7 md:border-l md:pl-9 lg:my-0.5">
            <ul className="flex h-full flex-col justify-center gap-4 lg:gap-[1.05rem] lg:text-[0.95rem]">
              {details.map(({ Icon, text, href }) => (
                <li key={text} className="flex items-center gap-4">
                  <Icon className="size-6 shrink-0" />
                  {href ? (
                    <a
                      href={href}
                      className="rounded underline-offset-4 hover:underline focus-visible:outline-white"
                    >
                      {text}
                    </a>
                  ) : (
                    text
                  )}
                </li>
              ))}
            </ul>
          </address>

          <div className="relative flex justify-center pt-4 pb-2 md:col-span-2 lg:col-span-1 lg:block lg:p-0">
            <p className="relative -rotate-12 pb-5 font-hand text-[2.6rem] leading-none whitespace-nowrap lg:absolute lg:right-8 lg:bottom-5 lg:text-[2.6rem]">
              {contact.thanks}
              <svg
                viewBox="0 0 100 20"
                fill="none"
                aria-hidden="true"
                className="absolute right-0 bottom-0 w-[70%]"
              >
                <path
                  d="M2 16C30 6 64 3 98 6"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

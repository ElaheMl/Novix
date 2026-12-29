import { site } from "@/content/site";
import type { Dictionary } from "@/content/types";
import { withBasePath } from "@/lib/paths";
import { ContactForm } from "../ContactForm";
import { GoldAmbient } from "../GoldAmbient";
import { ArrowIcon, Icon } from "../Icon";
import { Section } from "../Section";

export function Contact({ dict }: { dict: Dictionary }) {
  const { contact, a11y } = dict;
  const channels = [
    { icon: "mail" as const, label: contact.channels.email, value: site.email, href: `mailto:${site.email}` },
    { icon: "phone" as const, label: contact.channels.phone, value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { icon: "whatsapp" as const, label: contact.channels.whatsapp, value: null, href: site.whatsapp, external: true },
    { icon: "telegram" as const, label: contact.channels.telegram, value: null, href: site.telegram, external: true },
  ];

  return (
    <Section id="contact" className="contact-section">
      <GoldAmbient variant="contact" particles={14} />
      <div className="container">
        <div className="contact-head reveal reveal-heading">
          <p className="section-label">
            <span className="section-rule" aria-hidden="true" />
            <span>{dict.sectionLabels.contact}</span>
            <span className="section-rule" aria-hidden="true" />
          </p>
          <h2 id="contact-title" className="contact-title">
            {contact.title} <span className="gold-text">{contact.titleAccent}</span>
          </h2>
          <p className="section-intro">{contact.text}</p>
        </div>

        <div className="contact-panel gold-border reveal reveal-card">
          <aside className="contact-info">
            <p className="availability">
              <span className="availability-dot" aria-hidden="true" />
              {contact.availability}
            </p>

            <div className="contact-response">
              <span>{contact.responseLabel}</span>
              <strong className="gold-text">{contact.responseValue}</strong>
            </div>

            <h3 className="contact-direct-title">{contact.directTitle}</h3>
            <ul className="contact-channels reveal reveal-group">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    className="contact-channel"
                    {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <span className="card-icon">
                      <Icon name={channel.icon} />
                    </span>
                    <span className="contact-channel-text">
                      <span className="contact-channel-label">{channel.label}</span>
                      {channel.value ? <bdi className="contact-channel-value">{channel.value}</bdi> : null}
                    </span>
                    <ArrowIcon className="contact-channel-arrow" />
                    {channel.external ? <span className="visually-hidden">{a11y.externalLink}</span> : null}
                  </a>
                </li>
              ))}
            </ul>

            <img
              className="contact-info-mark"
              src={withBasePath("/brand/novix-wordmark.png")}
              alt=""
              width={655}
              height={97}
              loading="lazy"
              decoding="async"
            />
          </aside>

          <div className="contact-form-pane">
            <h3 className="contact-form-title">{contact.formTitle}</h3>
            <ContactForm
              locale={dict.locale}
              form={contact.form}
              services={dict.services.items.map(({ id, title }) => ({ id, title }))}
              requiredLabel={a11y.required}
            />
          </div>
        </div>
      </div>
    </Section>
  );
}

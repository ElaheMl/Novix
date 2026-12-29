import { getDictionary, isLocale, otherLocale } from "@/content";
import { site } from "@/content/site";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { PageEnhancements } from "@/components/PageEnhancements";
import { PrivacyDialog } from "@/components/PrivacyDialog";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Expertise } from "@/components/sections/Expertise";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyNovix } from "@/components/sections/WhyNovix";
import { Works } from "@/components/sections/Works";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "NOVIX",
      alternateName: "نوویکس",
      description: dict.meta.description,
      url: `${site.url}/${locale}/`,
      logo: `${site.url}/brand/novix-og.png`,
      email: site.email,
      telephone: site.phone,
      inLanguage: locale,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: dict.services.title,
        itemListElement: dict.services.items.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service.title, description: service.description },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: dict.faq.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];

  return (
    <>
      <Header
        locale={locale}
        otherLocale={otherLocale(locale)}
        nav={dict.nav}
        a11y={dict.a11y}
        availability={dict.contact.availability}
      />
      <main id="main" tabIndex={-1}>
        <Hero dict={dict} />
        <About dict={dict} />
        <Services dict={dict} />
        <Expertise dict={dict} />
        <Works dict={dict} />
        <Process dict={dict} />
        <WhyNovix dict={dict} />
        <Testimonials dict={dict} />
        <Faq dict={dict} />
        <Contact dict={dict} />
      </main>
      <Footer dict={dict} />
      <PrivacyDialog dict={dict} />
      <PageEnhancements />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
    </>
  );
}

import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import headerImage from "@/assets/banners/contact-header.jpg";
import contactsIcon from "@/assets/contact/contacts.png";
import addressIcon from "@/assets/contact/address.png";
import hoursIcon from "@/assets/contact/hours.png";
import { PageHeader } from "@/components/page-header";
import { ContactForm } from "@/components/contact-form";
import { SocialLinksBanner } from "@/components/social-links";
import { Heading } from "@/components/heading";
import { email, address, openingHours, phone } from "@/data/contact";

export const metadata: Metadata = {
  title: "Contato",
  description: "Horários de atendimento, endereço, telefone e e-mail do Curso Alberto Santos Dumont.",
  alternates: { canonical: "/fale-conosco/" },
};

const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=m&z=15&output=embed&iwloc=near`;

function Card({ title, icon, children }: { title: string; icon: StaticImageData; children: ReactNode }) {
  return (
    <div className="border border-brand-gray px-6 py-10 text-center text-brand-gray">
      <Image src={icon} alt="" className="mx-auto h-28 w-auto" />
      <h2 className="mt-4 mb-6 text-2xl font-semibold">{title}</h2>
      {children}
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Fale conosco" breadcrumb="Contato" image={headerImage} />

      <div className="site-container grid gap-8 py-16 md:py-24 lg:grid-cols-3">
        <Card title="Horários" icon={hoursIcon}>
          <ul>
            {openingHours.map(({ day, hours }) => (
              <li key={day}>
                <strong>{day}:</strong> {hours}
              </li>
            ))}
          </ul>
        </Card>
        <Card title="Endereço" icon={addressIcon}>
          <address className="not-italic">{address}</address>
        </Card>
        <Card title="Contatos" icon={contactsIcon}>
          <p>
            <a href={phone.href} className="hover:text-brand-blue">
              {phone.text}
            </a>
          </p>
          <p>
            <a href={`mailto:${email}`} className="break-words hover:text-brand-blue">
              {email}
            </a>
          </p>
        </Card>
      </div>

      <div className="site-container">
        <iframe
          src={mapUrl}
          title={`Mapa: ${address}`}
          loading="lazy"
          className="h-96 w-full border-0 bg-neutral-100"
        />
      </div>

      <section className="site-container max-w-4xl py-16 md:py-24">
        <Heading className="mb-8 text-center">Formulário de contato</Heading>
        <ContactForm />
      </section>

      <SocialLinksBanner />
    </>
  );
}

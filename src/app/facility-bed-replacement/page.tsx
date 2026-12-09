import { Button } from '@/components/ui/button';
import { contact } from '@/data/contact';
import {
  generateBreadcrumbSchema,
  jsonLdScriptProps,
  siteConfig,
} from '@/lib/seo';
import { ArrowRight, Phone } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

const title = 'Hospital Bed Replacement for Senior Living & Care Facilities';
const description =
  'Bay Area facility hospital bed replacement with alternative-brand sourcing, coordinated delivery, assembly, setup, and haul-away. Plan individual or multi-bed replacements with Alliance Medical Supply.';
const pageUrl = `${siteConfig.url}/facility-bed-replacement`;
const imageBase = '/site-assets/facility-bed-replacement';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title,
    description,
    url: pageUrl,
    type: 'website',
    images: [
      {
        url: `${siteConfig.url}${imageBase}/facility-bed-assembly.webp`,
        width: 1672,
        height: 941,
        alt: 'Illustration of technicians assembling multiple full-electric hospital beds in a facility',
      },
    ],
  },
};

const services = [
  [
    'Alternative-brand sourcing',
    'Discuss replacement options suited to your facility’s requirements.',
  ],
  ['Delivery', 'Coordinate equipment arrival with your team.'],
  ['Assembly and setup', 'Have replacement beds assembled and set up on-site.'],
  [
    'Haul-away',
    'Arrange removal of existing equipment in accordance with applicable manufacturer and recall instructions.',
  ],
];

export default function FacilityBedReplacementPage() {
  return (
    <main className="min-h-screen bg-white pt-24 text-slate-900">
      <script
        {...jsonLdScriptProps([
          generateBreadcrumbSchema([
            { name: 'Home', url: '/' },
            {
              name: 'Facility Bed Replacement',
              url: '/facility-bed-replacement',
            },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: title,
            description,
            url: pageUrl,
            provider: { '@id': `${siteConfig.url}/#organization` },
            areaServed: 'San Francisco Bay Area',
            serviceType: 'Facility hospital bed replacement',
          },
        ])}
      />
      <section className="border-b border-orange-100 bg-orange-50/70">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-16 lg:px-8">
          <Link
            href="/"
            className="text-sm font-medium text-teal-800 underline underline-offset-4"
          >
            Home
          </Link>
          <div className="mt-7 grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-teal-800">
                Facility bed replacement · Bay Area
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
                Hospital Bed Replacement for Senior Living &amp; Care Facilities
              </h1>
              <p className="mt-5 text-xl font-medium leading-8 text-teal-900">
                Alternative brands. Coordinated delivery, setup, and haul-away.
              </p>
              <p className="mt-5 text-base leading-7 text-slate-700">
                Looking to transition from Medline beds to another manufacturer?
                Alliance Medical Supply helps Bay Area care organizations source
                replacement beds and coordinate the services needed to put them
                into use.
              </p>
              <Button
                asChild
                size="lg"
                className="mt-7 h-auto whitespace-normal bg-teal-800 py-3 text-white hover:bg-teal-900"
              >
                <a href="#replacement-plan">
                  Request a Facility Bed Replacement Plan{' '}
                  <ArrowRight
                    className="ml-2 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </Button>
            </div>
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-orange-100">
                <Image
                  src={`${imageBase}/facility-bed-assembly.webp`}
                  alt="Illustration of technicians assembling several full-electric hospital beds in a facility staging room"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs leading-5 text-slate-600">
                AI-generated illustration of a facility setup project. Not an
                actual customer site or a specific product model.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section
        className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16 lg:px-8"
        aria-labelledby="services-heading"
      >
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2
              id="services-heading"
              className="text-3xl font-bold tracking-tight"
            >
              One point of contact for your replacement project
            </h2>
            <p className="mt-5 leading-7 text-slate-700">
              Whether you are replacing individual beds or planning a larger
              facility project, contact our team to discuss your equipment
              needs, quantities, location, and timeline.
            </p>
            <p className="mt-4 leading-7 text-slate-700">
              We can coordinate multi-bed orders and phased replacements around
              your facility’s access, staging space, and scheduling needs.
            </p>
          </div>
          <dl className="grid gap-x-8 sm:grid-cols-2">
            {services.map(([name, detail], index) => (
              <div key={name} className="border-t border-slate-200 py-6">
                <p
                  className="text-sm font-semibold text-teal-700"
                  aria-hidden="true"
                >
                  0{index + 1}
                </p>
                <dt className="mt-2 text-xl font-semibold">{name}</dt>
                <dd className="mt-2 leading-7 text-slate-600">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-10 border-y border-teal-100 bg-teal-50/60 px-6 py-7">
          <h3 className="text-lg font-semibold text-teal-950">
            Alternative brands for your next chapter
          </h3>
          <p className="mt-2 text-xl font-semibold leading-8 text-teal-800">
            ProHeal · Proactive · Drive Medical · SonderCare · and more
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Brand and model availability, quantities, specifications, and lead
            times are confirmed with your project quote.
          </p>
        </div>
      </section>

      <section className="bg-slate-50" aria-labelledby="transition-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-2 lg:px-8">
          <figure>
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-slate-200">
              <Image
                src={`${imageBase}/facility-bed-haul-away.webp`}
                alt="Illustration of a team rolling an empty electric hospital bed through a facility service corridor for removal"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs leading-5 text-slate-600">
              AI-generated illustration of coordinated equipment removal. Actual
              handling depends on equipment and site requirements.
            </figcaption>
          </figure>
          <div>
            <h2
              id="transition-heading"
              className="text-3xl font-bold tracking-tight"
            >
              Planning a transition from Medline beds?
            </h2>
            <p className="mt-5 leading-7 text-slate-700">
              If your facility uses equipment affected by the Medline recall,
              follow the current manufacturer and FDA instructions. We can help
              you explore alternative-brand replacement options and plan
              delivery, setup, and removal.
            </p>
            <p className="mt-4 font-semibold leading-7 text-teal-900">
              Contact us promptly to discuss availability and your replacement
              timeline.
            </p>
          </div>
        </div>
      </section>

      <section
        id="recall-information"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-12 md:px-6 lg:px-8"
      >
        <div className="border-l-4 border-amber-500 bg-amber-50 px-6 py-7">
          <p className="text-sm font-semibold text-amber-900">
            Medline bed recall notice
          </p>
          <h2 className="mt-2 text-2xl font-bold">
            Follow the official guidance for your equipment
          </h2>
          <p className="mt-4 max-w-4xl leading-7 text-slate-700">
            The FDA has classified the Medline bed recall as Class I due to fire
            and entrapment risks. Follow current FDA and Medline instructions
            for model-specific repair, replacement, and any conditions for
            continued use. Do not arrange disposal before checking applicable
            recall return or remedy requirements.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-7 gap-y-3 font-semibold text-teal-900">
            <a
              className="underline underline-offset-4"
              href="https://www.fda.gov/medical-devices/medical-device-recalls-and-early-alerts/electric-bed-recall-medline-removes-or-corrects-all-medline-brand-beds-and-accessories"
              target="_blank"
              rel="noopener noreferrer"
            >
              Official FDA recall notice
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              className="underline underline-offset-4"
              href="https://www.medline.com/pages/product-recalls/medline-bed-accessories/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Medline recall resources
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Alliance Medical Supply offers independent replacement sourcing and
            coordination, not manufacturer-authorized recall repairs. Recall
            information reviewed December 8, 2026; consult the official notices
            for updates.
          </p>
        </div>
      </section>

      <section
        id="replacement-plan"
        className="scroll-mt-28 bg-teal-900 text-white"
      >
        <div className="mx-auto grid max-w-7xl gap-9 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:px-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Request a Facility Bed Replacement Plan
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-teal-50">
              Tell us your facility location, number of beds, current brand and
              model, access requirements, and target timeline. We’ll discuss
              suitable options and next steps with your team.
            </p>
          </div>
          <div className="flex flex-col items-start justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-white text-teal-950 hover:bg-teal-50"
            >
              <a href={contact.phone.href}>
                <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                {contact.phone.display}
              </a>
            </Button>
            <a
              href={`${contact.email.href}?subject=Facility%20Bed%20Replacement%20Plan`}
              className="break-all text-lg font-semibold underline underline-offset-4"
            >
              {contact.email.primary}
            </a>
            <Link
              href="/contact-us"
              className="text-teal-50 underline underline-offset-4"
            >
              Or contact us online →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

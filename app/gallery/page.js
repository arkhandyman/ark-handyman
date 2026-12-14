import Image from 'next/image'
import Link from 'next/link'
import CTABanner from '@/components/CTABanner'
import { galleryGroups, galleryFaq, siteConfig } from '@/lib/data'

const pageUrl = `${siteConfig.url}/gallery`
const ogImage = galleryGroups[0].photos[0]

export const metadata = {
  title: 'Project Gallery: Quality Handyman Work in Ooltewah, TN',
  description:
    'Tile, bathroom, kitchen and fireplace projects that show the care Ark Handyman brings to every repair and small job in Ooltewah, Collegedale and Hamilton County, TN.',
  alternates: {
    canonical: '/gallery',
  },
  openGraph: {
    title: 'Project Gallery | Ark Handyman, Ooltewah TN',
    description:
      'Projects that show the attention to detail Ark Handyman brings to every job, from small repairs to finishing touches, in Hamilton County, TN.',
    url: pageUrl,
    images: [{ url: ogImage.src, width: ogImage.width, height: ogImage.height, alt: ogImage.alt }],
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
    { '@type': 'ListItem', position: 2, name: 'Gallery', item: pageUrl },
  ],
}

const gallerySchema = {
  '@context': 'https://schema.org',
  '@type': 'ImageGallery',
  '@id': `${pageUrl}#gallery`,
  name: 'Ark Handyman Project Gallery',
  description:
    'Tile, bathroom, kitchen, fireplace and built-in projects that show the quality behind Ark Handyman, a handyman based in Ooltewah, TN serving Hamilton County.',
  url: pageUrl,
  about: { '@id': `${siteConfig.url}/#business` },
  provider: { '@id': `${siteConfig.url}/#business` },
  associatedMedia: galleryGroups.flatMap((group) =>
    group.photos.map((photo) => ({
      '@type': 'ImageObject',
      contentUrl: `${siteConfig.url}${photo.src}`,
      width: photo.width,
      height: photo.height,
      caption: photo.alt,
      description: `${group.title}: ${photo.alt}`,
      creator: { '@id': `${siteConfig.url}/#business` },
    }))
  ),
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: galleryFaq.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
}

export default function GalleryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="bg-navy text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl mb-4">
            Project Gallery
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Years of tile, bathroom, kitchen and fireplace work taught me that the details
            matter. These projects show the care I bring to every job today, from small repairs
            to finishing touches, for homeowners in Ooltewah and across Hamilton County, TN.
          </p>
          <nav aria-label="Gallery sections" className="mt-8 flex flex-wrap justify-center gap-3">
            {galleryGroups.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="border border-white/40 text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-white hover:text-navy transition"
              >
                {group.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Photo groups */}
      {galleryGroups.map((group, i) => (
        <section
          key={group.id}
          id={group.id}
          aria-labelledby={`${group.id}-heading`}
          className={`py-16 px-4 scroll-mt-24 ${i % 2 === 0 ? 'bg-white' : 'bg-light-gray'}`}
        >
          <div className="max-w-6xl mx-auto">
            <div className="mb-8 max-w-2xl">
              <h2
                id={`${group.id}-heading`}
                className="font-heading font-bold text-3xl text-navy mb-3"
              >
                {group.title}
              </h2>
              <p className="text-charcoal/70">{group.caption}</p>
            </div>
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
              {group.photos.map((photo) => (
                <figure
                  key={photo.src}
                  className="break-inside-avoid mb-6 rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100"
                >
                  <a href={photo.src} target="_blank" rel="noopener" className="block group">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-auto group-hover:opacity-90 transition-opacity"
                    />
                  </a>
                  <figcaption className="px-4 py-3 text-sm text-charcoal/80 leading-relaxed">
                    {photo.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Questions and answers */}
      <section className="py-16 px-4 bg-white" aria-labelledby="gallery-faq-heading">
        <div className="max-w-3xl mx-auto">
          <h2
            id="gallery-faq-heading"
            className="font-heading font-bold text-3xl text-navy mb-8 text-center"
          >
            Questions About Our Work
          </h2>
          <div className="flex flex-col gap-6">
            {galleryFaq.map((item) => (
              <div
                key={item.question}
                className="rounded-2xl bg-light-gray border border-gray-100 p-6"
              >
                <h3 className="font-heading font-semibold text-lg text-navy mb-2">
                  {item.question}
                </h3>
                <p className="text-charcoal/80 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-charcoal/70 mt-8">
            Want to see more? Read about{' '}
            <Link href="/services/tile-installation" className="text-navy font-semibold underline">
              tile installation
            </Link>
            ,{' '}
            <Link href="/services/light-fixture-installation" className="text-navy font-semibold underline">
              light fixtures
            </Link>{' '}
            and{' '}
            <Link href="/services/sink-toilet-installation" className="text-navy font-semibold underline">
              sink and vanity installs
            </Link>
            .
          </p>
        </div>
      </section>

      <CTABanner
        title="Have a Project in Mind?"
        subtitle="From small repairs to finishing touches, describe the work over the phone and get a free estimate."
        ctaText="Get a Phone Estimate"
      />
    </>
  )
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Hadaf Pro Academy',
    url: 'https://hadafpro.academy',
    logo: 'https://hadafpro.academy/hadaf-logo.png',
    description: 'Elite football training academy with world-class coaching and development programs',
    sameAs: [
      'https://www.facebook.com/hadafproac',
      'https://www.instagram.com/hadafproac',
      'https://twitter.com/hadafproac',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Football Academy Complex',
      addressCountry: 'AE',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Support',
      email: 'info@hadafpro.academy',
      telephone: '+971-XXXX-XXXX',
    },
  }
}

export function getCourseSchema(course: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.title,
    description: course.description,
    url: `https://hadafpro.academy/training/${course.slug}`,
    image: course.image || 'https://hadafpro.academy/default-course.jpg',
    provider: {
      '@type': 'Organization',
      name: 'Hadaf Pro Academy',
      url: 'https://hadafpro.academy',
    },
    instructor: {
      '@type': 'Person',
      name: course.instructorName || 'Elite Coach',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: course.rating || 4.8,
      ratingCount: course.reviewCount || 0,
    },
    offers: {
      '@type': 'Offer',
      price: course.price,
      priceCurrency: 'AED',
      availability: 'https://schema.org/InStock',
    },
  }
}

export function getEventSchema(event: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.name,
    description: event.description,
    startDate: event.startDate,
    endDate: event.endDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
    location: {
      '@type': 'VirtualLocation',
      url: 'https://hadafpro.academy',
    },
    organizer: {
      '@type': 'Organization',
      name: 'Hadaf Pro Academy',
      url: 'https://hadafpro.academy',
    },
  }
}

export function getArticleSchema(article: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.excerpt,
    image: article.image || 'https://hadafpro.academy/default-article.jpg',
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: {
      '@type': 'Person',
      name: article.author?.name || 'Hadaf Pro Academy',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Hadaf Pro Academy',
      logo: {
        '@type': 'ImageObject',
        url: 'https://hadafpro.academy/hadaf-logo.png',
      },
    },
  }
}

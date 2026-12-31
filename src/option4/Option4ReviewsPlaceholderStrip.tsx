import React from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { RESORT_CONTACT } from '../data/resortData';
import { useLanguage } from '../i18n/LanguageContext';

const TRUSTYOU_REVIEW_URL =
  'https://api.trustyou.com/hotels/19b88cbb-11cd-4a8f-96ac-286dd2400e26/meta_review.html?key=9bd29c3f-ad50-48d5-8045-bb4224b10ce3&display=full&scale=5';

export const Option4ReviewsPlaceholderStrip: React.FC = () => {
  const { language } = useLanguage();

  const copy =
    language === 'de'
      ? {
          heading: 'Auszeichnungen & Bewertungen',
          awardPlaceholder: '[Auszeichnung Platzhalter]',
          ratingPlaceholder: '[Bewertung & Anzahl Platzhalter]',
          linkLabel: 'Bewertungen ansehen',
        }
      : language === 'fr'
        ? {
            heading: 'Distinctions & avis',
            awardPlaceholder: '[Distinction à renseigner]',
            ratingPlaceholder: '[Note et nombre d’avis à renseigner]',
            linkLabel: 'Voir les avis',
          }
        : {
            heading: 'Awards & Reviews',
            awardPlaceholder: '[Award placeholder]',
            ratingPlaceholder: '[Rating & review count placeholder]',
            linkLabel: 'View reviews',
          };

  const platforms = [
    {
      id: 'tripadvisor',
      name: 'TripAdvisor',
      award: copy.awardPlaceholder,
      rating: copy.ratingPlaceholder,
      href: RESORT_CONTACT.tripadvisorUrl,
    },
    {
      id: 'holidaycheck',
      name: 'HolidayCheck',
      award: copy.awardPlaceholder,
      rating: copy.ratingPlaceholder,
      href: RESORT_CONTACT.holidaycheckUrl,
    },
    {
      id: 'trustyou',
      name: 'TrustYou',
      award: copy.awardPlaceholder,
      rating: copy.ratingPlaceholder,
      href: TRUSTYOU_REVIEW_URL,
    },
  ];

  return (
    <section
      id="opt2-reviews"
      aria-label={copy.heading}
      className="bg-[#f7fafb] border-b border-slate-200/80"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200/90">
          {platforms.map((platform) => (
            <div
              key={platform.id}
              className="py-4 md:py-0 md:px-6 first:pt-0 first:md:pl-0 last:pb-0 last:md:pr-0 flex flex-col gap-1"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.08em] text-[#1f335c]">
                  <Award className="w-4 h-4 text-[#00afc0] shrink-0" aria-hidden="true" />
                  <span>{platform.name}</span>
                </span>
                <a
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1f335c] hover:text-[#00afc0] underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>{copy.linkLabel}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                </a>
              </div>
              <p className="text-xs font-light text-[#596575]">
                <span>{platform.award}</span>
                <span aria-hidden="true"> · </span>
                <span>{platform.rating}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

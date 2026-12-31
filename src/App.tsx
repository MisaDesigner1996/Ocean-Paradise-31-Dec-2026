/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { Option4HomePage } from './option4/Option4HomePage';
import { Option4RoomsPage } from './option4/Option4RoomsPage';
import { Option4AccommodationPage } from './option4/Option4AccommodationPage';
import { Option4MealPlansPage } from './option4/Option4MealPlansPage';
import { Option4FaqPage } from './option4/Option4FaqPage';
import { Option4CampaignPage } from './option4/Option4CampaignPage';
import { DEFAULT_CAMPAIGN_SLUG, resolveCampaignSlug } from './option4/option4CampaignData';
import { Option4ContactPage } from './option4/Option4ContactPage';

type DesignVersion = 'option1' | 'option2';
type Option4Page = 'home' | 'rooms' | 'accommodation' | 'meal-plans' | 'faq' | 'campaign' | 'contact';

function resolveVersionFromLocation(): DesignVersion {
  if (typeof window === 'undefined') return 'option1';
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  const optionParam = params.get('option')?.toLowerCase();
  if (
    optionParam === '2' ||
    optionParam === 'option2' ||
    path.startsWith('/option-2') ||
    path.startsWith('/option2') ||
    hash.startsWith('#option2') ||
    hash.startsWith('#/option-2')
  ) {
    return 'option2';
  }
  return 'option1';
}

function resolvePageFromLocation(): Option4Page {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (
    path.startsWith('/rooms') ||
    path.startsWith('/option-2/rooms') ||
    hash === '#rooms' ||
    hash === '#/rooms'
  ) {
    return 'rooms';
  }
  if (
    path.startsWith('/accommodation') ||
    path.startsWith('/option-2/accommodation') ||
    hash === '#accommodation' ||
    hash === '#/accommodation'
  ) {
    return 'accommodation';
  }
  if (
    path.startsWith('/meal-plans') ||
    path.startsWith('/option-2/meal-plans') ||
    hash === '#meal-plans' ||
    hash === '#/meal-plans'
  ) {
    return 'meal-plans';
  }
  if (
    path.startsWith('/faq') ||
    path.startsWith('/option-2/faq') ||
    hash === '#faq' ||
    hash === '#/faq'
  ) {
    return 'faq';
  }
  if (
    path.startsWith('/campaign') ||
    path.startsWith('/option-2/campaign') ||
    hash.startsWith('#campaign') ||
    hash.startsWith('#/campaign')
  ) {
    return 'campaign';
  }
  if (
    path.startsWith('/contact') ||
    path.startsWith('/option-2/contact') ||
    path.startsWith('/locate') ||
    hash === '#contact' ||
    hash === '#contact-us' ||
    hash === '#/contact'
  ) {
    return 'contact';
  }
  return 'home';
}

function resolveCampaignSlugFromLocation(): string {
  if (typeof window === 'undefined') return DEFAULT_CAMPAIGN_SLUG;
  const path = window.location.pathname.toLowerCase();
  const pathMatch = path.match(/^\/(?:option-2\/)?campaign(?:\/([^/?#]+))?/);
  if (pathMatch) {
    return resolveCampaignSlug(pathMatch[1]);
  }
  const hash = window.location.hash.toLowerCase();
  const hashMatch = hash.match(/^#\/?campaign(?:\/([^/?#]+))?/);
  if (hashMatch) {
    return resolveCampaignSlug(hashMatch[1]);
  }
  return DEFAULT_CAMPAIGN_SLUG;
}

function updateBrowserRoute(version: DesignVersion, page: Option4Page, campaignSlug?: string) {
  if (typeof window === 'undefined') return;
  const targetPath =
    version === 'option2'
      ? page === 'rooms'
        ? '/option-2/rooms'
        : page === 'accommodation'
          ? '/option-2/accommodation'
          : page === 'meal-plans'
            ? '/option-2/meal-plans'
            : page === 'faq'
              ? '/option-2/faq'
              : page === 'campaign'
                ? `/option-2/campaign/${resolveCampaignSlug(campaignSlug)}`
                : page === 'contact'
                  ? '/option-2/contact'
                  : '/option-2'
      : page === 'rooms'
        ? '/rooms'
        : page === 'accommodation'
          ? '/accommodation'
          : page === 'contact'
            ? '/contact'
            : '/';
  if (window.location.pathname !== targetPath || window.location.search) {
    try {
      window.history.pushState({ version, page }, '', targetPath);
    } catch {
      // Ignore history errors in restricted sandboxed contexts
    }
  }
}

function AppContent() {
  const [designVersion, setDesignVersion] = useState<DesignVersion>(() =>
    resolveVersionFromLocation()
  );
  const [activePage, setActivePage] = useState<Option4Page>(() => resolvePageFromLocation());
  const [campaignSlug, setCampaignSlug] = useState<string>(() => resolveCampaignSlugFromLocation());
  const [accommodationRoomId, setAccommodationRoomId] = useState<string | null>(null);
  const [pendingHomeAction, setPendingHomeAction] = useState<string | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setDesignVersion(resolveVersionFromLocation());
      setActivePage(resolvePageFromLocation());
      setCampaignSlug(resolveCampaignSlugFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const isOpt2 = designVersion === 'option2';
    const nextTitle =
      activePage === 'rooms'
        ? 'Rooms | Ocean Paradise Resort & Spa Zanzibar'
        : isOpt2
          ? 'Ocean Paradise Resort & Spa Zanzibar | Four-Star Beachfront Resort'
          : 'Ocean Paradise Resort & Spa Zanzibar | Luxury Beachfront Resort';
    const nextDesc =
      activePage === 'rooms'
        ? 'Explore our Standard Garden, Deluxe, Deluxe Seafront, and Junior Suite rooms at Ocean Paradise Resort & Spa Zanzibar.'
        : isOpt2
          ? "An authentic four-star tropical beachfront resort set across 6.5 hectares of lush gardens along Zanzibar's picturesque North East coast in Pwani Mchangani."
          : "An authentic luxury tropical beachfront resort set across 6.5 hectares of lush gardens along Zanzibar's picturesque North East coast in Pwani Mchangani.";
    document.title = nextTitle;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', nextDesc);
    const ogTitleEl = document.querySelector('meta[property="og:title"]');
    if (ogTitleEl) ogTitleEl.setAttribute('content', nextTitle);
    const ogDescEl = document.querySelector('meta[property="og:description"]');
    if (ogDescEl) ogDescEl.setAttribute('content', nextDesc);

    const existingRobots = document.querySelector('meta[name="robots"]');
    if (isOpt2 && activePage === 'campaign') {
      if (existingRobots) {
        existingRobots.setAttribute('content', 'noindex, nofollow');
      } else {
        const robotsMeta = document.createElement('meta');
        robotsMeta.setAttribute('name', 'robots');
        robotsMeta.setAttribute('content', 'noindex, nofollow');
        robotsMeta.setAttribute('data-campaign-robots', 'true');
        document.head.appendChild(robotsMeta);
      }
    } else if (existingRobots && existingRobots.getAttribute('data-campaign-robots') === 'true') {
      existingRobots.remove();
    }
  }, [designVersion, activePage]);

  const switchDesignVersion = (next: DesignVersion) => {
    if (next === designVersion) return;
    const nextPage: Option4Page =
      next === 'option1' &&
      (activePage === 'meal-plans' || activePage === 'faq' || activePage === 'campaign')
        ? 'home'
        : activePage;
    setDesignVersion(next);
    if (nextPage !== activePage) {
      setActivePage(nextPage);
    }
    updateBrowserRoute(next, nextPage, campaignSlug);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openRoomsPage = (roomId: string | null = null) => {
    setAccommodationRoomId(roomId);
    setActivePage('rooms');
    updateBrowserRoute(designVersion, 'rooms');
    if (!roomId) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const openMealPlansPage = () => {
    setActivePage('meal-plans');
    updateBrowserRoute(designVersion, 'meal-plans');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openFaqPage = () => {
    setActivePage('faq');
    updateBrowserRoute(designVersion, 'faq');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openContactPage = () => {
    setActivePage('contact');
    updateBrowserRoute(designVersion, 'contact');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openHomePage = (sectionSelector?: string) => {
    setActivePage('home');
    updateBrowserRoute(designVersion, 'home');
    if (sectionSelector) {
      if (designVersion === 'option2') {
        setPendingHomeAction(sectionSelector);
      } else {
        window.setTimeout(() => {
          const el = document.querySelector(sectionSelector);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 90);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1e293b]">
      {activePage === 'rooms' ? (
        <Option4RoomsPage
          key={`${designVersion}-rooms`}
          initialRoomId={accommodationRoomId}
          onNavigateHome={openHomePage}
          onOpenMealPlans={designVersion === 'option2' ? openMealPlansPage : undefined}
          onOpenFaq={designVersion === 'option2' ? openFaqPage : undefined}
          onNavigateContact={openContactPage}
          useIhotelierBooking={designVersion === 'option2'}
        />
      ) : activePage === 'accommodation' ? (
        <Option4AccommodationPage
          key={`${designVersion}-accommodation`}
          initialRoomId={accommodationRoomId}
          onNavigateHome={openHomePage}
          onOpenMealPlans={designVersion === 'option2' ? openMealPlansPage : undefined}
          onOpenFaq={designVersion === 'option2' ? openFaqPage : undefined}
          onNavigateContact={openContactPage}
          alwaysVisibleMenu={false}
          useIhotelierBooking={designVersion === 'option2'}
          simpleRoomsPage={designVersion === 'option2'}
        />
      ) : activePage === 'meal-plans' && designVersion === 'option2' ? (
        <Option4MealPlansPage
          key={`${designVersion}-meal-plans`}
          onNavigateHome={openHomePage}
          onNavigateAccommodation={openRoomsPage}
          onOpenFaq={openFaqPage}
          onNavigateContact={openContactPage}
        />
      ) : activePage === 'faq' && designVersion === 'option2' ? (
        <Option4FaqPage
          key={`${designVersion}-faq`}
          onNavigateHome={openHomePage}
          onNavigateAccommodation={openRoomsPage}
          onOpenMealPlans={openMealPlansPage}
          onNavigateContact={openContactPage}
        />
      ) : activePage === 'campaign' && designVersion === 'option2' ? (
        <Option4CampaignPage
          key={`${designVersion}-campaign-${campaignSlug}`}
          campaignSlug={campaignSlug}
          onNavigateHome={openHomePage}
          onNavigateAccommodation={openRoomsPage}
          onOpenMealPlans={openMealPlansPage}
          onOpenFaq={openFaqPage}
          onNavigateContact={openContactPage}
        />
      ) : activePage === 'contact' ? (
        <Option4ContactPage
          key={`${designVersion}-contact`}
          onNavigateHome={openHomePage}
          onNavigateAccommodation={openRoomsPage}
          onOpenMealPlans={designVersion === 'option2' ? openMealPlansPage : undefined}
          onOpenFaq={designVersion === 'option2' ? openFaqPage : undefined}
          alwaysVisibleMenu={false}
          isOption2={designVersion === 'option2'}
        />
      ) : (
        <Option4HomePage
          key={`${designVersion}-home`}
          onOpenAccommodation={openRoomsPage}
          onOpenMealPlans={designVersion === 'option2' ? openMealPlansPage : undefined}
          onOpenFaq={designVersion === 'option2' ? openFaqPage : undefined}
          onOpenContact={openContactPage}
          alwaysVisibleMenu={false}
          simplifiedHomepage={designVersion === 'option2'}
          pendingActionSelector={designVersion === 'option2' ? pendingHomeAction : null}
          onPendingActionHandled={() => setPendingHomeAction(null)}
        />
      )}

      {/* Design version switcher */}
      <nav
        aria-label="Design version switcher"
        className="fixed bottom-4 right-4 z-[60] flex items-center gap-1 p-1 bg-[#0b1b3a]/92 backdrop-blur-md border border-white/20 shadow-lg rounded-md"
      >
        <button
          type="button"
          aria-pressed={designVersion === 'option1'}
          onClick={() => switchDesignVersion('option1')}
          className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6ce6f2] ${
            designVersion === 'option1'
              ? 'bg-white text-[#0b1b3a]'
              : 'text-white/85 hover:text-white hover:bg-white/10'
          }`}
        >
          Option 1
        </button>
        <button
          type="button"
          aria-pressed={designVersion === 'option2'}
          onClick={() => switchDesignVersion('option2')}
          className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6ce6f2] ${
            designVersion === 'option2'
              ? 'bg-white text-[#0b1b3a]'
              : 'text-white/85 hover:text-white hover:bg-white/10'
          }`}
        >
          Option 2
        </button>
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

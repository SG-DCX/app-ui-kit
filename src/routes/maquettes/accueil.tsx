import { TooltipsSpotlight } from "@/components/ui/TooltipsSpotlight";
import { useWeroTour, weroTourSearch } from "@/components/screens/use-wero-tour";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AppIcon } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappReviveHome } from "@/components/ui/LibappReviveHome";
import { LibappReviveHomeOffers } from "@/components/ui/LibappReviveHomeOffers";
import { LibappRevive } from "@/components/ui/LibappRevive";
import { capCarouselTiles } from "@/lib/revive-rules";
import reviveVisual from "@/assets/photography/revive-visuel-exemple.jpg.asset.json";
import { LibappTitle } from "@/components/ui/LibappTitle";
import { LibappWidget } from "@/components/ui/LibappWidget";
import { LibappQuickaccess } from "@/components/ui/LibappQuickaccess";
import { LibappTabbar } from "@/components/ui/LibappTabbar";
import { StatusFrame } from "@/components/screens/Gaps";
import { useNativeNavigation } from "@/components/screens/native-navigation";

export const Route = createFileRoute("/maquettes/accueil")({
  validateSearch: weroTourSearch,
  head: () => ({ meta: [{ title: "Maquette — Accueil Wero | App-UI-kit" }, { name: "description", content: "Accueil connecté avec notifications, accès rapides et Wero." }, { property: "og:title", content: "Maquette — Accueil Wero | App-UI-kit" }, { property: "og:description", content: "Accueil connecté avec carrousel de notifications, cartes bancaires officielles, accès rapides et Wero." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

type HomeNotification = {
  kind: "notification";
  id: string;
  title: string;
  description: string;
  date: string;
};

type HomeRevive = {
  kind: "revive";
  id: string;
  title: string;
  highlight?: string | undefined;
  subtitle?: string | undefined;
  tag?: string | undefined;
  cta?: string | undefined;
};

type HomeTile = HomeNotification | HomeRevive;

const NOTIFICATION_SLIDE_WIDTH = 316;
const REVIVE_SLIDE_WIDTH = 316;
const NOTIFICATION_SLIDE_GAP = 12;

const initialNotifications: HomeTile[] = capCarouselTiles<HomeTile>([
  { kind: "notification", id: "credit", title: "Crédit : opération de 100 €", description: "Compte Adrien", date: "3 octobre 2025" },
  { kind: "revive", id: "cotisation", title: "Bénéficiez de -25% HT sur votre cotisation", highlight: "Bénéficiez de -25%", subtitle: "Du 01/02 au 28/02 2025 inclus", cta: "Découvrir" },
  { kind: "notification", id: "virement", title: "Virement reçu", description: "Compte Adrien", date: "2 octobre 2025" },
  { kind: "notification", id: "carte", title: "Nouvelle carte disponible", description: "Carte Visa Premier", date: "1 octobre 2025" },
  { kind: "revive", id: "auto", tag: "Nouveau", title: "SG fait fondre l’auto, profitez-en !", subtitle: "Offre jusqu’au 31 mars" },
]);

export function HomeNotifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollToNotification = (index: number) => {
    setActiveIndex(index);
    const carousel = carouselRef.current;
    const slide = carousel?.children[index] as HTMLElement | undefined;
    if (carousel && slide) carousel.scrollTo({ left: slide.offsetLeft - carousel.offsetLeft - 16, behavior: "smooth" });
  };

  const dismissNotification = (id: string) => {
    const removedIndex = notifications.findIndex((notification) => notification.id === id);
    const remaining = notifications.filter((notification) => notification.id !== id);
    const adjustedIndex = activeIndex - (removedIndex < activeIndex ? 1 : 0);
    setNotifications(remaining);
    setActiveIndex(Math.max(0, Math.min(adjustedIndex, remaining.length - 1)));
  };

  if (notifications.length === 0) return null;

  return (
    <section className="mt-4 px-4" aria-label="Notifications" aria-roledescription="carrousel">
      <p className="sr-only" aria-live="polite">{notifications.length} éléments affichés</p>
      <div
        ref={carouselRef}
        tabIndex={0}
        className="-mx-4 -my-2 flex snap-x snap-mandatory overflow-x-auto scroll-smooth scroll-px-4 px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--carouseldot-focus-ring)]"
        style={{ gap: NOTIFICATION_SLIDE_GAP }}
        onScroll={(event) => {
          const { scrollLeft } = event.currentTarget;
          const slides = Array.from(event.currentTarget.children) as HTMLElement[];
          const base = slides[0]?.offsetLeft ?? 0;
          let nextIndex = 0;
          slides.forEach((slide, i) => { if (Math.abs(slide.offsetLeft - base - scrollLeft) < Math.abs((slides[nextIndex]?.offsetLeft ?? 0) - base - scrollLeft)) nextIndex = i; });
          setActiveIndex((current) => current === nextIndex ? current : nextIndex);
        }}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          const direction = event.key === "ArrowRight" ? 1 : -1;
          scrollToNotification(Math.max(0, Math.min(activeIndex + direction, notifications.length - 1)));
        }}
      >
        {notifications.map((notification, index) => (
          <div
            key={notification.id}
            role="group"
            aria-roledescription={notification.kind === "revive" ? "offre" : "notification"}
            aria-label={`${index + 1} sur ${notifications.length}`}
            className="shrink-0 snap-start"
            style={{ width: notification.kind === "revive" ? REVIVE_SLIDE_WIDTH : NOTIFICATION_SLIDE_WIDTH }}
          >
            {notification.kind === "revive" ? (
              <StatusFrame status="next" name="Revive" layout="outline" className="h-full"><LibappRevive className="h-full" visualSrc={reviveVisual.url} title={notification.title} highlight={notification.highlight} subtitle={notification.subtitle} tag={notification.tag} cta={notification.cta} onDismiss={() => dismissNotification(notification.id)} /></StatusFrame>
            ) : (
            <StatusFrame status="next" name="ReviveHome — alerting" layout="outline" className="h-full"><LibappReviveHome
              title={notification.title}
              info={notification.description}
              date={notification.date}
              onDismiss={() => dismissNotification(notification.id)}
              dismissLabel={`Fermer la notification : ${notification.title}`}
              className="h-full w-full!"
            /></StatusFrame>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function Page() {
  const { guide } = Route.useSearch();
  const tourOpen = guide === "wero";
  const { mobileRef, targetRef, ready, close, depart, spotlightClass } = useWeroTour(tourOpen, true);
  const { navigate, onTabChange } = useNativeNavigation();
  const [tab, setTab] = useState("Comptes");
  const [headerCollapsed, setHeaderCollapsed] = useState(false);

  useEffect(() => {
    let previousY = window.scrollY;
    let frame = 0;
    let transitionTimer = 0;
    let collapsed = false;
    let transitioning = false;

    const changeCollapsed = (next: boolean) => {
      if (collapsed === next || transitioning) return;
      collapsed = next;
      transitioning = true;
      setHeaderCollapsed(next);
      transitionTimer = window.setTimeout(() => {
        transitioning = false;
        previousY = window.scrollY;
      }, 300);
    };

    const updateHeader = () => {
      frame = 0;
      if (transitioning) return;
      const currentY = window.scrollY;
      const delta = currentY - previousY;

      if (currentY <= 8) {
        changeCollapsed(false);
        previousY = currentY;
        return;
      }
      if (Math.abs(delta) < 4) return;

      if (delta > 0 && currentY > 24) changeCollapsed(true);
      if (delta < 0) changeCollapsed(false);
      previousY = currentY;
    };

    const onScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(updateHeader);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateHeader();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame !== 0) window.cancelAnimationFrame(frame);
      if (transitionTimer !== 0) window.clearTimeout(transitionTimer);
    };
  }, []);

  return (
    <MobileFrame mobileRef={mobileRef} previewLabel={tourOpen ? "Tooltips — Prochain, bientôt développé" : undefined}>
      <div className="flex-1 pb-[92px] [overflow-anchor:none]">
        <LibappHeader variant="home-tabs" activeTab={tab} collapsed={headerCollapsed} onTabChange={setTab} onContact={() => void navigate({ to: "/maquettes/contact" })} onLogout={() => void navigate({ to: "/maquettes/jauge" })} />
        <HomeNotifications />
        <div className="mt-4"><StatusFrame status="next" name="ReviveHomeOffers" layout="outline"><LibappReviveHomeOffers title="Les offres du moment" subtitle="Découvrez vos avantages" ctaLabel="J'en profite" /></StatusFrame></div>
        <div className="mt-6 px-4">
          <LibappWidget type="Compte" title="Mes comptes courants" onDotsClick={() => {}}
            account={{ label: "Compte principal", number: "N° ****5643", amount: "2 458,73 €", onClick: () => void navigate({ to: "/maquettes/compte" }) }}
            cards={[{ label: "CB Visa Premier", cardType: "Visa Premier", number: "N° ****9843", amount: "− 386,42 €", tag: "Débit différé" }]} />
        </div>
        <div className="mt-6 px-4">
          <LibappWidget type="Epargne" title="Mon épargne" onDotsClick={() => {}} account={{ label: "Livret A", number: "N° ****6145", amount: "8 750,00 €" }} />
        </div>
        <section aria-label="Mes raccourcis" className="mt-6 bg-[var(--color-bg-surface)] px-4 py-6">
          <LibappTitle title="Mes raccourcis" size="H2" />
          <div className="mt-3 grid grid-cols-4 gap-y-4">
            <LibappQuickaccess label="RIB" icon={<AppIcon name="file-rib" size={32} />} />
            <LibappQuickaccess label="Relevés" icon={<AppIcon name="file-euro" size={32} />} />
            <LibappQuickaccess label="Budget" icon={<AppIcon name="donut-chart" size={32} />} />
            <LibappQuickaccess label="Bourse" icon={<AppIcon name="coins-trend" size={32} />} />
            <LibappQuickaccess label="Carbo" icon={<AppIcon name="carbo-tree" size={32} />} />
            <LibappQuickaccess label="Banxup" icon={<AppIcon name="users" size={32} />} />
          </div>
        </section>
        <div className="mt-6 px-4"><div ref={targetRef}>
          <LibappWidget type="Wero" title="Paiement mobile" onDotsClick={() => {}}
            service={{ label: "Accéder au service", onClick: () => {} }}
            actions={[{ label: "Demander", icon: <AppIcon name="arrow-down" size={32} /> }, { label: "QR code", icon: <AppIcon name="qr-code-scan" size={32} /> }, { label: "Envoyer", icon: <AppIcon name="arrow-up" size={32} />, primary: true }]} />
        </div></div>
      </div>
      <TooltipsSpotlight className={spotlightClass} open={ready} targetRef={targetRef} containerRef={mobileRef} viewportBounded dismissOnBackdrop title="Wero sur votre accueil" step={1} totalSteps={2} position="Bottom" ctaLabel="Suivant" onNext={() => depart("virements", () => { void navigate({ to: "/maquettes/virements", search: { guide: "wero" } }); })} onClose={() => close(() => { void navigate({ to: "/maquettes/accueil", search: {}, replace: true, resetScroll: false }); })} />
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar variant="authenticated" activeTab="accueil" onTabChange={onTabChange} /></div>
    </MobileFrame>
  );
}

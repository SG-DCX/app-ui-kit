import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { AppIcon } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import { LibappCarousseldot } from "@/components/ui/LibappCarousseldot";
import { LibappHeader } from "@/components/ui/LibappHeader";
import { LibappReviveHome } from "@/components/ui/LibappReviveHome";
import { LibappReviveHomeOffers } from "@/components/ui/LibappReviveHomeOffers";
import { LibappTitle } from "@/components/ui/LibappTitle";
import { LibappWidget } from "@/components/ui/LibappWidget";
import { LibappQuickaccess } from "@/components/ui/LibappQuickaccess";
import { LibappTabbar, type TabId } from "@/components/ui/LibappTabbar";

export const Route = createFileRoute("/maquettes/accueil")({
  head: () => ({ meta: [{ title: "Maquette — Accueil Wero | App-UI-kit" }, { name: "description", content: "Accueil connecté avec notifications, accès rapides et Wero." }, { property: "og:title", content: "Maquette — Accueil Wero | App-UI-kit" }, { property: "og:description", content: "Accueil connecté avec carrousel de notifications, cartes bancaires officielles, accès rapides et Wero." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Page,
});

type HomeNotification = {
  id: string;
  title: string;
  description: string;
  date: string;
};

const NOTIFICATION_SLIDE_WIDTH = 300;
const NOTIFICATION_SLIDE_GAP = 12;
const NOTIFICATION_STEP = NOTIFICATION_SLIDE_WIDTH + NOTIFICATION_SLIDE_GAP;

const initialNotifications: HomeNotification[] = [
  { id: "credit", title: "Crédit : opération de 100 €", description: "Compte Adrien", date: "3 octobre 2025" },
  { id: "virement", title: "Virement reçu", description: "Compte Adrien", date: "2 octobre 2025" },
  { id: "carte", title: "Nouvelle carte disponible", description: "Carte Visa Premier", date: "1 octobre 2025" },
];

export function HomeNotifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollToNotification = (index: number) => {
    setActiveIndex(index);
    const carousel = carouselRef.current;
    carousel?.scrollTo({ left: index * NOTIFICATION_STEP, behavior: "smooth" });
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
      <p className="sr-only" aria-live="polite">{notifications.length} notifications affichées</p>
      <div
        ref={carouselRef}
        tabIndex={0}
        className="-mx-4 -my-2 flex snap-x snap-mandatory overflow-x-auto scroll-smooth scroll-px-4 px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--carouseldot-focus-ring)]"
        style={{ gap: NOTIFICATION_SLIDE_GAP }}
        onScroll={(event) => {
          const { scrollLeft } = event.currentTarget;
          const nextIndex = Math.max(0, Math.min(Math.round(scrollLeft / NOTIFICATION_STEP), notifications.length - 1));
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
            aria-roledescription="notification"
            aria-label={`${index + 1} sur ${notifications.length}`}
            className="shrink-0 snap-start"
            style={{ width: NOTIFICATION_SLIDE_WIDTH }}
          >
            <LibappReviveHome
              title={notification.title}
              description={notification.description}
              date={notification.date}
              onDismiss={() => dismissNotification(notification.id)}
              dismissLabel={`Fermer la notification : ${notification.title}`}
              className="h-full! w-full!"
            />
          </div>
        ))}
      </div>
      <div className="mt-1 flex justify-center">
        <LibappCarousseldot
          totalItems={notifications.length}
          activeIndex={activeIndex}
          onSelect={scrollToNotification}
          ariaLabel="Pagination des notifications"
          getDotAriaLabel={(index, total) => `Afficher la notification ${index + 1} sur ${total}`}
        />
      </div>
    </section>
  );
}

function Page() {
  const [tab, setTab] = useState("Comptes");
  const [nav, setNav] = useState<TabId>("accueil");
  return (
    <MobileFrame>
      <div className="flex-1 pb-[92px]">
        <LibappHeader variant="home-tabs" activeTab={tab} onTabChange={setTab} />
        <HomeNotifications />
        <div className="mt-4"><LibappReviveHomeOffers title="Les offres du moment" subtitle="Découvrez vos avantages" ctaLabel="J'en profite" className="max-w-none! rounded-none!" /></div>
        <div className="mt-6 px-4">
          <LibappWidget type="Compte" title="Mes comptes courants" onDotsClick={() => {}}
            account={{ label: "Nom du compte", number: "N° ****5643", amount: "xxx,xx €" }}
            cards={[{ label: "CB Visa Premier", cardType: "Visa Premier", number: "N° ****9843", amount: "- xxx,xx €", tag: "Débit différé" }]} />
        </div>
        <div className="mt-6 px-4">
          <LibappWidget type="Epargne" title="Mon épargne" onDotsClick={() => {}} account={{ label: "Livret A", number: "N° ****6145", amount: "xxx,xx €" }} />
        </div>
        <div className="mt-6 px-4">
          <LibappTitle title="Mes raccourcis" size="H2" />
          <div className="mt-3 grid grid-cols-4 gap-y-4">
            <LibappQuickaccess label="RIB" icon={<AppIcon name="file-rib" />} />
            <LibappQuickaccess label="Relevés" icon={<AppIcon name="file-euro-text" />} />
            <LibappQuickaccess label="Budget" icon={<AppIcon name="donut-chart" />} />
            <LibappQuickaccess label="Bourse" icon={<AppIcon name="coins-trend" />} />
            <LibappQuickaccess label="Carbo" icon={<AppIcon name="carbo" size={32} />} />
            <LibappQuickaccess label="Banxup" icon={<AppIcon name="banxup" size={34} />} />
          </div>
        </div>
        <div className="mt-6 px-4">
          <LibappWidget type="Wero" title="Paiement mobile" onDotsClick={() => {}}
            service={{ label: "Accéder au service", visual: <span className="rounded px-1 text-[11px] font-bold" style={{ background: "var(--primitive-color-yellow-800)" }}>wero</span>, onClick: () => {} }}
            actions={[{ label: "Demander", icon: <AppIcon name="download" /> }, { label: "QR code", icon: <AppIcon name="qr-code" /> }, { label: "Envoyer", icon: <AppIcon name="send" />, primary: true }]} />
        </div>
      </div>
      <div className="fixed bottom-0 left-1/2 w-full max-w-[390px] -translate-x-1/2"><LibappTabbar variant="authenticated" activeTab={nav} onTabChange={setNav} /></div>
    </MobileFrame>
  );
}

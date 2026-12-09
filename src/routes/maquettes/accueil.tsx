import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { AppIcon } from "@/components/icons/AppIcon";
import { MobileFrame } from "@/components/screens/MobileFrame";
import creditNotificationImage from "@/assets/notifications/credit-notification.jpg.asset.json";
import transferNotificationImage from "@/assets/notifications/transfer-notification.jpg.asset.json";
import cardNotificationImage from "@/assets/notifications/card-notification.jpg.asset.json";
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
  image: string;
  imageAlt: string;
};

const initialNotifications: HomeNotification[] = [
  { id: "credit", title: "Crédit : opération de 100 €", description: "Compte Adrien", date: "3 octobre 2025", image: creditNotificationImage.url, imageAlt: "Maquette de maison et clés, illustrant un crédit immobilier" },
  { id: "virement", title: "Virement reçu", description: "Vous avez reçu 250,00 € de Camille Martin.", date: "2 octobre 2025", image: transferNotificationImage.url, imageAlt: "Paiement mobile illustrant un virement reçu" },
  { id: "carte", title: "Nouvelle carte disponible", description: "Votre carte Visa Premier est prête à être activée.", date: "1 octobre 2025", image: cardNotificationImage.url, imageAlt: "Paiement par carte illustrant l’activation d’une nouvelle carte" },
];

export function HomeNotifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollToNotification = (index: number) => {
    setActiveIndex(index);
    const carousel = carouselRef.current;
    carousel?.scrollTo({ left: index * carousel.clientWidth, behavior: "smooth" });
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
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth rounded-[12px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--carouseldot-focus-ring)]"
        onScroll={(event) => {
          const { clientWidth, scrollLeft } = event.currentTarget;
          if (!clientWidth) return;
          const nextIndex = Math.max(0, Math.min(Math.round(scrollLeft / clientWidth), notifications.length - 1));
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
            className="w-full shrink-0 snap-center"
          >
            <LibappReviveHome
              title={notification.title}
              description={notification.description}
              date={notification.date}
              visual={<img src={notification.image} alt={notification.imageAlt} className="h-full w-full object-cover" />}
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

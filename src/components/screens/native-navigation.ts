import { useNavigate } from "@tanstack/react-router";
import type { TabId } from "@/components/ui/LibappTabbar";

/** Existing kit controls expose callbacks; keep their preview navigation consistent. */
export const NATIVE_TAB_ROUTES = {
  accueil: "/maquettes/accueil",
  virements: "/maquettes/virements",
  menu: "/maquettes/menu",
  autres: "/maquettes/menu",
} as const;

export function useNativeNavigation() {
  const navigate = useNavigate();
  return {
    navigate,
    onTabChange: (tab: TabId) => {
      if (tab in NATIVE_TAB_ROUTES) {
        const destination = NATIVE_TAB_ROUTES[tab as keyof typeof NATIVE_TAB_ROUTES];
        void navigate({ to: destination });
      }
    },
  };
}
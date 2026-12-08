import type { SVGProps } from "react";
import UserAdd from "./svg/user-add.svg?raw";
import FileEuro from "./svg/file-euro.svg?raw";
import Calendar from "./svg/calendar.svg?raw";
import ShoppingCart from "./svg/shopping-cart.svg?raw";
import Edit from "./svg/edit.svg?raw";
import File from "./svg/file.svg?raw";
import EyeOff from "./svg/eye-off.svg?raw";
import Info from "./svg/info.svg?raw";
import Logout from "./svg/logout.svg?raw";
import MoreCircle from "./svg/more-circle.svg?raw";
import Bell from "./svg/bell.svg?raw";
import HomeEuro from "./svg/home-euro.svg?raw";
import QrCode from "./svg/qr-code.svg?raw";
import ExternalLink from "./svg/external-link.svg?raw";
import Search from "./svg/search.svg?raw";
import AccountSync from "./svg/account-sync.svg?raw";
import User from "./svg/user.svg?raw";
import CheckCircle from "./svg/check-circle.svg?raw";
import HandWave from "./svg/hand-wave.svg?raw";
import FileEuroText from "./svg/file-euro-text.svg?raw";
import Car from "./svg/car.svg?raw";
import HandCheck from "./svg/hand-check.svg?raw";
import CarElectric from "./svg/car-electric.svg?raw";
import Fingerprint from "./svg/fingerprint.svg?raw";
import Home from "./svg/home.svg?raw";
import Sync from "./svg/sync.svg?raw";
import MoneyBagPel from "./svg/money-bag-pel.svg?raw";
import QrCodeScan from "./svg/qr-code-scan.svg?raw";
import FileRib from "./svg/file-rib.svg?raw";
import Send from "./svg/send.svg?raw";
import SendDouble from "./svg/send-double.svg?raw";
import Eye from "./svg/eye.svg?raw";
import PhoneExport from "./svg/phone-export.svg?raw";
import TransferEuro from "./svg/transfer-euro.svg?raw";
import Carbo from "./svg/carbo.svg?raw";
import Backspace from "./svg/backspace.svg?raw";
import HomeEco from "./svg/home-eco.svg?raw";
import Folder from "./svg/folder.svg?raw";
import GlobeCursor from "./svg/globe-cursor.svg?raw";
import Phone from "./svg/phone.svg?raw";
import Settings from "./svg/settings.svg?raw";
import PaymentSchedule from "./svg/payment-schedule.svg?raw";
import Banxup from "./svg/banxup.svg?raw";
import CashStackEuro from "./svg/cash-stack-euro.svg?raw";
import MoreVertical from "./svg/more-vertical.svg?raw";
import MoneyBagEuro from "./svg/money-bag-euro.svg?raw";
import PiggyBank from "./svg/piggy-bank.svg?raw";
import Shield from "./svg/shield.svg?raw";
import Users from "./svg/users.svg?raw";
import Chat from "./svg/chat.svg?raw";
import Download from "./svg/download.svg?raw";
import EuroCircle from "./svg/euro-circle.svg?raw";
import PiggyBankCoin from "./svg/piggy-bank-coin.svg?raw";
import Signature from "./svg/signature.svg?raw";
import Rocket from "./svg/rocket.svg?raw";
import CalendarCheck from "./svg/calendar-check.svg?raw";
import SelectionAdd from "./svg/selection-add.svg?raw";
import ArrowsLeftRight from "./svg/arrows-left-right.svg?raw";
import HandMoneyBag from "./svg/hand-money-bag.svg?raw";
import EditNote from "./svg/edit-note.svg?raw";
import Plus from "./svg/plus.svg?raw";
import Wallet from "./svg/wallet.svg?raw";
import CoinsTrend from "./svg/coins-trend.svg?raw";
import ChevronDown from "./svg/chevron-down.svg?raw";
import WalletAdd from "./svg/wallet-add.svg?raw";
import DonutChart from "./svg/donut-chart.svg?raw";
import HandsEuro from "./svg/hands-euro.svg?raw";
import Roadblock from "./svg/roadblock.svg?raw";
import CreditCard from "./svg/credit-card.svg?raw";
import HomeSettings from "./svg/home-settings.svg?raw";

const files = {
  "user-add": UserAdd,
  "file-euro": FileEuro,
  "calendar": Calendar,
  "shopping-cart": ShoppingCart,
  "edit": Edit,
  "file": File,
  "eye-off": EyeOff,
  "info": Info,
  "logout": Logout,
  "more-circle": MoreCircle,
  "bell": Bell,
  "home-euro": HomeEuro,
  "qr-code": QrCode,
  "external-link": ExternalLink,
  "search": Search,
  "account-sync": AccountSync,
  "user": User,
  "check-circle": CheckCircle,
  "hand-wave": HandWave,
  "file-euro-text": FileEuroText,
  "car": Car,
  "hand-check": HandCheck,
  "car-electric": CarElectric,
  "fingerprint": Fingerprint,
  "home": Home,
  "sync": Sync,
  "money-bag-pel": MoneyBagPel,
  "qr-code-scan": QrCodeScan,
  "file-rib": FileRib,
  "send": Send,
  "send-double": SendDouble,
  "eye": Eye,
  "phone-export": PhoneExport,
  "transfer-euro": TransferEuro,
  "carbo": Carbo,
  "backspace": Backspace,
  "home-eco": HomeEco,
  "folder": Folder,
  "globe-cursor": GlobeCursor,
  "phone": Phone,
  "settings": Settings,
  "payment-schedule": PaymentSchedule,
  "banxup": Banxup,
  "cash-stack-euro": CashStackEuro,
  "more-vertical": MoreVertical,
  "money-bag-euro": MoneyBagEuro,
  "piggy-bank": PiggyBank,
  "shield": Shield,
  "users": Users,
  "chat": Chat,
  "download": Download,
  "euro-circle": EuroCircle,
  "piggy-bank-coin": PiggyBankCoin,
  "signature": Signature,
  "rocket": Rocket,
  "calendar-check": CalendarCheck,
  "selection-add": SelectionAdd,
  "arrows-left-right": ArrowsLeftRight,
  "hand-money-bag": HandMoneyBag,
  "edit-note": EditNote,
  "plus": Plus,
  "wallet": Wallet,
  "coins-trend": CoinsTrend,
  "chevron-down": ChevronDown,
  "wallet-add": WalletAdd,
  "donut-chart": DonutChart,
  "hands-euro": HandsEuro,
  "roadblock": Roadblock,
  "credit-card": CreditCard,
  "home-settings": HomeSettings,
} as const;

export type AppIconName = keyof typeof files;
export const appIconNames = Object.keys(files) as AppIconName[];

const sources = Object.fromEntries(
  Object.entries(files).map(([name, source]) => [
    name,
    source.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, ""),
  ]),
) as Record<AppIconName, string>;

export interface AppIconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: AppIconName;
  size?: number;
  label?: string;
}

/** Pictogramme officiel de la planche « icones_app.pdf ». */
export function AppIcon({ name, size = 24, label, className, ...props }: AppIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      dangerouslySetInnerHTML={{ __html: sources[name] }}
      {...props}
    />
  );
}

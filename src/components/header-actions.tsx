import { CartIcon, HeartIcon, OrdersIcon, PrizeIcon, SparkIcon } from "@/components/icons";

const actions = [
  { label: "Колесо призов", icon: PrizeIcon },
  { label: "Заказы", icon: OrdersIcon },
  { label: "Избранное", icon: HeartIcon },
  { label: "Корзина", icon: CartIcon },
  { label: "Маркет AI", icon: SparkIcon },
] as const;

export function HeaderActions() {
  return (
    <nav aria-label="Главное меню" className="ml-auto flex items-center">
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <button
            key={action.label}
            type="button"
            className="flex h-12 w-11 flex-col items-center justify-center gap-0.5 text-muted lg:w-[76px]"
          >
            <Icon className="h-6 w-6" />
            <span className="hidden max-w-[76px] truncate text-center text-[12px] leading-none lg:block">
              {action.label}
            </span>
          </button>
        );
      })}
      <button type="button" className="ml-1 flex h-11 items-center rounded-[7px] bg-login px-3 text-base text-foreground lg:px-4">
        Войти
      </button>
    </nav>
  );
}

"use client";

import { CartIcon, HeartIcon, OrdersIcon, PrizeIcon, SparkIcon } from "@/components/icons";
import { useMarket } from "@/components/market-state";

const actions = [
  { label: "Колесо призов", icon: PrizeIcon },
  { label: "Заказы", icon: OrdersIcon },
  { label: "Избранное", icon: HeartIcon },
  { label: "Корзина", icon: CartIcon },
  { label: "Маркет AI", icon: SparkIcon },
] as const;

export function HeaderActions() {
  const { favoriteIds } = useMarket();

  return (
    <nav aria-label="Главное меню" className="flex w-full min-w-0 items-center overflow-x-auto lg:ml-auto lg:w-auto">
      {actions.map((action) => {
        const Icon = action.icon;
        const count = action.label === "Избранное" ? favoriteIds.length : 0;
        return (
          <button
            key={action.label}
            type="button"
            aria-label={count > 0 ? `${action.label}: ${count}` : action.label}
            className="relative flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-0.5 text-muted lg:h-12 lg:w-[72px]"
          >
            <Icon className="h-6 w-6" />
            {count > 0 ? (
              <span className="absolute top-0 right-1 grid h-4 min-w-4 place-items-center rounded-full bg-sale px-1 text-[10px] leading-none font-medium text-white lg:right-3">
                {count}
              </span>
            ) : null}
            <span className="hidden max-w-[76px] truncate text-center text-[12px] leading-none lg:block">
              {action.label}
            </span>
          </button>
        );
      })}
      <button type="button" className="ml-1 flex h-10 shrink-0 items-center rounded-[7px] bg-login px-3 text-sm text-foreground sm:h-11 sm:text-base lg:px-4">
        Войти
      </button>
    </nav>
  );
}

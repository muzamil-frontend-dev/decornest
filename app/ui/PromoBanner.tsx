"use client";

import { TruckIcon, ShieldCheckIcon, CreditCardIcon, ClockIcon } from "@heroicons/react/24/outline";

const promos = [
  {
    icon: TruckIcon,
    title: "Free Shipping",
    description: "On orders over $299"
  },
  {
    icon: ShieldCheckIcon,
    title: "Secure Payment",
    description: "100% secure transactions"
  },
  {
    icon: CreditCardIcon,
    title: "Easy Returns",
    description: "30-day return policy"
  },
  {
    icon: ClockIcon,
    title: "24/7 Support",
    description: "Dedicated customer service"
  }
];

export default function PromoBanner() {
  return (
    <section className="py-12 bg-white border-y">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {promos.map((promo, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="flex-shrink-0">
                <promo.icon className="h-12 w-12 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">{promo.title}</h3>
                <p className="text-gray-600 text-sm">{promo.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

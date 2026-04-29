/** Host-plugin contribution for restaurant-delivery-core.
 *
 *  Outlets, menus, KOTs, food orders, prep-time, packaging, complaints.
 *
 *  STATUS: scaffold-only. Resources declared; actions/events/jobs/
 *  workflows TODO. Reference implementation lives in
 *  gutu-plugin-entitlements-core. */

import type { HostPlugin } from "@gutu-host/plugin-contract";
import { migrate } from "./db/migrate";
import { restaurantDeliveryCoreRoutes } from "./routes/restaurant-delivery-core";

export const hostPlugin: HostPlugin = {
  id: "restaurant-delivery-core",
  version: "1.0.0",
  manifest: {
    label: "Restaurant Delivery",
    description: "Outlets, menus, KOTs, food orders, prep-time, packaging, complaints.",
    icon: "Utensils",
    vendor: "gutu",
    permissions: ["db.read", "db.write", "audit.write"],
  },
  dependsOn: ["auth-core"],
  resources: [
      "restaurants.restaurants",
      "restaurants.outlets",
      "restaurants.menus",
      "restaurants.menu-items",
      "restaurants.modifier-groups",
      "restaurants.kitchen-tickets",
      "restaurants.food-orders",
      "restaurants.prep-time-rules",
      "restaurants.packaging-rules",
      "restaurants.complaints"
  ],
  migrate,
  routes: [
    { mountPath: "/restaurant-delivery", router: restaurantDeliveryCoreRoutes },
  ],
  health: async () => ({ ok: true }),
};

export * from "./lib";

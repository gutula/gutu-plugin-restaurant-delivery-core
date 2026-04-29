/** restaurant-delivery-core REST API — placeholder.
 *
 *  TODO: implement routes for the actions listed in
 *  docs/internet-products/01-todo.md §1.x for this plugin. */

import { Hono, requireAuth } from "@gutu-host";

export const restaurantDeliveryCoreRoutes = new Hono();
restaurantDeliveryCoreRoutes.use("*", requireAuth);

restaurantDeliveryCoreRoutes.get("/", (c) => c.json({
  plugin: "restaurant-delivery-core",
  status: "scaffold",
  resources: ["restaurants.restaurants","restaurants.outlets","restaurants.menus","restaurants.menu-items","restaurants.modifier-groups","restaurants.kitchen-tickets","restaurants.food-orders","restaurants.prep-time-rules","restaurants.packaging-rules","restaurants.complaints"],
}));

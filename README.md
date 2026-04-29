# Restaurant Delivery

Outlets, menus, KOTs, food orders, prep-time, packaging, complaints.

**Status**: scaffold-only. Resources are declared and the plugin loads
into HOST_PLUGINS, but actions/events/jobs/workflows are TODOs. See
[docs/internet-products/01-todo.md](../../docs/internet-products/01-todo.md)
for per-plugin acceptance criteria.

## Resources

- `restaurants.restaurants`
- `restaurants.outlets`
- `restaurants.menus`
- `restaurants.menu-items`
- `restaurants.modifier-groups`
- `restaurants.kitchen-tickets`
- `restaurants.food-orders`
- `restaurants.prep-time-rules`
- `restaurants.packaging-rules`
- `restaurants.complaints`

## Hard dependencies

- `auth-core`

## Author guide

Use `gutu-plugin-entitlements-core` as the canonical reference. Mirror
its structure: actions/, events/, jobs/, services/, tests/. Every action
returns `CommandResult<T>`; every state change emits a domain event via
`recordAudit`.

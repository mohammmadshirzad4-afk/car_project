# AutoHub Motors

AutoHub Motors is a React and Vite vehicle showroom demo. Public inventory and
admin changes run locally in the browser; no live listings, customer data, or
server operations are connected.

## Run locally

```sh
npm install
npm run dev
```

Use `npm run build` to create the production bundle and `npm run lint` to run
Oxlint.

## Project structure

- `src/components/common/` contains shared UI elements.
- `src/components/layout/` contains the public navigation, footer, and container.
- `src/components/vehicles/` contains vehicle cards, grids, filters, and gallery.
- `src/context/`, `src/hooks/`, and `src/services/` manage the local vehicle
  inventory.
- `src/data/` contains demo vehicles, showroom details, and testimonials.
- `src/layouts/` contains public and admin shells.
- `src/routes/` defines public and admin routes.
- `src/utils/` contains price formatting and vehicle filtering helpers.
- `src/App.jsx` currently contains the public and admin page implementations
  and connects them to the shared route, layout, and data modules.

The demo inventory is persisted under the `autohub-cars` key in browser
`localStorage`.

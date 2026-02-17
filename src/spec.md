# Specification

## Summary
**Goal:** Build a responsive MVP grocery delivery web app called “LOCAL BOYS” where users can browse a catalog, manage a cart, and place delivery orders that are saved and viewable later, with Internet Identity sign-in for order association.

**Planned changes:**
- Create catalog browsing UI with search by name and category filter derived from catalog data.
- Add screens and navigation: Catalog, (optional) Product details, Cart, Checkout (delivery details form), and Orders (order history).
- Implement cart functionality: add/remove items, change quantities, show line totals and overall total.
- Integrate Internet Identity: allow browsing without sign-in; require sign-in to place an order; show user-specific order history.
- Implement a Motoko backend grocery catalog model with query methods to list items and fetch item details.
- Implement Motoko backend order creation and per-user order history persistence (by caller principal), including totals, delivery address, and timestamps.
- Apply a consistent warm/earth-tone visual theme across pages (avoid blue/purple).
- Add generated static brand assets (logo + hero banner) and display them in the header and Catalog/landing area.

**User-visible outcome:** Users can browse and filter groceries, add items to a cart, enter delivery details at checkout, sign in to place an order, and later view their saved order history.

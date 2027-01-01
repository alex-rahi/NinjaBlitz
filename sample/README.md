# Native-service boundary example

This dependency-free Node.js model demonstrates how an optional ad presenter can be isolated from gameplay. It uses injected mock functions instead of real native SDKs.

- An event must occur at game over.
- A repeated event for the most recent break or a concurrent request is suppressed.
- A verified entitlement provided by the native layer prevents presentation.
- Failures return a non-blocking status.

In a production iOS implementation, the native bridge must validate messages, control ad eligibility/cadence, and query StoreKit for actual entitlements. The model intentionally does not implement payment, tracking, a live ad SDK, or durable event deduplication across launches.

Run from the root: `npm run demo` and `npm test`.

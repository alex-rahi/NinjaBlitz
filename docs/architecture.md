# Architecture

## Application boundary

Ninja Blitz combines a bundled HTML5 Canvas game with an iOS shell. The canvas is responsible for rendering, input, gameplay loops, hazards, and score handling. A SwiftUI application hosts the web content through WKWebView. The native layer owns platform integrations that cannot be trusted to ordinary browser storage.

| Layer | Responsibility |
| --- | --- |
| HTML5 / JavaScript | Game state, canvas rendering, controls and local scores |
| Swift / SwiftUI / WebKit | Host the bundled game and manage native app lifecycle |
| Native message bridge | Exchange game events and results with native services |
| Unity Ads | Interstitial availability and presentation |
| StoreKit 2 | Product metadata, transaction verification, entitlement and restore |
| Xcode / SPM | Build configuration, SDK dependency resolution and packaging |

## Critical flows

### Game launch and persistence

1. The native host loads the bundled HTML resource locally.
2. JavaScript initializes gameplay and reads the saved high score.
3. Player input updates simulation state; Canvas renders the frame.
4. On completion, the game updates the local score. Local scores are not purchase evidence.

### Monetization boundaries

- The web layer can request an interstitial during a gameplay break.
- The native layer checks eligibility and ad availability before presenting.
- A missing SDK, unavailable ad or network failure must not block the next run.
- StoreKit's verified transaction, rather than a web flag, is the authority for Remove Ads.
- A restore request rechecks store entitlements; it must not initiate a second purchase.

### Build and distribution

Debug, TestFlight and Release are separate Xcode configurations. Development/test advertising should be isolated from production releases. App signing credentials and provisioning profiles stay outside the public-facing portfolio.

## Design tradeoffs

A bundled web engine allows rapid iteration and offline core gameplay. The native wrapper provides direct access to iOS purchasing and advertising services but introduces a bridge boundary that requires validation and lifecycle handling. Keeping platform calls outside the game loop limits the impact of service outages.

The app's actual production configuration and privacy declarations are maintained separately. This document describes architecture, not a certification of every released build.

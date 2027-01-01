# Ninja Blitz: Tower Climb

**Mobile game engineering portfolio | SLKR Studios · SLKR Entertainment LLC**

Ninja Blitz is a portrait-oriented arcade game for iOS. Players ascend an endless tower, time jumps, avoid hazards, and pursue a higher personal score.

[View on the App Store](https://apps.apple.com/us/app/id6836382395)

## Engineering highlights

- **Game engine:** HTML5 Canvas, JavaScript, procedural gameplay, collision detection, responsive touch input and local high-score persistence.
- **Native integration:** Swift and SwiftUI with a WKWebView that loads bundled game resources, enabling gameplay without a remote web server.
- **Monetization:** Unity Ads interstitial integration and StoreKit 2 non-consumable Remove Ads purchase, with verified native entitlements and purchase restoration.
- **Release engineering:** Xcode build configurations, Swift Package Manager, TestFlight, code signing, App Store Connect distribution and privacy-review preparation.
- **Resilience:** Native service failures should not interrupt the core offline gameplay experience.

## Architecture

```mermaid
flowchart LR
    P[Player] --> W[SwiftUI / WKWebView]
    W --> G[Bundled HTML5 Canvas game]
    G --> L[Local score storage]
    G <-->|Native message bridge| B[Swift bridge]
    B --> A[Unity Ads SDK]
    B --> S[StoreKit 2]
    S --> E[Verified purchase entitlement]
    E --> B
    X[Xcode] --> T[TestFlight]
    T --> C[App Store Connect]
```

## Repository guide

| Path | Purpose |
| --- | --- |
| [docs/architecture.md](docs/architecture.md) | Application boundaries, native services and failure handling |
| [docs/release-checklist.md](docs/release-checklist.md) | Build, QA, privacy and distribution checklist |
| [sample/](sample/) | Standalone, dependency-free example of a game-to-native service boundary |
| [tests/](tests/) | Automated tests for the sample |
| [.github/workflows/ci.yml](.github/workflows/ci.yml) | CI for this portfolio's sample and tests |

### Run the sample

Requires Node.js 22 or newer. No external packages or credentials are needed.

```bash
npm test
npm run demo
```

The example is a sanitized reference implementation, not the actual production game or a claim that the released app uses this exact JavaScript module. The CI workflow validates the portfolio sample; it does not sign, archive or submit the production iOS app.

## About

Developed and published by Alex Rahi under SLKR Entertainment LLC. This repository showcases technical decisions and mobile release engineering. The production source, signing assets, service identifiers and private configuration are intentionally excluded.

Copyright © SLKR Entertainment LLC. No open-source license is granted for the production game.

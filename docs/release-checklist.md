# Mobile release checklist

This is a portfolio runbook and suggested validation plan. It is not a record that every check has passed for the released app.

## 1. Build preparation

- [ ] Confirm the version and increment the build number.
- [ ] Resolve pinned Swift Package Manager dependencies.
- [ ] Check the bundled HTML resource, app icons and deployment target.
- [ ] Verify Debug/TestFlight test advertising and Release production settings.
- [ ] Run the portfolio tests and native build checks.
- [ ] Keep signing certificates and credentials out of Git.

## 2. Device and regression testing

- [ ] Test supported iPhone and iPad layouts, portrait safe areas and touch input.
- [ ] Validate jumping, collisions, game over, restart and high-score persistence.
- [ ] Check app background/foreground transitions and interruption handling.
- [ ] Exercise offline gameplay and SDK/network errors.
- [ ] Verify ads appear only at intended break points and do not block restart.
- [ ] Test purchase success, cancellation, pending and restoration in the appropriate StoreKit environment.
- [ ] Confirm verified Remove Ads entitlements suppress ad requests.

## 3. Privacy and review

- [ ] Audit SDK versions and data practices for the build being submitted.
- [ ] Reconcile App Store privacy answers, privacy manifest, tracking behavior and consent prompts.
- [ ] Verify store metadata, screenshots, support/privacy links and purchase review information.
- [ ] Document any review findings and corrective changes.

## 4. Distribution

- [ ] Archive the Release configuration in Xcode with authorized signing.
- [ ] Validate and upload the archive to App Store Connect.
- [ ] Complete internal/external TestFlight checks as appropriate.
- [ ] Select the intended build and submit it for App Review.
- [ ] After release, monitor App Store feedback, crash reports and purchase/advertising regressions.
- [ ] Record the release version and changes.

## Rollback approach

App Store binaries already installed on devices cannot be recalled by a Git revert. If a defect is discovered, pause a staged rollout when available, correct it in a new build, and submit the replacement through Apple's review process.

# Changelog

All notable changes to Motionary will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Spring physics animations (`spring`, `springFade`, `springScale`, `springSlide`)
- Inertia-based animations (`inertia`, `inertiaScroll`, `inertiaSwipe`)
- Snap-to-point animations (`snap`, `snapX`, `snapY`)
- Motion path animations following SVG paths (`motionPath`, `circularPath`, `figureEightPath`, `wavePath`)
- Plugin system with lifecycle hooks (`registerPlugin`, `debugPlugin`, `performancePlugin`)
- Gesture recognition for touch interfaces (`gesture`, `swipe`, tap, double-tap, pan, long-press)
- Timeline composition with fluent API (`timeline().to().wait().from()`)
- TypeScript type declarations

### Changed
- Improved bundle size optimization
- Enhanced tree-shaking support for modular imports

### Fixed
- CI/CD pipeline now properly installs webpack-cli

## [1.0.0] - 2024

### Added
- Core animation engine using Web Animations API (WAAPI)
- Effects: fade, slide, scale, rotate, blur, and more
- Triggers: load, hover, click, focus, intersection, scroll, resize, keyboard
- Composition: sequence, parallel, stagger, chain, group
- Components: button, card, input presets
- Accessibility support with `prefers-reduced-motion`
- Registry for custom effects and triggers
- Modular ES module exports for tree-shaking
- CDN support via jsDelivr and unpkg
- MIT License
- Comprehensive documentation
- GitHub Actions CI/CD
- Issue templates and PR template
- Code of Conduct
- Contributing guidelines

---

## Version Guidelines

### MAJOR (breaking changes)
- Removing public APIs
- Changing default behavior that breaks existing code
- Requiring new configuration

### MINOR (new features, backwards compatible)
- Adding new effects, triggers, or components
- Adding new public methods (non-breaking)
- Performance improvements

### PATCH (bug fixes)
- Fixing bugs
- Documentation updates
- Internal refactoring

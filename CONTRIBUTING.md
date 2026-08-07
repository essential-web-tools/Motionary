# Contributing to Motionary

Thank you for your interest in contributing to Motionary! This document provides guidelines and instructions for contributing.

## Code of Conduct

Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md) to maintain a welcoming and inclusive community.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/motionary.git`
3. Install dependencies: `npm install`
4. Create a branch: `git checkout -b feature/your-feature-name`

## Development

```bash
# Run development server
npm run dev

# Run tests
npm test

# Build the library
npm run build

# Run linting
npm run lint
```

## Project Structure

```
src/
├── core/          # Core animation engine
├── effects/       # Animation effects
├── triggers/      # Animation triggers
├── composition/   # Timeline, sequence, parallel, stagger
├── physics/       # Physics-based animations (spring, inertia, snap, motionPath)
├── plugins/       # Plugin system
├── gestures/      # Touch/gesture recognition
├── components/    # Higher-level components
├── easings/       # Easing functions
└── utils/         # Utility functions
```

## Making Changes

### Bug Fixes

1. Create a test case that demonstrates the bug
2. Fix the bug
3. Ensure all tests pass
4. Submit a pull request

### New Features

1. Open an issue discussing the feature
2. Once approved, create a branch
3. Implement the feature with tests
4. Update documentation
5. Submit a pull request

### Code Style

- Use ES Modules
- Follow existing code patterns
- Add JSDoc comments for public APIs
- Keep modules focused and small
- Avoid unnecessary dependencies

## Pull Request Process

1. Update documentation as needed
2. Add tests for new functionality
3. Ensure all tests pass
4. Update CHANGELOG.md if applicable
5. Request review from maintainers

## Testing

We use Jest for unit testing. Tests should cover:

- Normal operation
- Edge cases
- Error conditions
- Browser compatibility where relevant

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch
```

## Documentation

- Update README.md for user-facing changes
- Add inline JSDoc comments for public APIs
- Create examples in the examples/ directory
- Update docs/ for detailed documentation

## Release Process

Releases are managed by maintainers. The process includes:

1. Update version in package.json
2. Update CHANGELOG.md
3. Create git tag
4. Publish to npm
5. Create GitHub release

## Questions?

Open an issue for questions or discussions about contributions.

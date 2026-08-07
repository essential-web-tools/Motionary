name: Bug Report
description: File a bug report
labels: [bug]
body:
  - type: markdown
    attributes:
      value: |
        Thanks for taking the time to fill out this bug report!
  - type: input
    id: version
    attributes:
      label: Motionary Version
      description: What version of Motionary are you using?
      placeholder: e.g., 1.0.0
    validations:
      required: true
  - type: input
    id: browser
    attributes:
      label: Browser
      description: Which browser and version are you using?
      placeholder: e.g., Chrome 120, Firefox 121
    validations:
      required: false
  - type: textarea
    id: description
    attributes:
      label: Bug Description
      description: Clearly describe what happened and what you expected to happen
    validations:
      required: true
  - type: textarea
    id: reproduction
    attributes:
      label: Steps to Reproduce
      description: Provide code snippets or steps to reproduce the issue
      render: javascript
    validations:
      required: true
  - type: input
    id: demo
    attributes:
      label: Live Demo (Optional)
      description: Link to CodeSandbox, StackBlitz, or GitHub repository
      placeholder: https://codesandbox.io/...

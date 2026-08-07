name: Feature Request
description: Suggest an idea for Motionary
labels: [enhancement]
body:
  - type: markdown
    attributes:
      value: |
        Thanks for suggesting a feature! Please provide as much detail as possible.
  - type: textarea
    id: problem
    attributes:
      label: Problem Statement
      description: What problem are you trying to solve?
    validations:
      required: true
  - type: textarea
    id: solution
    attributes:
      label: Proposed Solution
      description: Describe how you'd like this to work
    validations:
      required: true
  - type: textarea
    id: examples
    attributes:
      label: Code Examples
      description: Show example code of how this feature would be used
      render: javascript
    validations:
      required: false
  - type: dropdown
    id: importance
    attributes:
      label: Importance
      options:
        - Nice to have
        - Would be great
        - Critical for my use case
    validations:
      required: true

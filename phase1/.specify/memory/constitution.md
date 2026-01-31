<!--
Sync Impact Report:
- Version change: 1.0.0 → 1.0.0 (initial constitution)
- Added sections: All principles and sections for Todo App constitution
- Templates requiring updates: N/A (initial creation)
- Follow-up TODOs: None
-->
# Todo App Constitution

## Core Principles

### I. Spec-Driven Development (NON-NEGOTIABLE)
All development follows the Spec-Kit Plus workflow: Write specifications → Generate implementation plan → Break plan into tasks → Implement via Qwen Code. No manual coding allowed without proper specification first. This ensures clear requirements, testable features, and maintainable code.

### II. Console Interface
The application exposes functionality via a command-line interface. Commands must be intuitive and well-documented. Input/output follows text-based protocol: commands and arguments via stdin/args → stdout, errors → stderr. Support both human-readable and structured formats where appropriate.

### III. Test-First (NON-NEGOTIABLE)
TDD mandatory: Tests written → User approved → Tests fail → Then implement; Red-Green-Refactor cycle strictly enforced. Every feature must have corresponding tests before implementation. Unit tests for all functions, integration tests for CLI commands.

### IV. In-Memory Storage
All tasks stored in memory using Python data structures (lists, dicts). No external databases or file persistence. This simplifies the initial implementation while maintaining data integrity during runtime. Performance considerations for memory usage must be addressed.

### V. Clean Code Principles
Follow clean code principles: proper naming conventions, clear folder structure, modular functions, and well-documented code. Each function should have a single responsibility. Code must be readable and maintainable by other developers.

### VI. Python 3.13+ Compatibility
All code must be compatible with Python 3.13+ and leverage modern Python features where appropriate. Use type hints for all function signatures. Follow PEP 8 style guidelines and use tools like mypy for type checking.

## Additional Constraints

Technology stack requirements:
- UV package manager for dependency management
- Python 3.13+ as the runtime environment
- Qwen Code for implementation assistance
- Spec-Kit Plus for development workflow

Performance standards:
- CLI commands should execute in under 100ms for typical operations
- Memory usage should remain minimal for up to 1000 tasks
- Application startup time should be under 1 second

## Development Workflow

Code review requirements:
- All PRs must include specification alignment verification
- At least one other developer must approve changes
- All tests must pass before merging

Quality gates:
- 100% test coverage for core functionality
- Code must pass linting and type checking
- Specifications must be updated when features change

## Governance

This constitution supersedes all other development practices. Amendments require documentation in the form of an Architectural Decision Record (ADR), approval from project maintainers, and a migration plan if applicable. All PRs/reviews must verify compliance with these principles. Complexity must be justified with clear benefits to the project.

**Version**: 1.0.0 | **Ratified**: 2025-01-01 | **Last Amended**: 2025-12-28

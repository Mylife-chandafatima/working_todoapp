# Tasks: Todo App CLI

**Feature**: Todo App CLI | **Branch**: 001-todo-app | **Date**: 2025-12-28
**Input**: Feature spec, implementation plan, data model, API contracts, research

## Summary

Implementation of a Python 3.13+ CLI todo application with in-memory storage supporting basic CRUD operations and status management. The application follows a modular architecture with separate components for models, services, and CLI interface.

## Phase 1: Setup Tasks

- [X] T001 Create project structure with src/, tests/, and docs directories
- [X] T002 Initialize Python project with proper configuration files
- [X] T003 Set up pytest configuration for testing framework
- [X] T004 Create initial requirements.txt with project dependencies (if any)

## Phase 2: Foundational Tasks

- [X] T005 [P] Create Task model in src/models/task.py with id, title, description, status attributes
- [X] T006 [P] Create TaskService in src/services/task_service.py with in-memory storage
- [X] T007 [P] Create CLI interface in src/cli/main.py using argparse
- [X] T008 [P] Create utility functions in src/lib/utils.py if needed
- [X] T009 [P] Create initial test files for unit testing

## Phase 3: [US1] Add New Task (Priority: P1)

**Story Goal**: As a user, I want to add new tasks to my todo list so that I can keep track of things I need to do.

**Independent Test Criteria**: User can run the `add` command with a title and description, and see a success message with a unique task ID assigned.

**Tasks**:

- [X] T010 [US1] Implement Task class with id, title, description, and status attributes in src/models/task.py
- [X] T011 [US1] Implement validation to ensure title is not empty in src/models/task.py
- [X] T012 [US1] Implement add_task method in TaskService to store tasks in memory in src/services/task_service.py
- [X] T013 [US1] Implement unique ID assignment for new tasks in src/services/task_service.py
- [X] T014 [US1] Implement add command in CLI interface to handle add "title" ["description"] in src/cli/main.py
- [X] T015 [US1] Implement success response format "Task added successfully with ID: {id}" in src/cli/main.py
- [X] T016 [US1] Implement error handling for empty title "Error: Title cannot be empty" in src/cli/main.py
- [X] T017 [US1] Write unit tests for Task model validation in tests/unit/test_task.py
- [X] T018 [US1] Write unit tests for add_task functionality in tests/unit/test_task_service.py
- [X] T019 [US1] Write unit tests for CLI add command in tests/unit/test_cli.py

## Phase 4: [US2] View All Tasks (Priority: P2)

**Story Goal**: As a user, I want to view all my tasks so that I can see what I need to do and their current status.

**Independent Test Criteria**: User can run the `view` command and see a list of all tasks with their ID, title, description, and status.

**Tasks**:

- [X] T020 [US2] Implement get_all_tasks method in TaskService to retrieve all tasks in src/services/task_service.py
- [X] T021 [US2] Implement view command in CLI interface to display all tasks in src/cli/main.py
- [X] T022 [US2] Format output as a table with ID, title, description, and status in src/cli/main.py
- [X] T023 [US2] Handle case when no tasks exist with message "No tasks found" in src/cli/main.py
- [X] T024 [US2] Write unit tests for get_all_tasks functionality in tests/unit/test_task_service.py
- [X] T025 [US2] Write unit tests for CLI view command in tests/unit/test_cli.py

## Phase 5: [US3] Update Task Details (Priority: P3)

**Story Goal**: As a user, I want to update my tasks so that I can modify titles or descriptions as needed.

**Independent Test Criteria**: User can run the `update` command with a task ID and new details, and see the task updated successfully.

**Tasks**:

- [X] T026 [US3] Implement update_task method in TaskService to modify task details in src/services/task_service.py
- [X] T027 [US3] Implement logic to find task by ID in src/services/task_service.py
- [X] T028 [US3] Implement validation for updated title (not empty if provided) in src/services/task_service.py
- [X] T029 [US3] Implement update command in CLI interface to handle update <id> ["title"] ["description"] in src/cli/main.py
- [X] T030 [US3] Implement success response "Task {id} updated successfully" in src/cli/main.py
- [X] T031 [US3] Implement error handling for non-existent task ID "Error: Task with ID {id} not found" in src/cli/main.py
- [X] T032 [US3] Write unit tests for update_task functionality in tests/unit/test_task_service.py
- [X] T033 [US3] Write unit tests for CLI update command in tests/unit/test_cli.py

## Phase 6: [US4] Delete Task (Priority: P4)

**Story Goal**: As a user, I want to delete tasks that I no longer need so that my todo list stays organized.

**Independent Test Criteria**: User can run the `delete` command with a task ID and see the task removed successfully.

**Tasks**:

- [X] T034 [US4] Implement delete_task method in TaskService to remove tasks from memory in src/services/task_service.py
- [X] T035 [US4] Implement logic to locate task by ID in src/services/task_service.py
- [X] T036 [US4] Implement delete command in CLI interface to handle delete <id> in src/cli/main.py
- [X] T037 [US4] Implement success response "Task {id} deleted successfully" in src/cli/main.py
- [X] T038 [US4] Implement error handling for non-existent task ID "Error: Task with ID {id} not found" in src/cli/main.py
- [X] T039 [US4] Write unit tests for delete_task functionality in tests/unit/test_task_service.py
- [X] T040 [US4] Write unit tests for CLI delete command in tests/unit/test_cli.py

## Phase 7: [US5] Mark Task Complete/Incomplete (Priority: P5)

**Story Goal**: As a user, I want to mark tasks as complete or incomplete so that I can track my progress.

**Independent Test Criteria**: User can run the `complete` or `incomplete` command with a task ID and see the task status updated.

**Tasks**:

- [X] T041 [US5] Implement mark_task_complete method in TaskService to change status to Complete in src/services/task_service.py
- [X] T042 [US5] Implement mark_task_incomplete method in TaskService to change status to Pending in src/services/task_service.py
- [X] T043 [US5] Implement validation to ensure status is either "Pending" or "Complete" in src/services/task_service.py
- [X] T044 [US5] Implement complete command in CLI interface to handle complete <id> in src/cli/main.py
- [X] T045 [US5] Implement incomplete command in CLI interface to handle incomplete <id> in src/cli/main.py
- [X] T046 [US5] Implement success responses "Task {id} marked as complete/incomplete" in src/cli/main.py
- [X] T047 [US5] Implement error handling for non-existent task ID "Error: Task with ID {id} not found" in src/cli/main.py
- [X] T048 [US5] Write unit tests for mark_task_complete/incomplete functionality in tests/unit/test_task_service.py
- [X] T049 [US5] Write unit tests for CLI complete/incomplete commands in tests/unit/test_cli.py

## Phase 8: Polish & Cross-Cutting Concerns

- [X] T050 Implement consistent error handling across all commands
- [X] T051 Add type hints to all functions and methods for Python 3.13+ compatibility
- [X] T052 Create README.md with setup and usage instructions
- [X] T053 Add command-line help text for all commands
- [X] T054 Perform integration testing between all components
- [X] T055 Optimize for performance with up to 1000 tasks in memory
- [X] T056 Document the API contracts in the README
- [X] T057 Run all tests to ensure functionality before delivery

## Dependencies

```
US1 (Add Task)
    |
    |--- US2 (View Tasks) depends on US1 - need tasks to exist before viewing them
    |--- US3 (Update Task) depends on US1 - need tasks to exist before updating them
    |--- US4 (Delete Task) depends on US1 - need tasks to exist before deleting them
    |--- US5 (Mark Complete/Incomplete) depends on US1 - need tasks to exist before marking them
```

**User Story Completion Order**: US1 → (US2, US3, US4, US5 can be done in parallel after US1)

## Parallel Execution Examples

- Tasks T005-T008 (foundational components) can be developed in parallel by different developers
- Each user story phase can be developed independently after foundational tasks are complete
- Unit tests (T017-T019, T024-T025, etc.) can be developed in parallel with their corresponding implementation tasks

## Implementation Strategy

1. **MVP Scope**: Implement US1 (Add Task) as the minimum viable product
2. **Incremental Delivery**: Add one user story at a time, ensuring each is fully functional before proceeding
3. **Test-First Approach**: Write tests before implementation as per constitutional requirements
4. **Clean Code**: Follow clean code principles with proper naming and modular functions
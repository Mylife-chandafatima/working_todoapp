# Todo App CLI

A simple command-line interface todo application built with Python 3.13+.

## Features

- Add new tasks with titles and descriptions
- View all tasks with their status
- Update existing tasks
- Delete tasks
- Mark tasks as complete or incomplete
- Persistent storage using JSON files

## Requirements

- Python 3.13 or higher

## Installation

1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies (if any):
   ```bash
   pip install -r requirements.txt
   ```

## Usage

### Add a Task

```bash
python -m src.cli.main add "Task Title" "Task Description"
```

Example:
```bash
python -m src.cli.main add "Buy groceries" "Milk, bread, eggs"
# Output: Task added successfully with ID: 1
```

### View All Tasks

```bash
python -m src.cli.main view
```

Example:
```bash
python -m src.cli.main view
# Output:
# ID   | Title                | Description                   | Status
# ----------------------------------------------------------------------
# 1    | Buy groceries        | Milk, bread, eggs             | Pending
# 2    | Walk the dog         | Evening routine               | Complete
```

### Update a Task

```bash
python -m src.cli.main update <id> --title "New Title" --description "New Description"
```

Example:
```bash
python -m src.cli.main update 1 --title "Updated Title" --description "Updated Description"
# Output: Task 1 updated successfully
```

### Delete a Task

```bash
python -m src.cli.main delete <id>
```

Example:
```bash
python -m src.cli.main delete 1
# Output: Task 1 deleted successfully
```

### Mark Task as Complete

```bash
python -m src.cli.main complete <id>
```

Example:
```bash
python -m src.cli.main complete 1
# Output: Task 1 marked as complete
```

### Mark Task as Incomplete

```bash
python -m src.cli.main incomplete <id>
```

Example:
```bash
python -m src.cli.main incomplete 1
# Output: Task 1 marked as incomplete
```

## Storage

Tasks are stored persistently in a `tasks.json` file in the current working directory. This allows tasks to persist between application runs.

## API Contracts

The application provides the following CLI commands:

- `add "title" ["description"]` - Add a new task
- `view` - View all tasks
- `update <id> --title "new title" --description "new description"` - Update a task
- `delete <id>` - Delete a task
- `complete <id>` - Mark a task as complete
- `incomplete <id>` - Mark a task as incomplete

## Architecture

The application follows a modular architecture:

- `src/models/task.py` - Task model definition
- `src/services/task_service.py` - Task business logic with persistent storage
- `src/cli/main.py` - CLI interface using argparse
- `src/lib/utils.py` - Utility functions

## Testing

To run the tests:

```bash
pytest
```

Or run specific tests:

```bash
pytest tests/unit/
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run the test suite
6. Submit a pull request
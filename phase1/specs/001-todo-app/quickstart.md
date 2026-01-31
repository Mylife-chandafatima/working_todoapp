# Quickstart Guide: Todo App CLI

## Overview
This guide provides a quick introduction to setting up and using the Python 3.13+ CLI todo application.

## Prerequisites
- Python 3.13 or higher
- Basic command-line knowledge

## Setup
1. Clone or download the project
2. Navigate to the project directory
3. Ensure Python 3.13+ is installed: `python --version`
4. Install dependencies (if any): `pip install -r requirements.txt` (if applicable)

## Usage
The application provides several commands for managing your todo tasks:

### Add a Task
```bash
python -m src.cli.main add "Task Title" "Task Description"
```
Example:
```bash
python -m src.cli.main add "Buy groceries" "Milk, bread, eggs"
```

### View All Tasks
```bash
python -m src.cli.main view
```

### Update a Task
```bash
python -m src.cli.main update <task_id> ["New Title"] ["New Description"]
```
Example:
```bash
python -m src.cli.main update 1 "Updated Title" "Updated Description"
```

### Delete a Task
```bash
python -m src.cli.main delete <task_id>
```
Example:
```bash
python -m src.cli.main delete 1
```

### Mark Task as Complete
```bash
python -m src.cli.main complete <task_id>
```
Example:
```bash
python -m src.cli.main complete 1
```

### Mark Task as Incomplete
```bash
python -m src.cli.main incomplete <task_id>
```
Example:
```bash
python -m src.cli.main incomplete 1
```

## Example Workflow
1. Add a task:
   ```bash
   python -m src.cli.main add "Complete project" "Finish the todo app implementation"
   # Output: Task added successfully with ID: 1
   ```

2. View all tasks:
   ```bash
   python -m src.cli.main view
   # Output: Table showing all tasks with ID, title, description, and status
   ```

3. Mark a task as complete:
   ```bash
   python -m src.cli.main complete 1
   # Output: Task 1 marked as complete
   ```

## Troubleshooting
- If you get a "command not found" error, ensure you're running the command from the project root directory
- If you encounter import errors, verify that you're using Python 3.13+
- For any other issues, check that all required dependencies are installed
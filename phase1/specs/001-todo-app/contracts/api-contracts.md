# API Contracts: Todo App CLI

## Overview
This document defines the API contracts for the in-memory Python console todo application. Since this is a CLI application, the "API" consists of command-line interfaces and their expected inputs/outputs.

## Command: Add Task
### Interface
```
add "title" ["description"]
```

### Parameters
- **title** (string, required): The title of the task to add
- **description** (string, optional): The description of the task to add

### Request Format
- Command: `add`
- Arguments: Title as first argument (quoted if containing spaces), optional description as second argument (quoted if containing spaces)

### Response Format
- Success: `Task added successfully with ID: {id}`
- Error: `Error: Title cannot be empty` (if title is empty)

### Example
```
add "Buy groceries" "Milk, bread, eggs"
# Output: Task added successfully with ID: 1
```

## Command: View Tasks
### Interface
```
view
```

### Parameters
- None

### Request Format
- Command: `view`

### Response Format
- Success: 
  ```
  ID  | Title             | Description        | Status
  ----|-------------------|--------------------|--------
  1   | Buy groceries     | Milk, bread, eggs  | Pending
  2   | Walk the dog      | Evening routine    | Complete
  ```
- Error: `No tasks found` (if no tasks exist)

### Example
```
view
# Output: Table of all tasks with ID, title, description, and status
```

## Command: Update Task
### Interface
```
update <id> ["title"] ["description"]
```

### Parameters
- **id** (int, required): The ID of the task to update
- **title** (string, optional): The new title for the task
- **description** (string, optional): The new description for the task

### Request Format
- Command: `update`
- Arguments: Task ID as first argument, optional new title as second argument, optional new description as third argument

### Response Format
- Success: `Task {id} updated successfully`
- Error: `Error: Task with ID {id} not found` (if task ID doesn't exist)

### Example
```
update 1 "New title" "New description"
# Output: Task 1 updated successfully
```

## Command: Delete Task
### Interface
```
delete <id>
```

### Parameters
- **id** (int, required): The ID of the task to delete

### Request Format
- Command: `delete`
- Arguments: Task ID as first argument

### Response Format
- Success: `Task {id} deleted successfully`
- Error: `Error: Task with ID {id} not found` (if task ID doesn't exist)

### Example
```
delete 1
# Output: Task 1 deleted successfully
```

## Command: Mark Complete
### Interface
```
complete <id>
```

### Parameters
- **id** (int, required): The ID of the task to mark as complete

### Request Format
- Command: `complete`
- Arguments: Task ID as first argument

### Response Format
- Success: `Task {id} marked as complete`
- Error: `Error: Task with ID {id} not found` (if task ID doesn't exist)

### Example
```
complete 1
# Output: Task 1 marked as complete
```

## Command: Mark Incomplete
### Interface
```
incomplete <id>
```

### Parameters
- **id** (int, required): The ID of the task to mark as incomplete

### Request Format
- Command: `incomplete`
- Arguments: Task ID as first argument

### Response Format
- Success: `Task {id} marked as incomplete`
- Error: `Error: Task with ID {id} not found` (if task ID doesn't exist)

### Example
```
incomplete 1
# Output: Task 1 marked as incomplete
```

## Error Handling
All commands follow a consistent error format:
- Format: `Error: {detailed error message}`
- Standard error codes:
  - 404: Task not found
  - 400: Invalid input (e.g., empty title)
  - 500: Internal application error
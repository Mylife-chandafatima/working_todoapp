# Data Model: Todo App CLI

## Overview
This document defines the data model for the in-memory Python console todo application based on the feature requirements.

## Entity: Task

### Attributes
- **id** (int): Unique identifier for the task, assigned automatically when the task is created
- **title** (str): Title of the task, required field that cannot be empty
- **description** (str): Detailed description of the task, optional field
- **status** (str): Current status of the task, either "Pending" or "Complete", defaults to "Pending"

### Validation Rules
- **Title cannot be empty**: When creating or updating a task, the title field must contain at least one non-whitespace character
- **ID must be unique**: Each task must have a unique ID within the application
- **Status must be valid**: Status field can only have the values "Pending" or "Complete"

### State Transitions
- **Pending → Complete**: When a task is marked as complete using the `complete` command
- **Complete → Pending**: When a task is marked as incomplete using the `incomplete` command
- **Any state → Updated**: When a task's title or description is updated using the `update` command

## Relationships
- No explicit relationships between tasks are required for this implementation
- All tasks are stored in a single collection (list/dict) in memory

## Data Integrity
- The application maintains data integrity by ensuring each task has a unique ID
- The application validates required fields before creating or updating tasks
- The application handles invalid task IDs gracefully with appropriate error messages

## In-Memory Storage Structure
The tasks will be stored in memory using Python data structures:
- Primary storage: A dictionary mapping task IDs to Task objects/dictionaries for O(1) lookup
- Secondary storage: A list of all task IDs to maintain insertion order for display purposes
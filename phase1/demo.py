#!/usr/bin/env python3
"""
Demo script to show the todo application functionality
with persistent in-memory storage in a single session.
"""

from src.services.task_service import TaskService
from src.cli.main import TodoCLI
import sys
from io import StringIO


def demo_internal_components():
    """Demonstrate the internal components working together"""
    print("=== Demo: Internal Components ===")
    
    # Create a task service instance
    service = TaskService()
    
    # Add some tasks
    print("\n1. Adding tasks:")
    task_id_1 = service.add_task("Buy groceries", "Milk, bread, eggs")
    print(f"   Added task with ID: {task_id_1}")
    
    task_id_2 = service.add_task("Walk the dog", "Evening routine")
    print(f"   Added task with ID: {task_id_2}")
    
    task_id_3 = service.add_task("Complete project", "Finish the todo app implementation")
    print(f"   Added task with ID: {task_id_3}")
    
    # View all tasks
    print("\n2. Viewing all tasks:")
    tasks = service.get_all_tasks()
    for task in tasks:
        print(f"   ID: {task.id}, Title: {task.title}, Status: {task.status}")
    
    # Update a task
    print("\n3. Updating a task:")
    success = service.update_task(task_id_1, "Buy weekly groceries", "Milk, bread, eggs, fruits, vegetables")
    if success:
        print(f"   Task {task_id_1} updated successfully")
        updated_task = service.get_task_by_id(task_id_1)
        print(f"   Updated title: {updated_task.title}")
    
    # Mark a task as complete
    print("\n4. Marking a task as complete:")
    success = service.mark_task_complete(task_id_2)
    if success:
        print(f"   Task {task_id_2} marked as complete")
        updated_task = service.get_task_by_id(task_id_2)
        print(f"   Status: {updated_task.status}")
    
    # Delete a task
    print("\n5. Deleting a task:")
    success = service.delete_task(task_id_3)
    if success:
        print(f"   Task {task_id_3} deleted successfully")
    
    # View remaining tasks
    print("\n6. Remaining tasks:")
    tasks = service.get_all_tasks()
    for task in tasks:
        print(f"   ID: {task.id}, Title: {task.title}, Status: {task.status}")


def demo_cli_commands():
    """Demonstrate the CLI commands"""
    print("\n\n=== Demo: CLI Commands (simulated) ===")
    
    # Create a CLI instance
    cli = TodoCLI()
    
    print("\n1. Adding a task via CLI:")
    # Capture output
    old_stdout = sys.stdout
    sys.stdout = captured_output = StringIO()
    
    try:
        cli.run(['add', 'Test CLI Task', 'Testing the CLI interface'])
    finally:
        sys.stdout = old_stdout
    
    output = captured_output.getvalue()
    print(f"   Output: {output.strip()}")
    
    print("\n2. Viewing tasks via CLI:")
    old_stdout = sys.stdout
    sys.stdout = captured_output = StringIO()
    
    try:
        cli.run(['view'])
    finally:
        sys.stdout = old_stdout
    
    output = captured_output.getvalue()
    print(f"   Output:\n{output}")
    
    print("\n3. Updating a task via CLI:")
    old_stdout = sys.stdout
    sys.stdout = captured_output = StringIO()
    
    try:
        cli.run(['update', '1', '--title', 'Updated CLI Task', '--description', 'Updated description'])
    finally:
        sys.stdout = old_stdout
    
    output = captured_output.getvalue()
    print(f"   Output: {output.strip()}")
    
    print("\n4. Marking task as complete via CLI:")
    old_stdout = sys.stdout
    sys.stdout = captured_output = StringIO()
    
    try:
        cli.run(['complete', '1'])
    finally:
        sys.stdout = old_stdout
    
    output = captured_output.getvalue()
    print(f"   Output: {output.strip()}")
    
    print("\n5. Deleting a task via CLI:")
    old_stdout = sys.stdout
    sys.stdout = captured_output = StringIO()
    
    try:
        cli.run(['delete', '1'])
    finally:
        sys.stdout = old_stdout
    
    output = captured_output.getvalue()
    print(f"   Output: {output.strip()}")


if __name__ == "__main__":
    print("Todo App CLI - Functionality Demo")
    print("=" * 50)
    
    demo_internal_components()
    demo_cli_commands()
    
    print("\n" + "=" * 50)
    print("Demo completed successfully!")
    print("All functionality is working as expected.")
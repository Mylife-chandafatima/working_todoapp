import argparse
import sys
import os
from typing import Optional
from src.services.task_service import TaskService


class TodoCLI:
    """
    Command-line interface for the todo application.
    Handles user commands and interacts with the TaskService.
    """

    def __init__(self, storage_file: str = None):
        """
        Initializes the CLI with a TaskService instance.

        Args:
            storage_file: Path to the file where tasks will be stored.
                         Defaults to 'tasks.json' in the current directory.
        """
        if storage_file is None:
            storage_file = os.path.join(os.getcwd(), "tasks.json")
        self.task_service = TaskService(storage_file)

    def run(self, args: Optional[list] = None):
        """
        Runs the CLI application.
        
        Args:
            args: Optional list of arguments for testing purposes.
                  If None, uses sys.argv.
        """
        parser = argparse.ArgumentParser(
            description="A simple CLI todo application",
            prog="todo"
        )
        
        subparsers = parser.add_subparsers(dest="command", help="Available commands")
        
        # Add command
        add_parser = subparsers.add_parser("add", help="Add a new task")
        add_parser.add_argument("title", help="Title of the task")
        add_parser.add_argument("description", nargs="?", default="", help="Description of the task")
        
        # View command
        view_parser = subparsers.add_parser("view", help="View all tasks")
        
        # Update command
        update_parser = subparsers.add_parser("update", help="Update a task")
        update_parser.add_argument("id", type=int, help="ID of the task to update")
        update_parser.add_argument("--title", help="New title for the task")
        update_parser.add_argument("--description", help="New description for the task")
        
        # Delete command
        delete_parser = subparsers.add_parser("delete", help="Delete a task")
        delete_parser.add_argument("id", type=int, help="ID of the task to delete")
        
        # Complete command
        complete_parser = subparsers.add_parser("complete", help="Mark a task as complete")
        complete_parser.add_argument("id", type=int, help="ID of the task to mark complete")
        
        # Incomplete command
        incomplete_parser = subparsers.add_parser("incomplete", help="Mark a task as incomplete")
        incomplete_parser.add_argument("id", type=int, help="ID of the task to mark incomplete")
        
        # Parse arguments
        parsed_args = parser.parse_args(args)
        
        # Execute the appropriate command
        if parsed_args.command == "add":
            self.add_task(parsed_args.title, parsed_args.description)
        elif parsed_args.command == "view":
            self.view_tasks()
        elif parsed_args.command == "update":
            self.update_task(
                parsed_args.id,
                parsed_args.title,
                parsed_args.description
            )
        elif parsed_args.command == "delete":
            self.delete_task(parsed_args.id)
        elif parsed_args.command == "complete":
            self.mark_task_complete(parsed_args.id)
        elif parsed_args.command == "incomplete":
            self.mark_task_incomplete(parsed_args.id)
        else:
            parser.print_help()

    def add_task(self, title: str, description: str = ""):
        """
        Adds a new task via the CLI.
        
        Args:
            title (str): Title of the task
            description (str): Description of the task
        """
        try:
            task_id = self.task_service.add_task(title, description)
            print(f"Task added successfully with ID: {task_id}")
        except ValueError as e:
            print(f"Error: {e}")

    def view_tasks(self):
        """
        Displays all tasks via the CLI.
        """
        tasks = self.task_service.get_all_tasks()
        
        if not tasks:
            print("No tasks found")
            return
        
        # Print table header
        print(f"{'ID':<4} | {'Title':<20} | {'Description':<30} | {'Status':<10}")
        print("-" * 70)
        
        # Print each task
        for task in tasks:
            title = task.title[:17] + "..." if len(task.title) > 20 else task.title
            description = task.description[:27] + "..." if len(task.description) > 30 else task.description
            print(f"{task.id:<4} | {title:<20} | {description:<30} | {task.status:<10}")

    def update_task(self, task_id: int, new_title: Optional[str], new_description: Optional[str]):
        """
        Updates a task via the CLI.
        
        Args:
            task_id (int): ID of the task to update
            new_title (str, optional): New title for the task
            new_description (str, optional): New description for the task
        """
        try:
            success = self.task_service.update_task(
                task_id,
                new_title,
                new_description
            )
            
            if success:
                print(f"Task {task_id} updated successfully")
            else:
                print(f"Error: Task with ID {task_id} not found")
        except ValueError as e:
            print(f"Error: {e}")

    def delete_task(self, task_id: int):
        """
        Deletes a task via the CLI.
        
        Args:
            task_id (int): ID of the task to delete
        """
        success = self.task_service.delete_task(task_id)
        
        if success:
            print(f"Task {task_id} deleted successfully")
        else:
            print(f"Error: Task with ID {task_id} not found")

    def mark_task_complete(self, task_id: int):
        """
        Marks a task as complete via the CLI.
        
        Args:
            task_id (int): ID of the task to mark complete
        """
        success = self.task_service.mark_task_complete(task_id)
        
        if success:
            print(f"Task {task_id} marked as complete")
        else:
            print(f"Error: Task with ID {task_id} not found")

    def mark_task_incomplete(self, task_id: int):
        """
        Marks a task as incomplete via the CLI.
        
        Args:
            task_id (int): ID of the task to mark incomplete
        """
        success = self.task_service.mark_task_incomplete(task_id)
        
        if success:
            print(f"Task {task_id} marked as incomplete")
        else:
            print(f"Error: Task with ID {task_id} not found")


def main():
    """
    Main function to run the CLI application.
    """
    cli = TodoCLI()
    cli.run()


if __name__ == "__main__":
    main()





"""
Test script to check database connectivity
"""
import sys
import os

# Add the src directory to the path
sys.path.insert(0, os.path.join(os.getcwd(), 'backend'))

from src.db import engine
from sqlalchemy import text

print("Testing database connection...")

try:
    # Test the database connection
    with engine.connect() as conn:
        result = conn.execute(text("SELECT 1"))
        print("Database connection successful!")
        print(f"Query result: {result.fetchone()}")

        # Check if tables exist
        from src.models.user import User
        from src.models.task import Task
        from sqlmodel import SQLModel

        print("\nChecking if tables exist...")
        # Check if users table exists
        result = conn.execute(text("""
            SELECT EXISTS (
               SELECT FROM information_schema.tables
               WHERE table_schema = 'public'
               AND table_name = 'users'
            );
        """))
        users_exist = result.fetchone()[0]
        print(f"Users table exists: {users_exist}")

        # Check if tasks table exists
        result = conn.execute(text("""
            SELECT EXISTS (
               SELECT FROM information_schema.tables
               WHERE table_schema = 'public'
               AND table_name = 'tasks'
            );
        """))
        tasks_exist = result.fetchone()[0]
        print(f"Tasks table exists: {tasks_exist}")

except Exception as e:
    print(f"Database connection failed: {str(e)}")
    import traceback
    traceback.print_exc()
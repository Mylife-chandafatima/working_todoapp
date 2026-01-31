"""
Script to create database tables in the Neon database.
"""

import sys
import os

# Add the src directory to the path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'src'))

from src.db import engine
from src.models.user import User
from src.models.task import Task
from sqlmodel import SQLModel

def create_tables():
    """Create all tables in the database."""
    print("Creating tables in Neon database...")
    
    # Create all tables
    SQLModel.metadata.create_all(bind=engine)
    
    print("Tables created successfully!")
    print("Created tables:")
    for table in SQLModel.metadata.tables.keys():
        print(f"  - {table}")

if __name__ == "__main__":
    create_tables()
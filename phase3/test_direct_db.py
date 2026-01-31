"""
Direct test to create a user in the database
"""
import sys
import os

# Add the src directory to the path
sys.path.insert(0, os.path.join(os.getcwd(), 'backend'))

from src.db import get_db
from src.models.user import UserCreate
from src.services.user_service import UserService
from sqlmodel import Session

print("Testing direct user creation in database...")

try:
    # Get a database session
    db_gen = get_db()
    db: Session = next(db_gen)

    # Create a test user
    user_data = UserCreate(
        email="testuser@example.com",
        password="SecurePass123!",  # Shorter password to avoid bcrypt length issues
        name="Test User"
    )

    print(f"Creating user with data: {user_data.email}")

    # Try to create the user
    created_user = UserService.create_user(db, user_data)

    print(f"User created successfully!")
    print(f"User ID: {created_user.id}")
    print(f"Email: {created_user.email}")
    print(f"Name: {created_user.name}")

    # Close the session
    db.close()

except Exception as e:
    print(f"User creation failed: {str(e)}")
    import traceback
    traceback.print_exc()
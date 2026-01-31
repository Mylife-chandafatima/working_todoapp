"""
Test script to register a user with the API
"""
import requests
import json

# Define the API endpoint
signup_url = "http://localhost:8000/api/auth/sign-up/email"

# Sample user data for registration
user_data = {
    "email": "anotheruser@example.com",
    "password": "pass123",
    "name": "Another User"
}

print("Attempting to register a new user...")
print(f"Using API endpoint: {signup_url}")
print(f"User data: {json.dumps(user_data, indent=2)}")

try:
    # Make the POST request to sign up
    response = requests.post(
        signup_url,
        headers={
            'Content-Type': 'application/json',
        },
        json=user_data
    )

    print(f"\nResponse Status Code: {response.status_code}")
    print(f"Response Headers: {dict(response.headers)}")
    print(f"Response Body: {response.text}")

    if response.status_code == 200 or response.status_code == 201:
        print("\nUser registration successful!")
        user_info = response.json()
        print(f"User ID: {user_info.get('id')}")
        print(f"Email: {user_info.get('email')}")
        print(f"Name: {user_info.get('name')}")
        print(f"Message: {user_info.get('message')}")
    else:
        print(f"\nUser registration failed with status code: {response.status_code}")

except requests.exceptions.ConnectionError:
    print("\nCould not connect to the API. Please make sure the backend server is running on http://localhost:8000")
except Exception as e:
    print(f"\nAn error occurred: {str(e)}")
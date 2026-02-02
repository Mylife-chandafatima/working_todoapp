"""
Test script to sign in a user with the API
"""
import requests
import json

# Define the API endpoint
signin_url = "http://localhost:8000/api/auth/sign-in/email"

# User data for sign in (using one of the accounts we created)
signin_data = {
    "email": "newuser@example.com",  # Using the user we created earlier
    "password": "pass123"
}

print("Attempting to sign in a user...")
print(f"Using API endpoint: {signin_url}")
print(f"Sign in data: {json.dumps(signin_data, indent=2)}")

try:
    # Make the POST request to sign in
    response = requests.post(
        signin_url,
        headers={
            'Content-Type': 'application/json',
        },
        json=signin_data
    )

    print(f"\nResponse Status Code: {response.status_code}")
    print(f"Response Headers: {dict(response.headers)}")
    print(f"Response Body: {response.text}")

    if response.status_code == 200:
        print("\nUser sign-in successful!")
        user_info = response.json()
        print(f"User ID: {user_info.get('id')}")
        print(f"Email: {user_info.get('email')}")
        print(f"Name: {user_info.get('name')}")
        print(f"Access Token: {user_info.get('access_token')[:50]}..." if user_info.get('access_token') else "No token")
    else:
        print(f"\nUser sign-in failed with status code: {response.status_code}")

except requests.exceptions.ConnectionError:
    print("\nCould not connect to the API. Please make sure the backend server is running on http://localhost:8000")
except Exception as e:
    print(f"\nAn error occurred: {str(e)}")
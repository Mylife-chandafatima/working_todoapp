"""
Test script to check API endpoints
"""
import requests

# Test the health endpoint first
health_url = "http://localhost:8000/health"
print("Testing health endpoint...")
try:
    response = requests.get(health_url)
    print(f"Health endpoint status: {response.status_code}")
    print(f"Health endpoint response: {response.text}")
except Exception as e:
    print(f"Health endpoint error: {str(e)}")

# Test if the auth endpoint exists
auth_url = "http://localhost:8000/api/auth"
print(f"\nTesting auth endpoint: {auth_url}")
try:
    response = requests.get(auth_url)
    print(f"Auth endpoint status: {response.status_code}")
    print(f"Auth endpoint response: {response.text}")
except Exception as e:
    print(f"Auth endpoint error: {str(e)}")

# Test OPTIONS on the sign-up endpoint to see if it exists
signup_url = "http://localhost:8000/api/auth/sign-up/email"
print(f"\nTesting sign-up endpoint: {signup_url}")
try:
    response = requests.options(signup_url)
    print(f"Sign-up endpoint OPTIONS status: {response.status_code}")
    print(f"Allowed methods: {response.headers.get('allow')}")
    print(f"Access-Control-Allow-Methods: {response.headers.get('Access-Control-Allow-Methods')}")
except Exception as e:
    print(f"Sign-up endpoint error: {str(e)}")
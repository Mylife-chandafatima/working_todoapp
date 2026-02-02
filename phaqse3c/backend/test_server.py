import os
import sys

# Add the src directory to the path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'src'))

try:
    from src.main import app
    print("App imported successfully")

    import uvicorn
    print("Uvicorn imported successfully")

    # Try to run the server
    uvicorn.run(app, host="0.0.0.0", port=8000, log_level="debug")

except ImportError as e:
    print(f"Import error: {e}")
    import traceback
    traceback.print_exc()
except Exception as e:
    print(f"Runtime error: {e}")
    import traceback
    traceback.print_exc()
"""
Copy images to static folder
"""
import os
import shutil

# Source and destination
src_dir = r"d:\AGENTIC_AI\CLAUDE_TEST_PROJECT\my-booklet\images"
dest_dir = r"d:\AGENTIC_AI\CLAUDE_TEST_PROJECT\my-booklet\static\img\lessons"

# Create destination directory
os.makedirs(dest_dir, exist_ok=True)

# Copy all files and subdirectories
for root, dirs, files in os.walk(src_dir):
    # Get relative path from source
    rel_path = os.path.relpath(root, src_dir)
    
    # Create corresponding directory in destination
    if rel_path != '.':
        dest_subdir = os.path.join(dest_dir, rel_path)
    else:
        dest_subdir = dest_dir
    
    os.makedirs(dest_subdir, exist_ok=True)
    
    # Copy files
    for file in files:
        src_file = os.path.join(root, file)
        dest_file = os.path.join(dest_subdir, file)
        shutil.copy2(src_file, dest_file)
        print(f"Copied: {file} -> {dest_subdir}")

print("\n✅ All images copied successfully!")

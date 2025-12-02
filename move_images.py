import shutil
import os
import sys

LOG_FILE = 'move_log.txt'

def log(msg):
    with open(LOG_FILE, 'a') as f:
        f.write(msg + '\n')
    print(msg)

BASE_DIR = os.getcwd()
STATIC_LESSONS = os.path.join(BASE_DIR, 'static', 'img', 'lessons')

log("Starting move_images.py")
log(f"CWD: {BASE_DIR}")

def move_file(src_path, dst_rel_path):
    dst = os.path.join(BASE_DIR, dst_rel_path)
    
    log(f"Attempting to move {src_path} -> {dst}")
    
    if os.path.exists(src_path):
        try:
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            shutil.move(src_path, dst)
            log(f"SUCCESS: Moved to {dst}")
        except Exception as e:
            log(f"ERROR: Failed to move {src_path} to {dst}: {e}")
    else:
        log(f"WARNING: Source not found: {src_path}")

# 1. Fix computer_parts_cartoon.png (currently in 'lesson' folder)
wrong_loc = os.path.join(STATIC_LESSONS, 'lesson', 'computer_parts_cartoon.png')
correct_loc = os.path.join(STATIC_LESSONS, 'lesson 1', 'computer_parts_cartoon.png')

if os.path.exists(wrong_loc):
    log(f"Found file in wrong location: {wrong_loc}")
    try:
        os.makedirs(os.path.dirname(correct_loc), exist_ok=True)
        shutil.move(wrong_loc, correct_loc)
        log(f"SUCCESS: Fixed location to {correct_loc}")
        # Try to remove the empty dir
        try:
            os.rmdir(os.path.dirname(wrong_loc))
        except:
            pass
    except Exception as e:
        log(f"ERROR: Failed to fix location: {e}")
else:
    log(f"File not found at wrong location: {wrong_loc}")

# 2. Move other files from root
# Note: computer_parts_cartoon might be in root if the previous move failed differently, so check root too
root_cartoon = os.path.join(BASE_DIR, 'computer_parts_cartoon_1764511166670.png')
if os.path.exists(root_cartoon):
     move_file(root_cartoon, 'static/img/lessons/lesson 1/computer_parts_cartoon.png')

move_file(os.path.join(BASE_DIR, 'input_vs_output_devices_1764511187390.png'), 'static/img/lessons/lesson 1/input_vs_output.png')
move_file(os.path.join(BASE_DIR, 'computer_generations_timeline_1764511207374.png'), 'static/img/lessons/lesson 1/generations_timeline.png')

move_file(os.path.join(BASE_DIR, 'ms_word_interface_simplified_1764511309693.png'), 'static/img/lessons/lesson 2/word_interface_simplified.png')
move_file(os.path.join(BASE_DIR, 'word_formatting_tools_1764511339542.png'), 'static/img/lessons/lesson 2/formatting_tools.png')

move_file(os.path.join(BASE_DIR, 'excel_interface_labeled_1764511425300.png'), 'static/img/lessons/lesson 3/excel_interface.png')
move_file(os.path.join(BASE_DIR, 'excel_formula_example_1764511455268.png'), 'static/img/lessons/lesson 3/formula_example.png')

log("Finished move_images.py")

const fs = require('fs');
const path = require('path');

const ARTIFACTS_DIR = 'C:\\Users\\Rafay\\.gemini\\antigravity\\brain\\b4c14e64-67ed-4210-8ac5-a68f496b9e33';
const PROJECT_DIR = 'd:\\AGENTIC_AI\\CLAUDE_TEST_PROJECT\\my-booklet';

const moves = [
    { src: 'computer_parts_cartoon_1764511166670.png', dst: 'static/img/lessons/lesson 1/computer_parts_cartoon.png' },
    { src: 'input_vs_output_devices_1764511187390.png', dst: 'static/img/lessons/lesson 1/input_vs_output.png' },
    { src: 'computer_generations_timeline_1764511207374.png', dst: 'static/img/lessons/lesson 1/generations_timeline.png' },
    { src: 'ms_word_interface_simplified_1764511309693.png', dst: 'static/img/lessons/lesson 2/word_interface_simplified.png' },
    { src: 'word_formatting_tools_1764511339542.png', dst: 'static/img/lessons/lesson 2/formatting_tools.png' },
    { src: 'excel_interface_labeled_1764511425300.png', dst: 'static/img/lessons/lesson 3/excel_interface.png' },
    { src: 'excel_formula_example_1764511455268.png', dst: 'static/img/lessons/lesson 3/formula_example.png' }
];

moves.forEach(move => {
    const srcPath = path.join(ARTIFACTS_DIR, move.src);
    const dstPath = path.join(PROJECT_DIR, move.dst);
    
    try {
        if (fs.existsSync(srcPath)) {
            fs.mkdirSync(path.dirname(dstPath), { recursive: true });
            fs.copyFileSync(srcPath, dstPath);
            console.log(`SUCCESS: Copied ${move.src} to ${move.dst}`);
        } else {
            console.log(`ERROR: Source not found: ${srcPath}`);
        }
    } catch (err) {
        console.log(`ERROR: Failed to copy ${move.src}: ${err.message}`);
    }
});

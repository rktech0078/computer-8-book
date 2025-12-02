const fs = require('fs');
const path = require('path');

const PROJECT_DIR = 'd:\\AGENTIC_AI\\CLAUDE_TEST_PROJECT\\my-booklet';
const SOURCE_DIR = path.join(PROJECT_DIR, 'generated_image');

const imageMappings = [
    // Lesson 1 Images
    {
        src: 'computer_parts_cartoon_1764511166670.png',
        dst: 'static/img/lessons/lesson 1/computer_parts_cartoon.png'
    },
    {
        src: 'input_vs_output_devices_1764511187390.png',
        dst: 'static/img/lessons/lesson 1/input_vs_output.png'
    },
    {
        src: 'computer_generations_timeline_1764511207374.png',
        dst: 'static/img/lessons/lesson 1/generations_timeline.png'
    },

    // Lesson 2 Images
    {
        src: 'ms_word_interface_simplified_1764511309693.png',
        dst: 'static/img/lessons/lesson 2/word_interface_simplified.png'
    },
    {
        src: 'word_formatting_tools_1764511339542.png',
        dst: 'static/img/lessons/lesson 2/formatting_tools.png'
    },

    // Lesson 3 Images
    {
        src: 'excel_interface_labeled_1764511425300.png',
        dst: 'static/img/lessons/lesson 3/excel_interface.png'
    },
    {
        src: 'excel_formula_example_1764511455268.png',
        dst: 'static/img/lessons/lesson 3/formula_example.png'
    }
];

console.log('Starting image copy process...\n');

let successCount = 0;
let errorCount = 0;

imageMappings.forEach(mapping => {
    const srcPath = path.join(SOURCE_DIR, mapping.src);
    const dstPath = path.join(PROJECT_DIR, mapping.dst);

    try {
        // Check if source exists
        if (!fs.existsSync(srcPath)) {
            console.log(`❌ ERROR: Source not found: ${mapping.src}`);
            errorCount++;
            return;
        }

        // Create destination directory if it doesn't exist
        const dstDir = path.dirname(dstPath);
        if (!fs.existsSync(dstDir)) {
            fs.mkdirSync(dstDir, { recursive: true });
            console.log(`📁 Created directory: ${dstDir}`);
        }

        // Copy the file
        fs.copyFileSync(srcPath, dstPath);
        console.log(`✅ SUCCESS: Copied ${mapping.src}`);
        console.log(`   → ${mapping.dst}\n`);
        successCount++;

    } catch (err) {
        console.log(`❌ ERROR: Failed to copy ${mapping.src}`);
        console.log(`   Reason: ${err.message}\n`);
        errorCount++;
    }
});

console.log('\n' + '='.repeat(50));
console.log(`📊 Summary: ${successCount} successful, ${errorCount} failed`);
console.log('='.repeat(50));

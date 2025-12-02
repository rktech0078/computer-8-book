"""
Script to convert extracted JSON content to Docusaurus markdown files
"""
import json
import os

def style_to_markdown_level(style):
    """Convert Word style to markdown heading level"""
    if 'Heading 1' in style:
        return '#'
    elif 'Heading 2' in style:
        return '##'
    elif 'Heading 3' in style:
        return '###'
    elif 'List' in style:
        return '-'
    return None

def convert_to_markdown(lesson_data, lesson_num):
    """Convert lesson data to markdown format"""
    markdown = []
    
    # Add frontmatter
    headings = lesson_data.get('headings', [])
    title = headings[0] if headings else f"Lesson {lesson_num}"
    
    markdown.append('---')
    markdown.append(f'sidebar_position: {lesson_num}')
    markdown.append(f'title: "{title}"')
    markdown.append('---')
    markdown.append('')
    markdown.append(f'# {title}')
    markdown.append('')
    
    # Process paragraphs
    in_list = False
    for para in lesson_data['paragraphs']:
        text = para['text']
        style = para['style']
        
        # Handle headings
        if 'Heading' in style:
            if in_list:
                markdown.append('')
                in_list = False
            level = style_to_markdown_level(style)
            markdown.append(f'{level} {text}')
            markdown.append('')
        
        # Handle lists
        elif 'List' in style:
            if not in_list:
                in_list = True
            markdown.append(f'- {text}')
        
        # Handle normal paragraphs
        else:
            if in_list:
                markdown.append('')
                in_list = False
            
            # Check for special formatting hints
            if text.startswith('✍️') or text.startswith('📋') or text.startswith('💡'):
                markdown.append(f'> {text}')
            else:
                markdown.append(text)
            markdown.append('')
    
    return '\n'.join(markdown)

def main():
    # Read extracted content
    json_path = r'd:\AGENTIC_AI\CLAUDE_TEST_PROJECT\my-booklet\book-content\extracted_content.json'
    
    with open(json_path, 'r', encoding='utf-8') as f:
        lessons = json.load(f)
    
    # Create docs directory structure
    docs_dir = r'd:\AGENTIC_AI\CLAUDE_TEST_PROJECT\my-booklet\docs'
    
    # Convert each lesson
    for lesson_key in sorted(lessons.keys()):
        lesson_num = lesson_key.split('-')[1]
        lesson_data = lessons[lesson_key]
        
        # Create lesson directory
        lesson_dir = os.path.join(docs_dir, f'lesson-{lesson_num}')
        os.makedirs(lesson_dir, exist_ok=True)
        
        # Convert to markdown
        markdown_content = convert_to_markdown(lesson_data, int(lesson_num))
        
        # Write markdown file
        md_file = os.path.join(lesson_dir, 'index.md')
        with open(md_file, 'w', encoding='utf-8') as f:
            f.write(markdown_content)
        
        print(f'✅ Created: {md_file}')
    
    print('\n✨ All lessons converted successfully!')

if __name__ == '__main__':
    main()

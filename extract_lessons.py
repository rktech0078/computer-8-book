"""
Script to extract content from lesson Word documents
"""
from docx import Document
import os
import json

def extract_lesson_content(docx_path):
    """Extract text content from a Word document"""
    try:
        doc = Document(docx_path)
        content = {
            'paragraphs': [],
            'headings': []
        }
        
        for para in doc.paragraphs:
            text = para.text.strip()
            if text:
                style = para.style.name
                content['paragraphs'].append({
                    'text': text,
                    'style': style
                })
                
                if 'Heading' in style:
                    content['headings'].append(text)
        
        return content
    except Exception as e:
        print(f"Error extracting {docx_path}: {e}")
        return None

def main():
    book_content_dir = r'd:\AGENTIC_AI\CLAUDE_TEST_PROJECT\my-booklet\book-content'
    
    lessons = {}
    for i in range(1, 5):
        lesson_file = os.path.join(book_content_dir, f'LESSON-{i}.docx')
        print(f"\n{'='*60}")
        print(f"Extracting LESSON-{i}")
        print(f"{'='*60}")
        
        content = extract_lesson_content(lesson_file)
        if content:
            lessons[f'lesson-{i}'] = content
            print(f"\nTotal paragraphs: {len(content['paragraphs'])}")
            print(f"Total headings: {len(content['headings'])}")
            
            if content['headings']:
                print("\nHeadings found:")
                for heading in content['headings'][:10]:
                    print(f"  - {heading}")
            
            print("\nFirst 5 paragraphs:")
            for para in content['paragraphs'][:5]:
                print(f"  [{para['style']}] {para['text'][:100]}...")
    
    # Save to JSON for later use
    output_file = os.path.join(book_content_dir, 'extracted_content.json')
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(lessons, f, ensure_ascii=False, indent=2)
    
    print(f"\n\nContent saved to: {output_file}")

if __name__ == '__main__':
    main()

---
title: Lesson 4 - HTML Basics
sidebar_label: HTML Basics
---

## 🏗️ What is HTML?

**HTML** stands for **HyperText Markup Language**.
It is the language used to create web pages. Just like a skeleton supports our body, HTML supports a website.

- **HyperText**: Links that connect web pages.
- **Markup**: Code tags that tell the browser how to show text and images.
- **Language**: A way to talk to the computer.

:::info Fun Fact
Every website you visit (like Google, Facebook, YouTube) is built using HTML!
:::

## 🛠️ Tools We Need

To write HTML, we need two things:

1.  **Text Editor**: To write the code (e.g., Notepad, VS Code).
2.  **Web Browser**: To view the result (e.g., Chrome, Edge).

### Visual Studio Code (VS Code)

We will use **VS Code** because it is smart and helps us write code faster.

> **Steps to Create an HTML File:**
> 1. Open VS Code.
> 2. Create a new file.
> 3. Save it as `index.html`.
> 4. Start typing!

## 🧱 Structure of an HTML Page

An HTML page has a specific structure, just like a sandwich! 🥪

```html
<!DOCTYPE html>
<html>
  <head>
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello World!</h1>
    <p>This is my first website.</p>
  </body>
</html>
```

- `<html>`: The root of the page (The bun).
- `<head>`: Contains info about the page (like title) that is not shown on the main screen.
- `<body>`: Contains everything you see on the screen (text, images, buttons).

## 🏷️ Common HTML Tags

Tags are keywords surrounded by angle brackets `< >`. Most tags come in pairs: a **start tag** and an **end tag**.

<div style={{overflowX: 'auto'}}>

| Tag | Name | Description | Example |
|-----|------|-------------|---------|
| `<h1>` to `<h6>` | Headings | Headings from big to small | `<h1>Big Title</h1>` |
| `<p>` | Paragraph | Used for normal text | `<p>This is a paragraph.</p>` |
| `<b>` | Bold | Makes text bold | `<b>Bold Text</b>` |
| `<i>` | Italic | Makes text slanted | `<i>Italic Text</i>` |
| `<u>` | Underline | Underlines text | `<u>Underlined</u>` |
| `<br>` | Break | Moves text to next line (No end tag) | `Line 1 <br /> Line 2` |
| `<hr>` | Horizontal Rule | Draws a line across page | `<hr />` |

</div>

## 🖼️ Adding Images and Links

### Adding an Image (`<img>`)

To show a picture, we use the `<img>` tag. It needs a `src` (source) to know where the image is.

```html
<img src="cat.jpg" alt="A cute cat" width="200" />
```

### Adding a Link (`<a>`)

To link to another page, we use the `<a>` (anchor) tag.

```html
<a href="https://www.google.com">Go to Google</a>
```

## 📋 Practice Questions

### Fill in the Blanks

1. HTML stands for __________ __________ __________.
2. The __________ tag is used for the main heading.
3. The __________ tag is used to create a paragraph.
4. VS Code is a __________ __________.
5. The `<a>` tag is used to create a __________.

### Short Questions

1. What is HTML?
2. Name the code editor used for HTML.
3. What does the `<title>` tag do?
4. Write the HTML code for a bold text.
5. What is the difference between `<ul>` and `<ol>`?

## 📝 Assignment & Activity

**Task:** Create your first HTML webpage

1. Open VS Code
2. Create a new file named `index.html`
3. Write the basic HTML structure
4. Add the following:
   - A heading with your name
   - A paragraph about yourself
   - An unordered list of your hobbies
   - A link to your favorite website
5. Save and open the file in a web browser

### Bonus Challenge
Try adding:
- An image
- Different heading levels (h1, h2, h3)
- Both bold and italic text

**Links and Images:**
```html
<a href="https://www.google.com">Visit Google</a>
<img src="logo.png" alt="Company Logo" />
```

<br />

:::success ✅ Answer Key

**Fill in the Blanks:**
1.  **HyperText Markup Language**
2.  **`<h1>`**
3.  **`<p>`**
4.  **Text Editor**
5.  **Link**

**Short Questions:**
1.  **HTML:** The language used to create web pages.
2.  **Editor:** VS Code (Visual Studio Code).
3.  **Title:** It sets the name of the page shown in the browser tab.
4.  **Bold:** `<b>Text</b>` or `<strong>Text</strong>`.
5.  **Difference:** `<ul>` uses bullets (dots), `<ol>` uses numbers (1, 2, 3).

:::
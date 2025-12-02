import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // Book sidebar with organized lessons
  tutorialSidebar: [
    'intro',
    {
      type: 'doc',
      id: 'lesson-1/index',
      label: 'Lesson 1: Introduction to Computers',
    },
    {
      type: 'doc',
      id: 'lesson-2/index',
      label: 'Lesson 2: Microsoft Word',
    },
    {
      type: 'doc',
      id: 'lesson-3/index',
      label: 'Lesson 3: Microsoft Excel',
    },
    {
      type: 'doc',
      id: 'lesson-4/index',
      label: 'Lesson 4: HTML Basics',
    },
  ],
};

export default sidebars;

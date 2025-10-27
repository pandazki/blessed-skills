# Bilingual Content Data Structure

This document defines the JSON data structure required for the bilingual content viewer.

## Complete TypeScript Interface

```typescript
interface BilingualContent {
  title: {
    primary: string;
    secondary: string;
  };
  metadata?: {
    primaryLanguage: string;  // e.g., "English", "中文"
    secondaryLanguage: string;
  };
  paragraphs: BilingualParagraph[];
  insights?: InsightItem[];
  summary?: {
    primary: string;
    secondary: string;
  };
  globalAnalysis?: GlobalAnalysis[];
  rawContent?: string;  // Original unprocessed content
}

interface BilingualParagraph {
  id: string;           // Unique identifier (e.g., "p1", "p2")
  primary: string;      // Primary language text
  secondary: string;    // Secondary language text
}

interface InsightItem {
  type: 'observation' | 'analysis' | 'question' | 'suggestion';
  content: string;
  paragraphRange: {
    start: string;      // Starting paragraph ID
    end?: string;       // Ending paragraph ID (optional for single paragraph)
  };
}

interface GlobalAnalysis {
  title: string;
  content: string;
}
```

## Field Descriptions

### Required Fields

#### `title`
Main title in both languages.

```json
{
  "title": {
    "primary": "The Future of AI",
    "secondary": "人工智能的未来"
  }
}
```

#### `paragraphs`
Array of bilingual paragraphs. Each paragraph must have a unique `id`.

```json
{
  "paragraphs": [
    {
      "id": "p1",
      "primary": "First paragraph in English...",
      "secondary": "第一段中文..."
    },
    {
      "id": "p2",
      "primary": "Second paragraph...",
      "secondary": "第二段..."
    }
  ]
}
```

### Optional Fields

#### `metadata`
Language labels for the UI.

```json
{
  "metadata": {
    "primaryLanguage": "English",
    "secondaryLanguage": "中文"
  }
}
```

#### `insights`
AI-generated insights that can span one or multiple paragraphs.

**Single paragraph insight:**
```json
{
  "type": "observation",
  "content": "This paragraph introduces the main theme...",
  "paragraphRange": { "start": "p1" }
}
```

**Multi-paragraph insight:**
```json
{
  "type": "analysis",
  "content": "These two paragraphs work together to establish context...",
  "paragraphRange": { "start": "p1", "end": "p2" }
}
```

**Insight Types:**
- `observation`: Factual observations about the content
- `analysis`: Analytical interpretations or deeper meanings
- `question`: Questions raised by the content
- `suggestion`: Recommendations or improvements

#### `summary`
Summary of the entire content.

**Recommended: Single-language summary**

For most use cases, use the **same text** in both fields (typically in Chinese for Chinese-speaking learners):

```json
{
  "summary": {
    "primary": "本文探讨了人工智能的发展趋势和伦理挑战，强调了技术进步与社会责任的平衡...",
    "secondary": "本文探讨了人工智能的发展趋势和伦理挑战，强调了技术进步与社会责任的平衡..."
  }
}
```

**Rationale:**
- Analysis content (summary, insights, globalAnalysis) is typically for one target audience
- Chinese readers learning English content → Chinese analysis
- English readers learning Chinese content → English analysis
- The viewer automatically detects identical text and displays it once

**Advanced: Bilingual summary (rare use case)**

Only use different text when you genuinely need two different summaries:

```json
{
  "summary": {
    "primary": "This article explores AI development and ethical challenges...",
    "secondary": "本文探讨了人工智能的发展趋势和伦理挑战..."
  }
}
```

**Note:** The viewer automatically detects when `primary` and `secondary` are identical and displays the content only once, avoiding visual redundancy.

#### `globalAnalysis`
High-level analysis that applies to the content as a whole.

```json
{
  "globalAnalysis": [
    {
      "title": "Structural Analysis",
      "content": "The article follows a problem-solution structure..."
    },
    {
      "title": "Rhetorical Strategy",
      "content": "The author uses concrete examples to build credibility..."
    }
  ]
}
```

#### `rawContent`
The original, unprocessed content before translation and paragraph extraction.

```json
{
  "rawContent": "Original text content with all formatting, XML tags, etc..."
}
```

**Use cases:**
- Viewing the original source material
- Comparing processed vs. raw content
- Preserving formatting that may be lost in translation
- Debugging content extraction issues

**Note:** When rawContent is present, a "原文" (Original) button appears in the viewer toolbar.

## Complete Example

```json
{
  "title": {
    "primary": "Machine Learning Fundamentals",
    "secondary": "机器学习基础"
  },
  "metadata": {
    "primaryLanguage": "English",
    "secondaryLanguage": "中文"
  },
  "paragraphs": [
    {
      "id": "p1",
      "primary": "Machine learning is a subset of artificial intelligence...",
      "secondary": "机器学习是人工智能的一个子集..."
    },
    {
      "id": "p2",
      "primary": "There are three main types of machine learning...",
      "secondary": "机器学习主要有三种类型..."
    },
    {
      "id": "p3",
      "primary": "Supervised learning uses labeled data...",
      "secondary": "监督学习使用标记数据..."
    }
  ],
  "insights": [
    {
      "type": "observation",
      "content": "The opening establishes ML as part of the broader AI field.",
      "paragraphRange": { "start": "p1" }
    },
    {
      "type": "analysis",
      "content": "Paragraphs 2-3 follow a taxonomy pattern, first listing categories then explaining one in detail.",
      "paragraphRange": { "start": "p2", "end": "p3" }
    },
    {
      "type": "suggestion",
      "content": "Consider adding visual diagrams to illustrate the learning types.",
      "paragraphRange": { "start": "p2" }
    }
  ],
  "summary": {
    "primary": "An introduction to machine learning covering its definition and main approaches.",
    "secondary": "机器学习的介绍，涵盖其定义和主要方法。"
  },
  "globalAnalysis": [
    {
      "title": "Pedagogical Approach",
      "content": "Uses a top-down approach, starting with broad concepts before diving into specifics."
    }
  ]
}
```

## Best Practices

### Paragraph IDs
- Use simple, sequential IDs: `p1`, `p2`, `p3`, etc.
- Keep them consistent and easy to reference

### Insights
- Be specific and actionable
- Reference the actual content when possible
- Use multi-paragraph ranges when the insight spans multiple ideas
- Mix different insight types for variety

### Language Consistency
- Ensure primary and secondary texts convey the same meaning
- Maintain similar tone and formality across languages
- Keep paragraph breaks aligned between languages

### Content Length
- Keep paragraphs reasonably sized (3-5 sentences)
- Aim for 3-5 insights per paragraph for rich analysis
- Summary should be 2-3 sentences maximum

## Validation Checklist

Before using content with the viewer:

- [ ] All paragraph IDs are unique
- [ ] All `paragraphRange.start` IDs exist in paragraphs array
- [ ] All `paragraphRange.end` IDs (if provided) exist in paragraphs array
- [ ] Insight types are one of: observation, analysis, question, suggestion
- [ ] Both primary and secondary texts are provided for all required fields
- [ ] JSON is valid and properly formatted

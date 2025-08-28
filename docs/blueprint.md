# **App Name**: Insight Lens

## Core Features:

- Content Input: Two separate input blocks for URL or raw text.
- Tone Selection: Tone selection dropdown with Neutral, Fact-only, and Explain-like-I'm-10 options.
- Action Buttons: Buttons for 'Generate Summary' and 'Detect Bias'.
- Summary Generation: AI-powered summary generation based on selected tone using OpenAI, which uses reasoning tool to provide the most accurate summary.
- Bias Detection: AI-powered bias detection (Positive/Negative/Neutral) with confidence score using Hugging Face Transformers.
- Result Display: Display summary and bias detection results in distinct blocks.
- Analysis History: Frontend-only history panel to store the last 5 analyses.

## Style Guidelines:

- Primary color: Deep Indigo (#4B0082) to provide a professional and modern feel.
- Background color: Dark Gray (#282828) to create a dark theme.
- Accent color: Electric Green (#00FF00) for headings, to simulate neon and improve visibility.
- Body font: 'Inter', a sans-serif font for a modern, machined look; this will also be used for headlines.
- Use simple, outlined icons for a clean interface.
- Responsive layout optimized for both mobile and desktop viewing.
- Loading animation: A pulsing neon glow effect to indicate fetching of data.
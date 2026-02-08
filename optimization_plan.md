# Optimization Plan (AEO/GEO/AI Search)

To ensure maximum visibility in AI-driven search (SGE, ChatGPT, Perplexity), we will implement the following strategies.

## 1. Schema.org Structured Data (JSON-LD)

We will embed JSON-LD in the `<head>` of `home.html`.

### Organization Schema
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Agentic Marketing Pro",
  "url": "https://agenticmarketingpro.com",
  "logo": "https://agenticmarketingpro.com/assets/img/logo.png",
  "sameAs": [
    "https://www.linkedin.com/company/agenticmarketingpro",
    "https://twitter.com/agenticmarketingpro"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-555-555-5555",
    "contactType": "Sales"
  }
}
```

### Service Schema (Example for "AI Automation")
```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "AI Automation Consulting",
  "provider": {
    "@type": "Organization",
    "name": "Agentic Marketing Pro"
  },
  "areaServed": "Global",
  "description": "Custom AI agent development and business process automation services.",
  "offers": {
    "@type": "Offer",
    "priceCurrency": "USD",
    "price": "950",
    "priceValidUntil": "2025-12-31"
  }
}
```

### FAQPage Schema
This is crucial for appearing in Google's "People Also Ask" and AI summaries.
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "How much does AI automation cost?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Our AI automation packages start at $950/month for basic implementations and scale up based on complexity and volume."
    }
  }, {
    "@type": "Question",
    "name": "Is AI automation secure?",
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, we prioritize security by using enterprise-grade encryption and adhering to strict data privacy protocols."
    }
  }]
}
```

## 2. Content Structure for AI Parsers

AI models prioritize content that is structured, authoritative, and direct.

### "Direct Answer" Format
For key questions, we will use a Q&A format.
*   **H2**: "What is AI Lead Triage?"
*   **P**: "AI Lead Triage is an automated system that qualifies incoming leads in real-time..."

### Comparison Tables
We will use HTML tables to compare "Manual Process" vs. "AI Automated Process". This data structure is highly favored by AI.

| Feature | Manual Process | AI Automation |
| :--- | :--- | :--- |
| **Response Time** | 4-8 Hours | Instant (< 1 min) |
| **Cost** | High (Salary) | Low (Software) |
| **Scalability** | Limited | Infinite |

### List Items
Steps and features will be presented as ordered or unordered lists.
*   Step 1: Audit
*   Step 2: Strategy
*   Step 3: Implementation

## 3. Entity Optimization & Authority

*   **Internal Linking**: Ensure clear links between "Services", "Case Studies", and "About".
*   **External Linking**: Link to reputable sources when mentioning specific technologies (e.g., "Powered by OpenAI GPT-4").
*   **Consistent Naming**: Use consistent terms for our proprietary tools ("The Marketer Clone", "Niche Explorer").

## 4. Visual Search Optimization

*   **Alt Text**: Detailed descriptions for all images, including context (e.g., "Dashboard showing 300% ROI from AI automation implementation").
*   **Image File Names**: Descriptive filenames (e.g., `ai-automation-roi-dashboard.png`).

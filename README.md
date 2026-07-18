# Outside the Box

## Capture the thought. Don't see the time.

Outside the Box is a nighttime thought capture app designed for the moments when ideas, worries, and creative breakthroughs appear right before sleep.

A business idea.
A creative concept.
A problem solution.
A reminder.

The problem is that capturing these thoughts often requires opening your phone and seeing the exact thing that can interrupt sleep:

The time.

"3:47 AM"

The brain switches from creativity to calculation:
"How many hours do I have left?"

Outside the Box removes that interruption.

---

# The opportunity

Modern phones are designed to maximize attention.

Outside the Box is designed for the opposite moment: when users want to capture something important and return to rest.

Millions of people experience nighttime overthinking, creative bursts, and ideas they do not want to lose.

The app turns these moments into a private morning reflection habit.

---

# The experience

## Night Capture

A minimal environment:

- No visible clock
- No distracting interface
- No notifications
- Instant thought capture

The goal is not to become productive at night.

The goal is to save the thought and continue sleeping.

## Morning Clarity

The next morning, users return to their thoughts.

Instead of a collection of unfinished notes, AI helps transform them into:

- meaningful titles
- clearer thoughts
- practical next steps

The original thought is always preserved.

---

# AI as a personal reflection layer

The AI does not replace the user's thinking.

It helps users understand what their tired nighttime brain was trying to capture.

Examples:

- Turning fragmented ideas into clear concepts
- Separating tasks from ideas
- Identifying important thoughts worth revisiting

---

# Long-term product vision

Outside the Box can become a private second brain for moments when conscious thinking becomes quieter.

Future possibilities:

- Voice capture
- Dream journaling
- Advanced idea development
- Personal thought history
- Secure private archives
- Apple Watch support
- Personalized AI reflection

The core principle remains:

Capture without interruption.

---

# Business model

The product can follow a freemium model:

Free:
- Night capture
- Morning review
- Basic organization

Premium:
- Unlimited history
- Advanced AI organization
- Voice capture
- Secure archives
- Export tools
- Personal thought insights

The goal is to create a product users build a nightly habit around.

---

# Technology

# Technology

Outside the Box is built as a mobile-first AI web application using:

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- OpenAI JavaScript SDK
- OpenAI Responses API
- Structured Outputs
- Zod validation
- Browser localStorage for private device-local persistence

---

# How AI is used

AI is the morning reflection layer of Outside the Box.

The user’s original nighttime thought is sent securely to a server-side OpenAI integration.

The AI returns three structured fields:

```ts
{
  title: string;
  cleanedUpThought: string;
  oneNextStep: string;
}

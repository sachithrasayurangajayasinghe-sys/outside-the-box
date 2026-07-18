# Outside the Box

Outside the Box is a mobile-first nighttime thought companion built for OpenAI Build Week. It gives late-night thoughts somewhere to go, then returns them in a clearer and more actionable form the next morning.

## The problem

Thoughts that arrive at night are often important but difficult to process clearly. Notes apps preserve the words, but they do not help separate the useful idea from the tired, uncertain way it was captured. Trying to solve the thought immediately can also make it harder to switch off and sleep.

## The solution

Outside the Box creates one deliberately simple flow:

1. Tap the quiet black screen and capture the thought exactly as it arrived.
2. Save it and put it aside for the night.
3. Preview the morning version when ready.
4. Compare the original with a concise title, a clearer version of the thought, and one practical next step.

The nighttime interface removes distractions. The morning view is warmer and more structured, making the transition from capture to clarity feel intentional.

## How AI is used

The server sends the nighttime thought to the OpenAI Responses API. Structured Outputs constrain the response to three fields:

```ts
{
  title: string;
  cleanedUpThought: string;
  oneNextStep: string;
}
```

The organizer is prompted to preserve the user’s meaning and genuine uncertainty, remove unnecessary filler, avoid invented details, and return one immediately useful action. The original thought is never replaced and remains visible exactly as entered.

The API key is read only by the server-side route. It is never included in browser code. A deterministic mock organizer is available automatically during local development when no API key is configured.

## Technology

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- OpenAI JavaScript SDK and Responses API
- Zod request validation and Structured Output validation
- Browser `localStorage` for device-local persistence

## Architecture

```text
Night capture
    ↓
POST /api/organize
    ↓
Validate request with Zod
    ↓
OpenAI Responses API ── or ── development mock
    ↓
Validate structured result
    ↓
Save original + result to localStorage
    ↓
Resting confirmation → morning view
```

The UI depends on the `ThoughtOrganizer` interface in `src/lib/thought.ts`. The browser adapter, server route, prompt, response schemas, and mock fallback are isolated, so the organizer implementation can change without rebuilding the experience.

## Run locally

Requirements:

- Node.js 20 or newer
- npm

Install and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Without an API key, development mode uses the mock organizer.

## Enable the OpenAI organizer

1. Copy the example environment file:

   ```powershell
   Copy-Item .env.example .env.local
   ```

   On macOS or Linux:

   ```bash
   cp .env.example .env.local
   ```

2. Add your key to `.env.local`:

   ```dotenv
   OPENAI_API_KEY=your_api_key_here
   OPENAI_MODEL=gpt-5.6-luna
   ```

3. Restart the development server:

   ```bash
   npm run dev
   ```

`OPENAI_MODEL` is optional and defaults to `gpt-5.6-luna`. Never rename the key to use a `NEXT_PUBLIC_` prefix. `.env.local` is ignored by Git.

## Privacy and prototype scope

- The API receives only the thought submitted for organization.
- Thoughts and organized results are stored in `localStorage` on the current browser.
- There are no accounts, analytics, cloud database, or cross-device sync in this prototype.
- Production returns a configuration error when no API key is present rather than silently serving mock output.

## Verify a production build

```bash
npm run lint
npm run build
```

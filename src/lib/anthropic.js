const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY

export class LumenAPIError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'LumenAPIError'
    this.status = status
  }
}

export function cleanModelJsonResponse(raw) {
  let text = raw.trim()
  text = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim()
  return text
}

async function _fetchClaude(prompt) {
  if (!API_KEY || API_KEY === 'your_anthropic_api_key_here') {
    throw new LumenAPIError(
      'No API key found. Add VITE_ANTHROPIC_API_KEY to your .env file.',
      401
    )
  }

  let response
  try {
    response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-5',
        max_tokens: 4096,
        messages: [{ role: 'user', content: prompt }],
      }),
    })
  } catch (networkErr) {
    throw new LumenAPIError('Network error — check your connection and try again.', 0)
  }

  if (!response.ok) {
    const errorText = await response.text()
    if (response.status === 401) throw new LumenAPIError('Invalid API key. Check your VITE_ANTHROPIC_API_KEY.', 401)
    if (response.status === 429) throw new LumenAPIError('Rate limit reached. Wait a moment and try again.', 429)
    throw new LumenAPIError(`API error ${response.status}: ${errorText.slice(0, 200)}`, response.status)
  }

  const data = await response.json()
  if (!data.content || !data.content[0] || !data.content[0].text) {
    throw new LumenAPIError('Unexpected API response shape — no content returned.', 500)
  }

  return data.content[0].text
}

// Returns cleaned raw text without JSON parsing — used by ranking pipeline
export async function callClaudeText(prompt) {
  const raw = await _fetchClaude(prompt)
  return cleanModelJsonResponse(raw)
}

// Returns parsed JSON — used by result integration pipeline
export async function callClaude(prompt) {
  const raw = await _fetchClaude(prompt)
  const cleaned = cleanModelJsonResponse(raw)

  try {
    return JSON.parse(cleaned)
  } catch {
    const arrayMatch = cleaned.match(/\[[\s\S]*\]/)
    const objectMatch = cleaned.match(/\{[\s\S]*\}/)
    const match = arrayMatch || objectMatch
    if (match) {
      try { return JSON.parse(match[0]) } catch { /* fall through */ }
    }
    throw new LumenAPIError('Could not parse API response as JSON. The model returned unexpected output.', 500)
  }
}

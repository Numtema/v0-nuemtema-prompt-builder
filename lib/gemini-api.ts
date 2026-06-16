import type { ReasoningData } from "@/types/reasoning"

export async function generateReasoning(prompt: string, apiKey: string): Promise<ReasoningData> {
  const response = await fetch("/api/generate-reasoning", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt, apiKey }),
  })

  if (!response.ok) {
    const errorText = await response.text()

    let error
    try {
      error = JSON.parse(errorText)
    } catch {
      error = { error: errorText }
    }

    throw new Error(error.error || `Erreur HTTP ${response.status}`)
  }

  return response.json()
}

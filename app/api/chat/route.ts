import { GoogleGenerativeAI } from "@google/generative-ai"

export async function POST(request: Request) {
  try {
    const { message } = await request.json()

    if (!message || !message.trim()) {
      return Response.json({ error: "Message is required" }, { status: 400 })
    }

    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      console.error("[v0] GEMINI_API_KEY is not set in environment variables")
      return Response.json(
        {
          error: "Gemini API key not configured. Please add GEMINI_API_KEY to your Vercel environment variables.",
        },
        { status: 500 },
      )
    }

    const client = new GoogleGenerativeAI(apiKey)
    const model = client.getGenerativeModel({ model: "gemini-2.0-flash" })

    console.log("[v0] Sending request to Gemini API with message:", message.substring(0, 50))
    const result = await model.generateContent(message)
    const response = result.response
    const text = response.text()

    console.log("[v0] Successfully received response from Gemini")
    return Response.json({ reply: text })
  } catch (error) {
    console.error("[v0] Gemini API error:", error instanceof Error ? error.message : error)

    const errorMessage = error instanceof Error ? error.message : "Unknown error"
    return Response.json(
      {
        error: "Failed to get response from Gemini AI",
        details: errorMessage,
      },
      { status: 500 },
    )
  }
}

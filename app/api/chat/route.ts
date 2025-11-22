import { GoogleGenerativeAI } from "@google/generative-ai"

export async function POST(request: Request) {
  try {
    const { message } = await request.json()

    if (!message || !message.trim()) {
      return Response.json({ error: "Message is required" }, { status: 400 })
    }

    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return Response.json(
        {
          error: "Gemini API key not configured. Please add GEMINI_API_KEY to your environment variables.",
        },
        { status: 500 },
      )
    }

    const client = new GoogleGenerativeAI(apiKey)
    const model = client.getGenerativeModel({ model: "gemini-2.0-flash" })

    const result = await model.generateContent(message)
    const response = result.response
    const text = response.text()

    return Response.json({ reply: text })
  } catch (error) {
    console.error("[v0] Gemini API error:", error)
    return Response.json({ error: "Failed to get response from Gemini AI" }, { status: 500 })
  }
}

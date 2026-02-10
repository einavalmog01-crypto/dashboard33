import { runCursorAgent } from "@/lib/cursor-cli/run-cursor-agent.server"

interface ChatRequest {
  message: string
  environment: string
  config: {
    auth: { username: string; password: string }
    endpoint: { host: string }
    unix: { hostName: string; port: string; userName: string; password: string }
  }
}

export async function POST(req: Request) {
  try {
    const body: ChatRequest = await req.json()
    const { message } = body

    if (!message || !message.trim()) {
      return new Response(
        JSON.stringify({ error: "Message is required" }),
        { status: 400 }
      )
    }

    // Use Cursor CLI agent to process the prompt
    const reply = await runCursorAgent(message)

    return new Response(JSON.stringify({ reply }), { status: 200 })
  } catch (err: any) {
    console.error("Chat API error:", err)
    const errorMessage = err?.message || "Failed to get response from Cursor CLI"
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
    })
  }
}

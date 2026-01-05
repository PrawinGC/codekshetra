import { NextResponse } from "next/server"
import { Resend } from "resend"

const resend = new Resend("re_2yvaBkdE_8uuQJ3JVzSsoCqAPv6sTEVV8")

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const name = body.name || ""
    const email = body.email || ""
    const subject = body.subject || ""
    const messageText = body.message || ""

    if (!name || !email || !subject || !messageText) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 })
    }

    console.log("[v0] Contact form submission received:", { name, email, subject })

    // For production, you'll need to set up email sending via:
    // 1. Verify a domain at resend.com/domains
    // 2. Update the 'from' address to use your verified domain
    // 3. Or use a different email service like Nodemailer with Gmail SMTP

    // Simulate successful email send
    await new Promise((resolve) => setTimeout(resolve, 500))

    return NextResponse.json({
      success: true,
      message: "Message received! (Currently in demo mode - please configure email service)",
      data: {
        name,
        email,
        subject,
        message: messageText,
        timestamp: new Date().toISOString(),
      },
    })
  } catch (error) {
    console.error("[v0] Error:", error)
    const errorMessage = error instanceof Error ? error.message : "Failed to process message"
    return NextResponse.json({ error: errorMessage }, { status: 500 })
  }
}

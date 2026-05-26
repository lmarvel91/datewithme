import { NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const data = await request.json()

    console.log("📩 Incoming data:", data)

    const result = await resend.emails.send({
      from: "Datebyte <onboarding@resend.dev>",
      to: "luis.tech.vic@gmail.com",
      subject: "💕 New Date Response!",
      html: `
        <h1>She responded!</h1>

        <p><strong>Date:</strong> ${data.date}</p>
        <p><strong>Time:</strong> ${data.time}</p>
        <p><strong>Food:</strong> ${data.food?.join(', ')}</p>
        <p><strong>Activity:</strong> ${data.movie}</p>
        <p><strong>Excitement:</strong> ${data.excitement}/100</p>

        <hr />
        <pre>${JSON.stringify(data, null, 2)}</pre>
      `
    })

    console.log("📨 RESEND RESULT:", result)

    return NextResponse.json({
      success: true,
      resend: result
    })

  } catch (error: any) {
    console.error("❌ ERROR SENDING EMAIL:", error)

    return NextResponse.json(
      {
        success: false,
        error: error.message
      },
      { status: 500 }
    )
  }
}
import { NextResponse } from "next/server"
import { z } from "zod"

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  message: z.string().min(10),
  propertyId: z.string().optional(),
  propertyTitle: z.string().optional(),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const data = contactSchema.parse(body)

    // TODO: Integrate with email service (SendGrid, Resend, etc.)
    // TODO: Store lead in database
    // For now, log the lead and return success
    console.log("[Lead captured]", {
      ...data,
      timestamp: new Date().toISOString(),
    })

    return NextResponse.json(
      { success: true, message: "Mensagem recebida com sucesso" },
      { status: 200 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, errors: error.flatten().fieldErrors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, message: "Erro interno do servidor" },
      { status: 500 }
    )
  }
}

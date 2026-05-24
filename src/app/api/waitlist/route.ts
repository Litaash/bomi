import { NextRequest, NextResponse } from "next/server"

import {
  AirtableConfigError,
  createWaitlistRecord,
  findWaitlistRecordByEmail,
  getDisplayWaitlistCount,
} from "@/lib/airtable"
import { waitlistSignupSchema } from "@/lib/validation"

export const dynamic = "force-dynamic"

export async function GET() {
  const count = await getDisplayWaitlistCount()

  return NextResponse.json({ count })
}

export async function POST(request: NextRequest) {
  const payload = await request.json().catch(() => null)
  const parsed = waitlistSignupSchema.safeParse(payload)

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid email address." },
      { status: 400 }
    )
  }

  try {
    const { email } = parsed.data
    const existingRecord = await findWaitlistRecordByEmail(email)

    if (!existingRecord) {
      await createWaitlistRecord({
        email,
        userAgent: request.headers.get("user-agent") ?? "Unknown",
      })
    }

    const count = await getDisplayWaitlistCount()

    return NextResponse.json({
      alreadyJoined: Boolean(existingRecord),
      count,
      message: existingRecord
        ? "This email is already on the waitlist."
        : "Thanks! You're on the waitlist.",
    })
  } catch (error) {
    if (error instanceof AirtableConfigError) {
      return NextResponse.json(
        {
          error:
            "Airtable is not configured yet. Add AIRTABLE_API_KEY and AIRTABLE_BASE_ID.",
        },
        { status: 503 }
      )
    }

    return NextResponse.json(
      { error: "Could not save your email. Please try again." },
      { status: 500 }
    )
  }
}

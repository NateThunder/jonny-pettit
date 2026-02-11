import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const payload = await request.json();

  // TODO: Integrate with email provider (Resend/SendGrid/Postmark) and persist leads.
  return NextResponse.json(
    {
      ok: true,
      message: "Contact request received",
      received: payload,
    },
    { status: 200 },
  );
}

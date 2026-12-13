import { NextResponse } from "next/server";
import { siteService } from "@/services/site.service";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, errors: { message: ["Corps de requête invalide"] } },
      { status: 400 }
    );
  }

  const result = await siteService.submitContactMessage(body);
  if (!result.success) {
    return NextResponse.json({ success: false, errors: result.errors }, { status: 422 });
  }
  return NextResponse.json({ success: true, id: result.id }, { status: 201 });
}

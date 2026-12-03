import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      message: "Internal Server Error",
    },
    {
      status: 500,
    }
  );
}
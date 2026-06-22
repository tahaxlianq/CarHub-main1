import { connectToDB } from '@/utils/database';
import { NextResponse } from 'next/server';

// This forces Next.js to run the code live instead of caching it!
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await connectToDB();
    return NextResponse.json({ message: "Successfully triggered MongoDB connection!" });
  } catch (error) {
    return NextResponse.json({ message: "Failed to connect", error });
  }
}
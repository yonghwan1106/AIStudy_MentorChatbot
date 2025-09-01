import { NextRequest, NextResponse } from 'next/server';
import { getChatResponse } from '@/lib/upstage';

export async function POST(request: NextRequest) {
  try {
    const { message, context } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required and must be a string' },
        { status: 400 }
      );
    }

    const response = await getChatResponse(message, context);

    return NextResponse.json({ 
      response,
      success: true 
    });

  } catch (error) {
    console.error('Chat API Error:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to get chat response',
        success: false
      },
      { status: 500 }
    );
  }
}
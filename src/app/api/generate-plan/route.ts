import { NextRequest, NextResponse } from 'next/server';
import { generateLearningPlan } from '@/lib/upstage';

export async function POST(request: NextRequest) {
  try {
    const { goal, availableHours, preferredTech, level, duration } = await request.json();

    // Validate required fields
    if (!goal || !availableHours || !preferredTech || !level || !duration) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Validate field types and values
    if (typeof goal !== 'string' || goal.trim().length === 0) {
      return NextResponse.json(
        { error: 'Goal must be a non-empty string' },
        { status: 400 }
      );
    }

    if (typeof availableHours !== 'number' || availableHours < 1 || availableHours > 40) {
      return NextResponse.json(
        { error: 'Available hours must be between 1 and 40' },
        { status: 400 }
      );
    }

    if (!Array.isArray(preferredTech) || preferredTech.length === 0) {
      return NextResponse.json(
        { error: 'Preferred tech must be a non-empty array' },
        { status: 400 }
      );
    }

    if (!['beginner', 'intermediate', 'advanced'].includes(level)) {
      return NextResponse.json(
        { error: 'Level must be beginner, intermediate, or advanced' },
        { status: 400 }
      );
    }

    if (typeof duration !== 'number' || duration < 1) {
      return NextResponse.json(
        { error: 'Duration must be a positive number' },
        { status: 400 }
      );
    }

    const plan = await generateLearningPlan(
      goal,
      availableHours,
      preferredTech,
      level,
      duration
    );

    return NextResponse.json({ 
      plan,
      success: true 
    });

  } catch (error) {
    console.error('Generate Plan API Error:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to generate learning plan',
        success: false
      },
      { status: 500 }
    );
  }
}
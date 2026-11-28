import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const teachers = await prisma.teacher.findMany({ orderBy: { name: 'asc' } })
    return NextResponse.json(teachers)
  } catch {
    return NextResponse.json({ error: 'Failed to fetch teachers' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session || (session.user.role !== 'ADMIN' && session.user.role !== 'EDITOR')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { name, title, specialty, email, photo, role } = body

    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 })
    }

    // Validate role is one of the enum values
    const validRoles = ['COORDINATOR', 'CAREER_COMMISSION_MEMBER', 'EVALUATION_COMMISSION_MEMBER', 'PAO_TUTOR'] as const
    const validRole = validRoles.includes(role as any) ? role : 'COORDINATOR'

    const teacher = await prisma.teacher.create({
      data: { name, title: title || null, specialty: specialty || null, email: email || null, photo: photo || null, role: validRole },
    })

    return NextResponse.json(teacher, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create teacher' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await auth()
    if (!session || (session.user.role !== 'ADMIN' && session.user.role !== 'EDITOR')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const body = await request.json()
    const { name, title, specialty, email, photo, role } = body

    if (!id || !name) {
      return NextResponse.json({ error: 'Name and ID are required' }, { status: 400 })
    }

    // Validate role is one of the enum values
    const validRoles = ['COORDINATOR', 'CAREER_COMMISSION_MEMBER', 'EVALUATION_COMMISSION_MEMBER', 'PAO_TUTOR'] as const
    const validRole = validRoles.includes(role as any) ? role : 'COORDINATOR'

    const teacher = await prisma.teacher.update({
      where: { id },
      data: { name, title: title || null, specialty: specialty || null, email: email || null, photo: photo || null, role: validRole },
    })

    return NextResponse.json(teacher)
  } catch {
    return NextResponse.json({ error: 'Failed to update teacher' }, { status: 500 })
  }
}

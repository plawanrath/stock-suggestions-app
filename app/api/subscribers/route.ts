import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET() {
    const subscribers = await prisma.subscriber.findMany({
        orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(subscribers)
}

export async function POST(request: Request) {
    try {
        const { email } = await request.json()
        if (!email) {
            return NextResponse.json({ error: 'Email is required' }, { status: 400 })
        }
        const subscriber = await prisma.subscriber.create({
            data: { email },
        })
        return NextResponse.json(subscriber)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create subscriber' }, { status: 500 })
    }
}

export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')
        if (!id) {
            return NextResponse.json({ error: 'ID is required' }, { status: 400 })
        }
        await prisma.subscriber.delete({
            where: { id: parseInt(id) },
        })
        return NextResponse.json({ success: true })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete subscriber' }, { status: 500 })
    }
}

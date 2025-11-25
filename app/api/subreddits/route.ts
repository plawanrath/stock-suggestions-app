import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET() {
    const subreddits = await prisma.subreddit.findMany({
        orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(subreddits)
}

export async function POST(request: Request) {
    try {
        const { name } = await request.json()
        if (!name) {
            return NextResponse.json({ error: 'Name is required' }, { status: 400 })
        }
        const subreddit = await prisma.subreddit.create({
            data: { name },
        })
        return NextResponse.json(subreddit)
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create subreddit' }, { status: 500 })
    }
}

export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')
        if (!id) {
            return NextResponse.json({ error: 'ID is required' }, { status: 400 })
        }
        await prisma.subreddit.delete({
            where: { id: parseInt(id) },
        })
        return NextResponse.json({ success: true })
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete subreddit' }, { status: 500 })
    }
}

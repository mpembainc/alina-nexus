import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET() {
  try {
    const images = await prisma.galleryImage.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(images)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch images' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { url, title } = body

    if (!url || !title) {
      return NextResponse.json({ error: 'URL and Title are required' }, { status: 400 })
    }

    const image = await prisma.galleryImage.create({
      data: { url, title },
    })

    return NextResponse.json(image)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create image' }, { status: 500 })
  }
}

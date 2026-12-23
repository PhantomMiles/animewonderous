import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const ids = body?.ids;

    if (!Array.isArray(ids) || ids.length > 50 || ids.some((id: unknown) => typeof id !== 'string')) {
      return NextResponse.json({ error: 'Invalid product list' }, { status: 400 });
    }

    const products = await prisma.product.findMany({
      where: { id: { in: ids }, isPublished: true },
      select: {
        id: true,
        name: true,
        category: true,
        price: true,
        currency: true,
        rating: true,
        images: true,
        description: true,
        stock: true,
        tags: true,
      },
    });

    return NextResponse.json({ products });
  } catch (error) {
    console.error('Cart product refresh failed:', error);
    return NextResponse.json({ error: 'Could not refresh cart prices' }, { status: 500 });
  }
}

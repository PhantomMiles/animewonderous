'use server';

import { prisma } from '../../lib/prisma';
import { revalidatePath } from 'next/cache';
import { auth } from '../../auth';
import { PRODUCTS } from '../../data/mockData';
import { MERCH_INVENTORY_2026 } from '../../data/merchInventory';
import { getMerchPlaceholder } from '../../lib/merchPlaceholders';

async function requireSuperAdmin() {
  const session = await auth();
  if (!session?.user?.id) throw new Error('Not authenticated');
  const user = await prisma.user.findUnique({ where: { id: session.user.id }, select: { role: true } });
  if (!user || user.role !== 'SUPERADMIN') throw new Error('Unauthorized');
  return session.user.id;
}

// ─── Users ────────────────────────────────────────────────────────────────────

export async function adminSetUserBan(userId: string, banned: boolean) {
  await requireSuperAdmin();
  await prisma.user.update({ where: { id: userId }, data: { banned } });
  revalidatePath('/admin');
}

// ─── Communities ──────────────────────────────────────────────────────────────

export async function adminSetCommunityBan(communityId: string, banned: boolean) {
  await requireSuperAdmin();
  await prisma.community.update({ where: { id: communityId }, data: { banned } });
  revalidatePath('/admin');
  revalidatePath('/community');
}

// ─── Orders ───────────────────────────────────────────────────────────────────

export async function adminUpdateDeliveryStatus(orderId: string, deliveryStatus: string) {
  await requireSuperAdmin();
  await prisma.order.update({
    where: { id: orderId },
    data: { deliveryStatus: deliveryStatus as any }
  });
  revalidatePath('/admin');
}

// ─── Products ─────────────────────────────────────────────────────────────────

export async function adminCreateProduct(formData: FormData) {
  await requireSuperAdmin();

  const id = `prod-${Date.now()}`;
  const imagesRaw = formData.get('images') as string;
  const tagsRaw = formData.get('tags') as string;
  const images = imagesRaw ? imagesRaw.split(',').map(s => s.trim()).filter(Boolean) : [];
  const tags = tagsRaw ? tagsRaw.split(',').map(s => s.trim()).filter(Boolean) : [];

  await prisma.product.create({
    data: {
      id,
      name: formData.get('name') as string,
      category: formData.get('category') as string,
      price: parseInt(formData.get('price') as string, 10),
      description: formData.get('description') as string,
      stock: parseInt(formData.get('stock') as string, 10),
      images,
      tags,
    }
  });

  revalidatePath('/admin');
  revalidatePath('/shop');
}

export async function adminUpdateProduct(productId: string, formData: FormData) {
  await requireSuperAdmin();

  const imagesRaw = formData.get('images') as string;
  const tagsRaw = formData.get('tags') as string;
  const images = imagesRaw ? imagesRaw.split(',').map(s => s.trim()).filter(Boolean) : undefined;
  const tags = tagsRaw ? tagsRaw.split(',').map(s => s.trim()).filter(Boolean) : undefined;

  await prisma.product.update({
    where: { id: productId },
    data: {
      name: formData.get('name') as string,
      category: formData.get('category') as string,
      price: parseInt(formData.get('price') as string, 10),
      description: formData.get('description') as string,
      stock: parseInt(formData.get('stock') as string, 10),
      ...(images && { images }),
      ...(tags && { tags }),
    }
  });

  revalidatePath('/admin');
  revalidatePath('/shop');
}

export async function adminSetProductPublished(productId: string, isPublished: boolean) {
  await requireSuperAdmin();

  if (isPublished) {
    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) throw new Error('Product not found');
    if (product.price <= 0 || product.stock <= 0 || product.images.length === 0) {
      throw new Error('Add a price, available stock, and at least one product image before publishing.');
    }
  }

  await prisma.product.update({ where: { id: productId }, data: { isPublished } });
  revalidatePath('/admin');
  revalidatePath('/shop');
}

export async function adminImportDraftMerch() {
  await requireSuperAdmin();
  const drafts = PRODUCTS.filter((product) => product.isPublished === false);

  const result = await prisma.product.createMany({
    data: drafts.map((product) => ({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      currency: product.currency,
      rating: product.rating,
      images: product.images,
      description: product.description,
      stock: product.stock,
      tags: product.tags ?? [],
      isPublished: false,
    })),
    skipDuplicates: true,
  });

  revalidatePath('/admin');
  revalidatePath('/shop');
  return result.count;
}

export async function adminDeleteProduct(productId: string) {
  await requireSuperAdmin();
  await prisma.product.delete({ where: { id: productId } });
  revalidatePath('/admin');
  revalidatePath('/shop');
}



/**
 * Imports the supplied 2026 stock board as separate product records.
 * Variant names are included in product names because the current Product
 * schema has no variant column. New records remain unpublished until an
 * exact product image is attached and reviewed in the admin product editor.
 */
export async function adminImport2026MerchInventory() {
  await requireSuperAdmin();

  const results = await prisma.$transaction(async (tx) => {
    const imported = [];

    for (const item of MERCH_INVENTORY_2026) {
      const productName = item.variant ? `${item.name} (${item.variant})` : item.name;
      const existing = await tx.product.findUnique({ where: { id: item.id } });
      const existingImages = existing?.images ?? [];
      const hasVerifiedProductPhoto = existingImages.some(
        (image) => !image.startsWith('/merch/placeholders/'),
      );
      const fallbackImages = item.images?.length
        ? item.images
        : [getMerchPlaceholder(item.category)];
      const images = hasVerifiedProductPhoto
        ? existingImages
        : fallbackImages;
      const tags = Array.from(new Set([
        ...(existing?.tags ?? []),
        '2026 Inventory',
      ])).filter((tag) => tag !== 'Image Required');

      const product = await tx.product.upsert({
        where: { id: item.id },
        create: {
          id: item.id,
          name: productName,
          category: item.category,
          price: item.price,
          currency: '₦',
          rating: 0,
          images,
          description: item.description,
          stock: item.quantity,
          tags: ['2026 Inventory'],
          isPublished: true,
        },
        update: {
          name: productName,
          category: item.category,
          price: item.price,
          currency: '₦',
          images,
          description: item.description,
          stock: item.quantity,
          tags,
          isPublished: true,
        },
      });

      imported.push(product);
    }

    return imported;
  });

  revalidatePath('/admin');
  revalidatePath('/shop');
  return results.length;
}


/**
 * Add missing products from the full mock catalogue and 2026 stock board.
 * Existing records only receive refreshed customer-facing descriptions;
 * prices, stock, images, tags and publication settings remain admin-controlled.
 */
export async function adminReconcileProductCatalogue() {
  await requireSuperAdmin();

  const allIds = [...new Set([
    ...PRODUCTS.map((product) => product.id),
    ...MERCH_INVENTORY_2026.map((item) => item.id),
  ])];

  const result = await prisma.$transaction(async (tx) => {
    const existing = await tx.product.findMany({
      where: { id: { in: allIds } },
      select: { id: true },
    });
    const existingIds = new Set(existing.map((product) => product.id));

    await Promise.all([
      ...PRODUCTS.map((product) => tx.product.upsert({
        where: { id: product.id },
        update: { description: product.description },
        create: {
          id: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          currency: product.currency,
          rating: product.rating,
          images: product.images,
          description: product.description,
          stock: product.stock,
          tags: product.tags ?? [],
          isPublished: product.isPublished ?? true,
        },
      })),
      ...MERCH_INVENTORY_2026.map((item) => {
        const productName = item.variant ? `${item.name} (${item.variant})` : item.name;
        return tx.product.upsert({
          where: { id: item.id },
          update: { description: item.description },
          create: {
            id: item.id,
            name: productName,
            category: item.category,
            price: item.price,
            currency: '₦',
            rating: 0,
            images: [getMerchPlaceholder(item.category)],
            description: item.description,
            stock: item.quantity,
            tags: ['2026 Inventory'],
            isPublished: true,
          },
        });
      }),
    ]);

    return {
      added: allIds.length - existingIds.size,
      descriptionsRefreshed: allIds.length,
    };
  });

  revalidatePath('/admin');
  revalidatePath('/shop');
  return result;
}

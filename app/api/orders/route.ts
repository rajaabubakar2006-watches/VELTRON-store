import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { products } from '@/lib/products';

export const runtime = 'nodejs';
const supabase = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });

export async function POST(request: NextRequest) {
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      return NextResponse.json({ error: 'Online ordering is not configured yet.' }, { status: 503 });
    }
    const body = await request.json();
    const customer = body?.customer;
    const rawItems = body?.items;
    if (!customer || !['name', 'phone', 'city', 'address'].every((k) => typeof customer[k] === 'string' && customer[k].trim().length > 0)) {
      return NextResponse.json({ error: 'Please complete all delivery details.' }, { status: 400 });
    }
    if (!Array.isArray(rawItems) || rawItems.length < 1 || rawItems.length > 20) {
      return NextResponse.json({ error: 'Your bag is empty or contains too many items.' }, { status: 400 });
    }
    const slugs = rawItems.map((item: { slug?: string }) => item.slug).filter((x): x is string => typeof x === 'string');
    const { data: stockRows, error: stockError } = await supabase().from('product_inventory').select('product_slug,available').in('product_slug', slugs);
    if (stockError) return NextResponse.json({ error: 'We could not verify product availability. Please try again shortly.' }, { status: 503 });
    const unavailable = new Set((stockRows || []).filter((row: { available: boolean }) => !row.available).map((row: { product_slug: string }) => row.product_slug));
    const items = rawItems.map((item: { slug?: string; qty?: number }) => {
      if (item.slug && unavailable.has(item.slug)) throw new Error('One of the selected watches is currently unavailable. Please remove it from your bag.');
      const product = products.find((p) => p.slug === item.slug);
      const qty = Number(item.qty);
      if (!product || !Number.isInteger(qty) || qty < 1 || qty > 10) throw new Error('One of the selected products or quantities is invalid.');
      return { slug: product.slug, name: product.name, qty, unit_price: product.price, line_total: product.price * qty };
    });
    const total = items.reduce((sum, item) => sum + item.line_total, 0);
    const orderNumber = crypto.randomUUID();
    const { error } = await supabase().from('orders').insert({
      order_number: orderNumber,
      customer_name: customer.name.trim().slice(0, 120),
      phone: customer.phone.trim().slice(0, 40),
      city: customer.city.trim().slice(0, 100),
      address: customer.address.trim().slice(0, 1000),
      items,
      total,
      status: 'pending',
      whatsapp_status: 'not_confirmed',
      is_demo: false,
    });
    if (error) {
      console.error('Order insert failed:', error.message);
      return NextResponse.json({ error: 'We could not save your order. Please try again or contact us on WhatsApp.' }, { status: 500 });
    }
    return NextResponse.json({ orderNumber, total, items }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unable to process this order.' }, { status: 400 });
  }
}

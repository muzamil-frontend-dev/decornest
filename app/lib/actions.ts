'use server';

import { revalidatePath } from 'next/cache';
import { createSupabaseAdminClient, getCurrentUser } from '@/lib/supabase-server';
import { calculateTotals, PAYMENT_METHODS, ShippingAddress } from '@/lib/checkout';

// Writes use the service role key, so every action checks the user from the
// session cookie and never trusts ids, prices or totals sent by the browser.
const supabase = createSupabaseAdminClient();

// Review Actions
export async function submitReview(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, message: 'Please sign in to leave a review' };
  }

  const productId = formData.get('productId');
  const rating = Number(formData.get('rating'));
  const comment = String(formData.get('comment') ?? '').trim();

  if (typeof productId !== 'string' || !productId) {
    return { success: false, message: 'Invalid product' };
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { success: false, message: 'Rating must be between 1 and 5' };
  }

  try {
    const { data: product, error: productError } = await supabase
      .from('products')
      .select('slug')
      .eq('id', productId)
      .maybeSingle();

    if (productError) throw productError;
    if (!product) return { success: false, message: 'Product not found' };

    const { error } = await supabase.from('reviews').insert({
      product_id: productId,
      user_id: user.id,
      rating,
      comment: comment || null,
    });

    if (error) {
      if (error.code === '23505') {
        return { success: false, message: 'You have already reviewed this product' };
      }
      throw error;
    }

    const { error: ratingError } = await supabase.rpc('update_product_rating', {
      product_id_param: productId,
    });
    if (ratingError) console.error('Failed to update product rating:', ratingError);

    revalidatePath(`/products/${product.slug}`);
    return { success: true, message: 'Review submitted successfully!' };
  } catch (error) {
    console.error('Database Error:', error);
    return { success: false, message: 'Failed to submit review' };
  }
}

// Order Actions
type OrderResult =
  | { success: true; orderId: string }
  | { success: false; orderId: null; message: string };

export async function createOrder(formData: FormData): Promise<OrderResult> {
  const fail = (message: string): OrderResult => ({ success: false, orderId: null, message });

  const user = await getCurrentUser();
  if (!user) return fail('Please sign in to place an order');

  let shippingAddress: ShippingAddress;
  let requestedItems: Array<{ productId: string; quantity: number }>;
  try {
    shippingAddress = JSON.parse(String(formData.get('shippingAddress')));
    requestedItems = JSON.parse(String(formData.get('items')));
  } catch {
    return fail('Invalid order data');
  }

  const paymentMethod = String(formData.get('paymentMethod'));
  if (!(PAYMENT_METHODS as readonly string[]).includes(paymentMethod)) {
    return fail('Invalid payment method');
  }

  const requiredFields: Array<keyof ShippingAddress> = [
    'fullName', 'address', 'city', 'state', 'zipCode', 'country', 'phone',
  ];
  if (
    !shippingAddress ||
    requiredFields.some((f) => typeof shippingAddress[f] !== 'string' || !shippingAddress[f].trim())
  ) {
    return fail('Please complete your shipping address');
  }

  if (
    !Array.isArray(requestedItems) ||
    requestedItems.length === 0 ||
    requestedItems.some(
      (i) => typeof i?.productId !== 'string' || !Number.isInteger(i.quantity) || i.quantity < 1
    )
  ) {
    return fail('Your cart is empty or invalid');
  }

  try {
    // Look up real prices and stock: the browser's copy of the cart may be stale or edited.
    const productIds = Array.from(new Set(requestedItems.map((i) => i.productId)));
    const { data: products, error: productsError } = await supabase
      .from('products')
      .select('id, name, price, discount_price, stock_quantity')
      .in('id', productIds);

    if (productsError) throw productsError;

    const productMap = new Map((products ?? []).map((p) => [p.id as string, p]));
    const orderLines: Array<{ product_id: string; quantity: number; price: number }> = [];

    for (const item of requestedItems) {
      const product = productMap.get(item.productId);
      if (!product) return fail('One of the products in your cart is no longer available');
      if (item.quantity > product.stock_quantity) {
        return fail(`Only ${product.stock_quantity} left of ${product.name}`);
      }
      orderLines.push({
        product_id: item.productId,
        quantity: item.quantity,
        price: Number(product.discount_price ?? product.price),
      });
    }

    const subtotal = orderLines.reduce((sum, l) => sum + l.price * l.quantity, 0);
    const { total } = calculateTotals(subtotal);

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: user.id,
        total_amount: total,
        shipping_address: shippingAddress,
        payment_method: paymentMethod,
        status: 'pending',
        payment_status: 'pending',
      })
      .select('id')
      .single();

    if (orderError) throw orderError;
    if (!order) throw new Error('Order not created');

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderLines.map((l) => ({ ...l, order_id: order.id })));

    if (itemsError) {
      // Don't leave an order with no items behind.
      await supabase.from('orders').delete().eq('id', order.id);
      throw itemsError;
    }

    revalidatePath('/account');
    return { success: true, orderId: order.id as string };
  } catch (error) {
    console.error('Database Error:', error);
    return fail('Failed to create order');
  }
}

// Newsletter Actions
export async function subscribeToNewsletter(formData: FormData) {
  try {
    const email = String(formData.get('email') ?? '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { success: false, message: 'Please enter a valid email address' };
    }

    const { error } = await supabase.from('newsletter_subscribers').insert({ email });

    if (error) {
      if (error.code === '23505') {
        return { success: false, message: "You're already subscribed!" };
      }
      throw error;
    }

    return { success: true, message: 'Thank you for subscribing!' };
  } catch (error) {
    console.error('Database Error:', error);
    return { success: false, message: 'Something went wrong. Please try again.' };
  }
}

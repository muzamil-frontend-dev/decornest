"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/store/cartStore";
import { Button } from "@/components/ui/button";
import { XMarkIcon, MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";

interface CartSidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function CartSidebar({ open, onClose }: CartSidebarProps) {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();

  const subtotal = getTotalPrice();
  const tax = subtotal * 0.1;
  const shipping = subtotal >= 299 ? 0 : 29.99;
  const total = subtotal + tax + shipping;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md h-full left-auto right-0 translate-x-0 sm:rounded-none p-0">
        <div className="flex flex-col h-full">
          <div className="p-6 border-b">
            <div className="flex items-center justify-between">
              <DialogTitle className="text-2xl font-bold">Shopping Cart</DialogTitle>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <DialogDescription className="text-sm text-gray-600 mt-1">
              {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
            </DialogDescription>
          </div>

          {cart.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <svg
                  className="w-12 h-12 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Your cart is empty</h3>
              <p className="text-gray-600 mb-6">Add some furniture to get started!</p>
              <Link href="/products">
                <Button onClick={onClose}>Shop Now</Button>
              </Link>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto p-6">
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-4 pb-4 border-b">
                      <div className="relative w-20 h-20 flex-shrink-0 bg-gray-100 rounded">
                        <Image
                          src={item.images[0] || '/products/modern-sofa.jpeg'}
                          alt={item.name}
                          fill
                          className="object-cover rounded"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <Link 
                          href={`/products/${item.slug}`}
                          onClick={onClose}
                          className="font-semibold hover:text-blue-600 block truncate"
                        >
                          {item.name}
                        </Link>
                        <div className="text-sm text-gray-600 mt-1">
                          ${item.discount_price || item.price} each
                        </div>
                        
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <MinusIcon className="h-4 w-4" />
                          </button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:bg-gray-100 rounded"
                            disabled={item.quantity >= item.stock_quantity}
                          >
                            <PlusIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="ml-auto text-red-600 hover:text-red-800 text-sm"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      
                      <div className="text-right font-semibold">
                        ${((item.discount_price || item.price) * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                {cart.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-sm text-red-600 hover:text-red-800 mt-4"
                  >
                    Clear Cart
                  </button>
                )}
              </div>

              <div className="border-t p-6 bg-gray-50">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax (10%)</span>
                    <span className="font-medium">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-medium">
                      {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  {subtotal < 299 && subtotal > 0 && (
                    <div className="text-xs text-blue-600">
                      Add ${(299 - subtotal).toFixed(2)} more for free shipping!
                    </div>
                  )}
                </div>
                
                <div className="flex justify-between items-center mb-4 pt-4 border-t">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-2xl font-bold">${total.toFixed(2)}</span>
                </div>
                
                <Link href="/checkout" onClick={onClose}>
                  <Button size="lg" className="w-full mb-2">
                    Proceed to Checkout
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="w-full" onClick={onClose}>
                  Continue Shopping
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

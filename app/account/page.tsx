import Link from "next/link";
import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/supabase-server";
import { fetchUserOrders } from "@/app/lib/data";
import { Button } from "@/components/ui/button";
import { metadata as accountMetadata } from "./metadata";

export const metadata: Metadata = accountMetadata;
export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-sm text-center max-w-md">
          <h2 className="text-2xl font-bold mb-4">Sign In Required</h2>
          <p className="text-gray-600 mb-6">
            Please sign in to view your account
          </p>
          <Link href="/">
            <Button>Go to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const orders = await fetchUserOrders(user.id);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">My Account</h1>
          <p className="text-gray-600">{user.email}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="font-semibold text-lg mb-4">Account Menu</h2>
              <nav className="space-y-2">
                <a href="#orders" className="block p-2 hover:bg-gray-100 rounded">
                  My Orders
                </a>
                <Link href="/wishlist" className="block p-2 hover:bg-gray-100 rounded">
                  Wishlist
                </Link>
                <a href="#profile" className="block p-2 hover:bg-gray-100 rounded">
                  Profile Settings
                </a>
              </nav>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-bold mb-6" id="orders">Order History</h2>

              {orders.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-600 mb-4">No orders yet</p>
                  <Link href="/products">
                    <Button>Start Shopping</Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="border rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <p className="font-semibold">Order #{order.id.slice(0, 8)}</p>
                          <p className="text-sm text-gray-600">
                            {new Date(order.created_at).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-lg">${order.total_amount}</p>
                          <span className={`inline-block px-3 py-1 rounded-full text-sm ${
                            order.status === 'delivered' 
                              ? 'bg-green-100 text-green-800'
                              : order.status === 'cancelled'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </div>
                      </div>

                      <div className="text-sm text-gray-600">
                        <p>
                          <span className="font-medium">Ship to:</span>{' '}
                          {order.shipping_address.fullName}, {order.shipping_address.city}
                        </p>
                        <p>
                          <span className="font-medium">Payment:</span>{' '}
                          {order.payment_method?.replace('_', ' ') || 'N/A'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

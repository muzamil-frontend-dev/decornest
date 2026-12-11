import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Blog</h1>
          <p className="text-gray-600">Furniture tips, trends, and inspiration</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Coming Soon</h2>
          <p className="text-gray-600 mb-8">
            We're working on bringing you the best furniture tips, design inspiration, 
            and home decor ideas. Stay tuned!
          </p>
          <Link href="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

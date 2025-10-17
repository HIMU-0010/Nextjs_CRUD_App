export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-primary-neutral">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-primary-dark">Products</h1>
          <button
            className="bg-primary-green text-white px-4 py-2 rounded-md text-sm font-medium      
  hover:bg-primary-green/90 transition-colors"
          >
            Product Page
          </button>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-sm border">
          <p className="text-primary-dark/70">
            Product listing
          </p>
        </div>
      </div>
    </div>
  );
}

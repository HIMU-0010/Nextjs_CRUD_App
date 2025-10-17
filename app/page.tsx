export default function HomePage() {
    return (
      <main className="min-h-screen bg-primary-neutral p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-primary-dark mb-4">
            Products CRUD Application
          </h1>
          <p className="text-lg text-primary-dark/80">
            Welcome to the BitechX Products Management System
          </p>
          <div className="mt-8 p-6 bg-white rounded-lg shadow-sm border">
            <h2 className="text-2xl font-semibold text-primary-green mb-2">
              Getting Started
            </h2>
            <p className="text-primary-dark/70">
              This application will help you manage products with full CRUD operations.
            </p>
          </div>
        </div>
      </main>
    );
  }
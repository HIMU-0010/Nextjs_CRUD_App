'use client';

  import Link from 'next/link';
  import { usePathname } from 'next/navigation';

  export function Navbar() {
    const pathname = usePathname();

    const isActive = (path: string) => {
      if (path === '/products') {
        return pathname === '/products' || pathname.startsWith('/products/');
      }
      return pathname === path;
    };

    return (
      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/products" className="flex items-center">
              <h1 className="text-xl font-bold text-primary-green">
                BitechX Products
              </h1>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="/products"
                className={`text-sm font-medium transition-colors hover:text-primary-green ${
                  isActive('/products')
                    ? 'text-primary-green'
                    : 'text-primary-dark/70'
                }`}
              >
                Products
              </Link>
            </div>

            {/* Auth Section */}
            <div className="flex items-center space-x-4">
              <Link
                href="/login"
                className="bg-primary-green text-white px-4 py-2 rounded-md text-sm font-medium
  hover:bg-primary-green/90 transition-colors"
              >
                Login
              </Link>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-2">
              <Link
                href="/products"
                className={`text-sm font-medium transition-colors hover:text-primary-green ${
                  isActive('/products')
                    ? 'text-primary-green'
                    : 'text-primary-dark/70'
                }`}
              >
                Products
              </Link>
            </div>
          </div>
        </div>
      </nav>
    );
  }
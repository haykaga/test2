
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gray-800 p-4">
      <ul className="flex space-x-4">
        <li>
          <Link href="/dashboard" className="text-white hover:text-gray-300">
            Dashboard
          </Link>
        </li>
        <li>
          <Link href="/transactions" className="text-white hover:text-gray-300">
            Transactions
          </Link>
        </li>
        <li>
          <Link href="/categories" className="text-white hover:text-gray-300">
            Categories
          </Link>
        </li>
      </ul>
    </nav>
  );
}

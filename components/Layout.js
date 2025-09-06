import Link from 'next/link';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white border-b">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-block h-8 w-8 rounded bg-blue-600" />
            <h1 className="text-lg font-semibold">Intake System</h1>
          </div>
          <nav className="text-sm text-gray-600">
            <Link href="/" className="hover:text-gray-900">Home</Link>
          </nav>
        </div>
      </header>

      {/* Body with left nav */}
      <div className="mx-auto max-w-7xl px-4 py-6 grid grid-cols-12 gap-6">
  <aside className="col-span-12 md:col-span-3 lg:col-span-2">
          <nav className="space-y-1">
            <SidebarLink href="/" label="Landing" />
            <SidebarLink href="/consent" label="Data Consent" />
            <SidebarLink href="/chat" label="Chat Bot" />
            <SidebarLink href="/confirm" label="Confirmation" />
            <SidebarLink href="/status" label="Status" />
          </nav>
        </aside>

        <main className="col-span-12 md:col-span-9 lg:col-span-10">
          {children}
        </main>
      </div>
    </div>
  );
}

function SidebarLink({ href, label }) {
  return (
    <Link
      href={href}
      className="block rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
    >
      {label}
    </Link>
  );
}

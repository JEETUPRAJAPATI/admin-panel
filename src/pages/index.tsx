

// Page component exports
export { Dashboard } from './Dashboard';

export function Properties() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Properties</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your real estate portfolio
          </p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">
          Add Property
        </button>
      </div>

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="text-center">
            <div className="mx-auto h-12 w-12 text-gray-400 text-3xl">
              🏠
            </div>
            <h3 className="mt-2 text-sm font-medium text-gray-900">
              Properties coming soon
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Property management features will be available here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PropertyDetail() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900">Property Detail</h1>
    </div>
  );
}

export function Owners() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900">Property Owners</h1>
    </div>
  );
}

export function Tenants() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900">Tenants</h1>
    </div>
  );
}

export function Visits() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900">Property Visits</h1>
    </div>
  );
}

export function Reports() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900">Reports</h1>
    </div>
  );
}

export function Settings() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">404</h1>
        <p className="mt-2 text-lg text-gray-600">Page not found</p>
        <a
          href="/"
          className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Go back home
        </a>
      </div>
    </div>
  );
}
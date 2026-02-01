import { DataTableDemo } from "./components/DataTableDemo"

function App() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <div className="container mx-auto py-10 px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex flex-col gap-1 mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Payments
          </h1>
          <p className="text-muted-foreground text-lg">
            Manage and view your recent transaction history.
          </p>
        </div>

        <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
          <DataTableDemo />
        </div>
      </div>
    </div>
  )
}

export default App
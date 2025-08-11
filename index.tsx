import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg overflow-hidden shadow">
        <div className="relative h-44 md:h-72 w-full">
          <Image src="/clinic-welcome.jpg" alt="clinic" fill style={{ objectFit: 'cover' }} unoptimized />
        </div>
        <div className="p-4 md:p-6">
          <h1 className="text-2xl md:text-3xl font-bold">Welcome to CityCare Clinic</h1>
          <p className="text-gray-600 mt-2">Manage queues, book appointments, and handle doctor profiles — quick and easy.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/queue" className="px-4 py-2 bg-accent text-white rounded">Open Queue</Link>
            <Link href="/appointments" className="px-4 py-2 border rounded">Appointments</Link>
          </div>
        </div>
      </div>

      <section className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <div className="bg-white p-4 rounded shadow">
          <h4 className="text-sm text-gray-500">Next Patient</h4>
          <div className="mt-2 font-semibold text-xl">#12 — John Doe</div>
          <div className="text-sm text-gray-500 mt-1">Waiting — 10:00 AM</div>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h4 className="text-sm text-gray-500">Today's Appointments</h4>
          <div className="mt-2 font-semibold text-xl">8 Scheduled</div>
          <div className="text-sm text-gray-500 mt-1">2 Completed • 0 Canceled</div>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h4 className="text-sm text-gray-500">Doctors On Duty</h4>
          <div className="mt-2 font-semibold text-xl">3</div>
          <div className="text-sm text-gray-500 mt-1">View doctors to book</div>
        </div>
      </section>
    </div>
  )
}

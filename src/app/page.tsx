import KomoditasForm from '@/components/KomoditasForm'
import IrigasiForm from '@/components/IrigasiStatus'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-8 sm:p-16">
      <h1 className="text-3xl font-bold text-black mb-8 text-center sm:text-left">
        Sistem Irigasi & Harga Komoditas
      </h1>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-12">
        {/* Form Komoditas */}
        <div>
          <h2 className="text-xl font-semibold text-black mb-4">Form Komoditas</h2>
          <KomoditasForm />
        </div>

        {/* Form Irigasi */}
        <div>
          <h2 className="text-xl font-semibold text-black mb-4">Form Irigasi</h2>
          <IrigasiForm />
        </div>
      </section>
    </main>
  )
}

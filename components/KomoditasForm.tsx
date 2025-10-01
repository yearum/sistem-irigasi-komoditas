'use client'
import { useState } from 'react'

interface Komoditas {
  nama: string
  harga: number
}

export default function KomoditasForm() {
  const [nama, setNama] = useState('')
  const [harga, setHarga] = useState('')
  const [data, setData] = useState<Komoditas[]>([])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const hargaNumber = Number(harga)
    if (!nama || isNaN(hargaNumber)) return

    const newItem = { nama, harga: hargaNumber }
    console.log('Data disimpan:', newItem)
    alert(`Komoditas "${nama}" dengan harga Rp${harga} berhasil disimpan.`)

    setData([...data, newItem])
    setNama('')
    setHarga('')
  }

  const handleReset = () => {
    setNama('')
    setHarga('')
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium text-black mb-1">Nama Komoditas</label>
          <input
            type="text"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="border border-gray-300 p-2 w-full rounded text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Contoh: Cabai Merah"
            required
          />
        </div>
        <div>
          <label className="block font-medium text-black mb-1">Harga per Kg (Rp)</label>
          <input
            type="number"
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            className="border border-gray-300 p-2 w-full rounded text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Contoh: 25000"
            required
          />
        </div>
        <div className="flex gap-4">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Simpan
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400 transition"
          >
            Reset
          </button>
        </div>
      </form>

      {/* Tampilkan daftar komoditas */}
      {data.length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-black mb-2">Daftar Komoditas</h3>

          {/* Header */}
          <div className="flex justify-between px-3 py-2 font-semibold text-gray-700 border-b border-gray-300">
            <span>Nama Komoditas</span>
            <span>Harga / Kg</span>
          </div>

          {/* List */}
          <ul className="space-y-2 mt-2">
            {data.map((item, index) => (
              <li
                key={index}
                className="border border-gray-200 rounded p-3 flex justify-between items-center"
              >
                <span className="text-black">{item.nama}</span>
                <span className="text-black font-medium">Rp {item.harga.toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

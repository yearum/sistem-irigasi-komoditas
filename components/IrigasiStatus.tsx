'use client'
import { useState } from 'react'
import SmartFarmingTips from './SmartFarming/SmartFarmingTips'

export interface IrigasiStatusProps {
  target: number
  status: string
}

const IrigasiStatus: React.FC<IrigasiStatusProps> = ({ target, status }) => {
  const borderColor =
    status === 'Terlalu Kering'
      ? 'border-red-500'
      : status === 'Terlalu Lembab'
      ? 'border-yellow-500'
      : 'border-green-400'

  const bgColor =
    status === 'Terlalu Kering'
      ? 'bg-red-50'
      : status === 'Terlalu Lembab'
      ? 'bg-yellow-50'
      : 'bg-green-50'

  const textColor =
    status === 'Terlalu Kering'
      ? 'text-red-700'
      : status === 'Terlalu Lembab'
      ? 'text-yellow-700'
      : 'text-green-700'

  const pompaStatus =
    status === 'Terlalu Kering'
      ? 'Pompa Aktif '
      : status === 'Terlalu Lembab'
      ? 'Pompa Mati '
      : 'Pompa Siaga '

  return (
    <div className={`rounded-lg p-4 shadow border ${borderColor} ${bgColor}`}>
      <h4 className={`text-md font-semibold mb-2 ${textColor}`}>Status Irigasi</h4>
      <p className={textColor}>Target Kelembaban: {target}%</p>
      <p className={textColor}>Status: {status}</p>
      <p className={`${textColor} font-medium mt-2`}>Pompa: {pompaStatus}</p>
    </div>
  )
}

function IrigasiForm() {
  const [target, setTarget] = useState<number | ''>('')
  const [showStatus, setShowStatus] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setShowStatus(true)
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="border border-gray-300 rounded-lg p-4 bg-white shadow-sm"
      >
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Input Target Kelembaban</h3>
        <input
          type="number"
          value={target}
          onChange={(e) => setTarget(Number(e.target.value))}
          className="border border-gray-400 rounded w-full p-2 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Contoh: 65"
          required
        />
        <button
          type="submit"
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Simpan
        </button>
      </form>

      {showStatus && typeof target === 'number' && (
        <>
          <IrigasiStatus
            target={target}
            status={
              target >= 60 && target <= 70
                ? 'Dalam Rentang Ideal'
                : target < 60
                ? 'Terlalu Kering'
                : 'Terlalu Lembab'
            }
          />
          <SmartFarmingTips namaKomoditas="Cabai Merah" kelembaban={target} />
        </>
      )}
    </div>
  )
}

export default IrigasiForm

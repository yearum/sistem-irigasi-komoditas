'use client'
interface SmartFarmingTipsProps {
  namaKomoditas: string
  kelembaban: number
}

export default function SmartFarmingTips({ namaKomoditas, kelembaban }: SmartFarmingTipsProps) {
  const estimasiPanen = () => {
    const nama = namaKomoditas.toLowerCase()
    if (nama.includes('cabai')) {
      return kelembaban >= 60 ? 'Panen dalam 14 hari' : 'Panen tertunda, tanah terlalu kering'
    } else if (nama.includes('tomat')) {
      return kelembaban >= 65 ? 'Panen dalam 10 hari' : 'Panen tertunda, kelembaban belum ideal'
    } else if (nama.includes('kangkung')) {
      return kelembaban >= 50 ? 'Panen dalam 7 hari' : 'Tanah kurang lembab untuk panen'
    }
    return 'Estimasi belum tersedia untuk komoditas ini'
  }

  const rekomendasiTanaman = () => {
    if (kelembaban < 40) return ['Jagung ', 'Kacang Tanah ']
    if (kelembaban >= 40 && kelembaban < 60) return ['Bayam ', 'Kangkung ']
    if (kelembaban >= 60) return ['Tomat ', 'Cabai Merah ', 'Terong ']
    return []
  }

  return (
    <div className="mt-6 border border-blue-300 bg-blue-50 rounded-lg p-4 shadow-sm">
      <h3 className="text-lg font-semibold text-blue-800 mb-2">Smart Farming Tips</h3>
      <p className="text-blue-700">
        <span className="font-medium">Estimasi Panen:</span> {estimasiPanen()}
      </p>
      <p className="text-blue-700 mt-2">
        <span className="font-medium">Rekomendasi Tanaman:</span>{' '}
        {rekomendasiTanaman().join(', ')}
      </p>
    </div>
  )
}

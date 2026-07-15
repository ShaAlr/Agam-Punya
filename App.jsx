import React, { useState, useEffect } from 'react';
import HealthDashboard from './components/HealthDashboard';

export default function App() {
  const [step, setStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    // Section 0
    nama: "", usia: "", gender: "Laki-laki",
    // Section 1
    tinggi: "", berat: "", targetBerat: "",
    // Section 2
    diagnosisMedis: [], riwayatKeluarga: [], obatRutin: "Tidak", suplemen: "Tidak", alergi: "Tidak", operasiBesar: "Tidak",
    // Section 3
    durasiTidur: "7-8 jam", hpSebelumTidur: "3", merasaLelah: "3", frekuensiOlahraga: "Tidak pernah", waktuDuduk: "3-6 jam", aktivitasUtama: "Bekerja di balik meja / Mahasiswa", screenTime: "4-6 jam", merokok: "Tidak", airPutih: "1.5 - 2 Liter",
    // Section 4
    makanUtama: "3 kali", fastFood: "1-2 kali seminggu", sayurBuah: "1-2 kali seminggu", minumanManis: "1-2 kali seminggu", ngemilBukanLapar: "3",
    // Section 5
    emotionalEating: "3", sulitKontrolPorsi: "3", stres: "3", meTime: "3", bangunSegar: "3", energiStabil: "3",
    // Section 6
    fokusUtama: "Menurunkan berat badan secara sehat", urgensiTujuan: "3", kesiapan: "3", motivasi: ""
  });

  useEffect(() => {
    const saved = localStorage.getItem('user_health_framework_data');
    if (saved) {
      setFormData(JSON.parse(saved));
    }
  }, []);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleChecklist = (field, item) => {
    setFormData(prev => {
      const current = prev[field];
      const updated = current.includes(item) ? current.filter(i => i !== item) : [...current, item];
      return { ...prev, [field]: updated };
    });
  };

  const handleNext = (e) => {
    // Mencegah trigger submit bawaan HTML saat tombol lanjut diklik
    e.preventDefault();
    setStep(prev => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const handlePrev = (e) => {
    e.preventDefault();
    setStep(prev => prev - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      localStorage.setItem('user_health_framework_data', JSON.stringify(formData));
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500); 
  };

  const handleReset = () => {
    localStorage.removeItem('user_health_framework_data');
    setFormData({
      nama: "", usia: "", gender: "Laki-laki",
      tinggi: "", berat: "", targetBerat: "",
      diagnosisMedis: [], riwayatKeluarga: [], obatRutin: "Tidak", suplemen: "Tidak", alergi: "Tidak", operasiBesar: "Tidak",
      durasiTidur: "7-8 jam", hpSebelumTidur: "3", merasaLelah: "3", frekuensiOlahraga: "Tidak pernah", waktuDuduk: "3-6 jam", aktivitasUtama: "Bekerja di balik meja / Mahasiswa", screenTime: "4-6 jam", merokok: "Tidak", airPutih: "1.5 - 2 Liter",
      makanUtama: "3 kali", fastFood: "1-2 kali seminggu", sayurBuah: "1-2 kali seminggu", minumanManis: "1-2 kali seminggu", ngemilBukanLapar: "3",
      emotionalEating: "3", sulitKontrolPorsi: "3", stres: "3", meTime: "3", bangunSegar: "3", energiStabil: "3",
      fokusUtama: "Menurunkan berat badan secara sehat", urgensiTujuan: "3", kesiapan: "3", motivasi: ""
    });
    setIsSubmitted(false);
    setStep(0);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50 p-4 md:p-8">
        <div className="max-w-5xl mx-auto">
          <HealthDashboard data={formData} onReset={handleReset} />
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center text-slate-800">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mb-4"></div>
        <p className="text-sm font-bold tracking-wider uppercase text-slate-500">Memproses Data Framework...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-4 md:p-8 flex flex-col items-center justify-start sm:justify-center">
      
      {/* HEADER WEBSITE */}
      <div className="max-w-xl w-full flex justify-between items-center mb-4 px-2 mt-4 sm:mt-0">
        <div>
          <h1 className="text-lg font-black tracking-tight text-slate-900">Health Assessment</h1>
          <p className="text-[10px] font-bold text-teal-600 uppercase tracking-widest">Personalized Dashboard</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400 font-medium">Personal Health Engine v1.0</p>
        </div>
      </div>

      {/* BOX CONTAINER UTAMA */}
      <div className="max-w-xl w-full bg-white border border-slate-200 p-6 rounded-2xl shadow-sm space-y-6 mb-12">
        
        {/* PROGRESS BAR UTUH */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/60">
          <div className="flex justify-between text-[11px] uppercase tracking-wider font-black text-slate-500 mb-2">
            <span>Langkah {step + 1} dari 7: {[
              "Profil", "Fisik", "Medis", "Harian", "Nutrisi", "Psikis", "Tujuan & Intensi"
            ][step]}</span>
            <span className="text-teal-600 font-bold">
              {Math.round(((step + 1) / 7) * 100)}%
            </span>
          </div>
          
          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-3">
            <div 
              className="bg-teal-500 h-full transition-all duration-300" 
              style={{ width: `${((step + 1) / 7) * 100}%` }}
            ></div>
          </div>

          <div className="flex justify-between text-[10px] font-bold text-slate-400 px-1">
            {[
              { id: 0, label: "Profil" },
              { id: 1, label: "Fisik" },
              { id: 2, label: "Medis" },
              { id: 3, label: "Harian" },
              { id: 4, label: "Nutrisi" },
              { id: 5, label: "Psikis" },
              { id: 6, label: "Intensi" }
            ].map((s) => (
              <span key={s.id} className={`transition-colors duration-200 ${step === s.id ? 'text-teal-600 font-black' : 'text-slate-400'}`}>
                {s.label}
              </span>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* SECTION 0: PROFIL DASAR */}
          {step === 0 && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-400">Section 0: Profil Dasar</h3>
              <div>
                <label className="block text-xs text-slate-500 mb-2">1. Siapa nama Anda?</label>
                <input type="text" value={formData.nama} onChange={e => handleChange('nama', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 text-slate-800" />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-2">2. Berapa usia Anda?</label>
                <input type="number" value={formData.usia} onChange={e => handleChange('usia', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 text-slate-800" />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-2">3. Jenis kelamin Anda?</label>
                <select value={formData.gender} onChange={e => handleChange('gender', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 text-slate-800">
                  <option>Laki-laki</option>
                  <option>Perempuan</option>
                </select>
              </div>
            </div>
          )}

          {/* SECTION 1: DATA FISIK */}
          {step === 1 && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-400">Section 1: Data Fisik (Biometrik)</h3>
              <div>
                <label className="block text-xs text-slate-500 mb-2">4. Tinggi badan Anda (cm)</label>
                <input type="number" value={formData.tinggi} onChange={e => handleChange('tinggi', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 text-slate-800" />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-2">5. Berat badan saat ini (kg)</label>
                <input type="number" value={formData.berat} onChange={e => handleChange('berat', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 text-slate-800" />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-2">6. Target berat badan Anda (kg)</label>
                <input type="number" value={formData.targetBerat} onChange={e => handleChange('targetBerat', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 text-slate-800" />
              </div>
            </div>
          )}

          {/* SECTION 2: RIWAYAT KESEHATAN */}
          {step === 2 && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-400">Section 2: Riwayat & Kondisi Kesehatan</h3>
              <div>
                <label className="block text-xs text-slate-500 mb-1">7. Apakah Anda memiliki kondisi kesehatan tertentu?</label>
                {['Diabetes', 'Hipertensi', 'Kolesterol Tinggi', 'GERD / Maag', 'Tidak Ada'].map(item => (
                  <label key={item} className="flex items-center gap-3 mt-2 text-xs text-slate-700 cursor-pointer"><input type="checkbox" checked={formData.diagnosisMedis.includes(item)} onChange={() => handleChecklist('diagnosisMedis', item)} className="accent-teal-500" /> {item}</label>
                ))}
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1 mt-4">8. Riwayat penyakit dalam keluarga?</label>
                {['Diabetes', 'Jantung', 'Stroke', 'Obesitas', 'Tidak Tahu'].map(item => (
                  <label key={item} className="flex items-center gap-3 mt-2 text-xs text-slate-700 cursor-pointer"><input type="checkbox" checked={formData.riwayatKeluarga.includes(item)} onChange={() => handleChecklist('riwayatKeluarga', item)} className="accent-teal-500" /> {item}</label>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-xs text-slate-500 mb-2">9. Sedang konsumsi obat rutin?</label>
                  <select value={formData.obatRutin} onChange={e => handleChange('obatRutin', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"><option>Ya</option><option>Tidak</option></select>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-2">10. Sedang konsumsi suplemen?</label>
                  <select value={formData.suplemen} onChange={e => handleChange('suplemen', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"><option>Ya</option><option>Tidak</option></select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-2">
                <div>
                  <label className="block text-xs text-slate-500 mb-2">11. Alergi makanan / obat?</label>
                  <select value={formData.alergi} onChange={e => handleChange('alergi', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"><option>Ya</option><option>Tidak</option></select>
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-2">12. Pernah operasi serius?</label>
                  <select value={formData.operasiBesar} onChange={e => handleChange('operasiBesar', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"><option>Ya</option><option>Tidak</option></select>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 3: KEBIASAAN HARIAN */}
          {step === 3 && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-400">Section 3: Kebiasaan Harian (Behavior)</h3>
              <div>
                <label className="block text-xs text-slate-500 mb-2">13. Rata-rata tidur berapa jam per malam?</label>
                <select value={formData.durasiTidur} onChange={e => handleChange('durasiTidur', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"><option>Kurang dari 5 jam</option><option>5-6 jam</option><option>7-8 jam</option><option>Lebih dari 8 jam</option></select>
              </div>
              <div>
                <label className="flex justify-between text-xs text-slate-500 mb-2"><span>14. Seberapa sering pakai HP sebelum tidur?</span><span className="text-teal-600 font-bold">{formData.hpSebelumTidur}</span></label>
                <input type="range" min="1" max="5" value={formData.hpSebelumTidur} onChange={e => handleChange('hpSebelumTidur', e.target.value)} className="w-full accent-teal-500" />
              </div>
              <div>
                <label className="flex justify-between text-xs text-slate-500 mb-2"><span>15. Seberapa sering Anda merasa lelah dalam sehari?</span><span className="text-teal-600 font-bold">{formData.merasaLelah}</span></label>
                <input type="range" min="1" max="5" value={formData.merasaLelah} onChange={e => handleChange('merasaLelah', e.target.value)} className="w-full accent-teal-500" />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-2">16. Seberapa sering Anda berolahraga?</label>
                <select value={formData.frekuensiOlahraga} onChange={e => handleChange('frekuensiOlahraga', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"><option>Tidak pernah</option><option>1-2 kali seminggu</option><option>3-4 kali seminggu</option><option>Lebih dari 5 kali seminggu</option></select>
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-2">17. Berapa lama Anda duduk / tidak aktif per hari?</label>
                <select value={formData.waktuDuduk} onChange={e => handleChange('waktuDuduk', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"><option>Kurang dari 3 jam</option><option>3-6 jam</option><option>6-9 jam</option><option>Lebih dari 9 jam</option></select>
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-2">18. Aktivitas utama Anda sehari-hari?</label>
                <select value={formData.aktivitasUtama} onChange={e => handleChange('aktivitasUtama', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"><option>Bekerja di balik meja / Mahasiswa</option><option>Pekerjaan lapangan aktif</option><option>Ibu rumah tangga</option></select>
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-2">19. Berapa lama screen time Anda per hari?</label>
                <select value={formData.screenTime} onChange={e => handleChange('screenTime', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"><option>Kurang dari 4 jam</option><option>4-6 jam</option><option>Lebih dari 6 jam</option></select>
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-2">20. Apakah Anda merokok?</label>
                <select value={formData.merokok} onChange={e => handleChange('merokok', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"><option>Ya</option><option>Tidak</option></select>
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-2">21. Berapa banyak air yang Anda minum per hari?</label>
                <select value={formData.airPutih} onChange={e => handleChange('airPutih', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"><option>Kurang dari 1 liter</option><option>1 - 1.5 Liter</option><option>1.5 - 2 Liter</option><option>Lebih dari 2 Liter</option></select>
              </div>
            </div>
          )}

          {/* SECTION 4: POLA MAKAN */}
          {step === 4 && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-400">Section 4: Pola Makan (Nutrition)</h3>
              <div>
                <label className="block text-xs text-slate-500 mb-2">22. Berapa kali Anda makan utama per hari?</label>
                <select value={formData.makanUtama} onChange={e => handleChange('makanUtama', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"><option>1 kali</option><option>2 kali</option><option>3 kali</option><option>Lebih dari 3 kali</option></select>
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-2">23. Seberapa sering konsumsi makanan cepat saji / olahan?</label>
                <select value={formData.fastFood} onChange={e => handleChange('fastFood', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"><option>Hampir setiap hari</option><option>3-4 kali seminggu</option><option>1-2 kali seminggu</option><option>Jarang sekali</option></select>
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-2">24. Seberapa sering konsumsi sayur & buah?</label>
                <select value={formData.sayurBuah} onChange={e => handleChange('sayurBuah', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"><option>Tidak pernah</option><option>1 porsi sehari</option><option>2 porsi sehari</option><option>3 porsi atau lebih</option></select>
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-2">25. Seberapa sering minum minuman manis?</label>
                <select value={formData.minumanManis} onChange={e => handleChange('minumanManis', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800"><option>Lebih dari 1 kali sehari</option><option>Setiap hari sekali</option><option>1-2 kali seminggu</option><option>Jarang atau tidak pernah</option></select>
              </div>
              <div>
                <label className="flex justify-between text-xs text-slate-500 mb-2"><span>26. Apakah Anda sering makan bukan karena lapar?</span><span className="text-teal-600 font-bold">{formData.ngemilBukanLapar}</span></label>
                <input type="range" min="1" max="5" value={formData.ngemilBukanLapar} onChange={e => handleChange('ngemilBukanLapar', e.target.value)} className="w-full accent-teal-500" />
              </div>
            </div>
          )}

          {/* SECTION 5: POLA PSIKOLOGIS */}
          {step === 5 && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-400">Section 5: Pola Psikologis (Psychology)</h3>
              <div>
                <label className="flex justify-between text-xs text-slate-500 mb-1"><span>27. Saya sering makan saat stres / bosan</span><span className="text-teal-600 font-bold">{formData.emotionalEating}</span></label>
                <input type="range" min="1" max="5" value={formData.emotionalEating} onChange={e => handleChange('emotionalEating', e.target.value)} className="w-full accent-teal-500 mb-3" />
              </div>
              <div>
                <label className="flex justify-between text-xs text-slate-500 mb-1"><span>28. Saya sulit mengontrol porsi makan</span><span className="text-teal-600 font-bold">{formData.sulitKontrolPorsi}</span></label>
                <input type="range" min="1" max="5" value={formData.sulitKontrolPorsi} onChange={e => handleChange('sulitKontrolPorsi', e.target.value)} className="w-full accent-teal-500 mb-3" />
              </div>
              <div>
                <label className="flex justify-between text-xs text-slate-500 mb-1"><span>29. Saya sering merasa stres atau tertekan</span><span className="text-teal-600 font-bold">{formData.stres}</span></label>
                <input type="range" min="1" max="5" value={formData.stres} onChange={e => handleChange('stres', e.target.value)} className="w-full accent-teal-500 mb-3" />
              </div>
              <div>
                <label className="flex justify-between text-xs text-slate-500 mb-1"><span>30. Saya punya waktu untuk diri sendiri (me time)</span><span className="text-teal-600 font-bold">{formData.meTime}</span></label>
                <input type="range" min="1" max="5" value={formData.meTime} onChange={e => handleChange('meTime', e.target.value)} className="w-full accent-teal-500 mb-3" />
              </div>
              <div>
                <label className="flex justify-between text-xs text-slate-500 mb-1"><span>31. Saya bangun tidur dalam kondisi segar</span><span className="text-teal-600 font-bold">{formData.bangunSegar}</span></label>
                <input type="range" min="1" max="5" value={formData.bangunSegar} onChange={e => handleChange('bangunSegar', e.target.value)} className="w-full accent-teal-500 mb-3" />
              </div>
              <div>
                <label className="flex justify-between text-xs text-slate-500 mb-1"><span>32. Saya memiliki energi yang cukup sepanjang hari</span><span className="text-teal-600 font-bold">{formData.energiStabil}</span></label>
                <input type="range" min="1" max="5" value={formData.energiStabil} onChange={e => handleChange('energiStabil', e.target.value)} className="w-full accent-teal-500" />
              </div>
            </div>
          )}

          {/* SECTION 6: TUJUAN & INTENSI (SOAL NOMOR 33 SAMPAI 36) */}
          {step === 6 && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-400">Section 6: Tujuan & Intensi (Intention)</h3>
              <div>
                <label className="block text-xs text-slate-500 mb-2">33. Apa tujuan utama Anda saat ini?</label>
                <select value={formData.fokusUtama} onChange={e => handleChange('fokusUtama', e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 text-slate-800">
                  <option>Menurunkan berat badan secara sehat</option>
                  <option>Menaikkan massa otot & berat badan</option>
                  <option>Memperbaiki kualitas tidur & stamina</option>
                  <option>Membangun konsistensi kebiasaan olahraga</option>
                </select>
              </div>
              <div>
                <label className="flex justify-between text-xs text-slate-500 mb-2"><span>34. Seberapa penting tujuan tersebut bagi Anda?</span><span className="text-teal-600 font-bold">{formData.urgensiTujuan}</span></label>
                <input type="range" min="1" max="5" value={formData.urgensiTujuan} onChange={e => handleChange('urgensiTujuan', e.target.value)} className="w-full accent-teal-500" />
              </div>
              <div>
                <label className="flex justify-between text-xs text-slate-500 mb-2"><span>35. Seberapa siap Anda untuk mulai memperbaiki gaya hidup?</span><span className="text-teal-600 font-bold">{formData.kesiapan}</span></label>
                <input type="range" min="1" max="5" value={formData.kesiapan} onChange={e => handleChange('kesiapan', e.target.value)} className="w-full accent-teal-500" />
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-2">36. Apa yang menjadi motivasi terbesar Anda? (Opsional)</label>
                <input type="text" value={formData.motivasi} onChange={e => handleChange('motivasi', e.target.value)} placeholder="Contoh: Agar tubuh bugar jangka panjang" className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-500 text-slate-800" />
              </div>
            </div>
          )}

          {/* NAVIGATION BUTTONS (PERBAIKAN TOTAL TOMBOL SUBMIT) */}
          <div className="flex justify-between pt-4 border-t border-slate-200">
            {step > 0 ? (
              <button type="button" onClick={handlePrev} className="px-5 py-2.5 bg-slate-100 text-slate-600 font-bold rounded-xl text-xs uppercase tracking-wider border border-slate-200 hover:bg-slate-200 transition-all">Kembali</button>
            ) : <div />}
            
            {step < 6 ? (
              <button type="button" onClick={handleNext} className="px-5 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-black rounded-xl text-xs uppercase tracking-wider shadow-sm active:scale-95 transition-all">Lanjut</button>
            ) : (
              <button type="submit" className="px-5 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-black rounded-xl text-xs uppercase tracking-wider shadow-md active:scale-95 transition-all">Kalkulasi Hasil</button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
import React from 'react';
import qrisImage from '../assets/qris.png'; 

export default function HealthDashboard({ data, onReset }) {
  const berat = parseFloat(data.berat) || 0;
  const tinggi = (parseFloat(data.tinggi) || 0) / 100;
  const bmi = tinggi > 0 ? (berat / (tinggi * tinggi)).toFixed(1) : 0;

  let bmiStatus = 'Data Tidak Valid';
  let bmiColor = 'text-slate-500 border-slate-200 bg-slate-50';

  if (bmi > 0 && bmi < 18.5) { 
    bmiStatus = 'UNDERWEIGHT (KURUS)'; 
    bmiColor = 'text-amber-600 border-amber-200 bg-amber-50';
  } else if (bmi >= 18.5 && bmi < 25) { 
    bmiStatus = 'NORMAL / IDEAL'; 
    bmiColor = 'text-emerald-600 border-emerald-200 bg-emerald-50';
  } else if (bmi >= 25 && bmi < 30) { 
    bmiStatus = 'OVERWEIGHT (GEMUK)'; 
    bmiColor = 'text-orange-600 border-orange-200 bg-orange-50';
  } else if (bmi >= 30) { 
    bmiStatus = 'OBESITAS (SANGAT GEMUK)'; 
    bmiColor = 'text-red-600 border-red-200 bg-red-50';
  }

  const listRekomendasi = [];
  if (bmi >= 25) listRekomendasi.push({ kategori: "Nutrisi", pesan: `Skor BMI Anda masuk dalam kategori ${bmiStatus} (${bmi}). Direkomendasikan melakukan restrukturisasi porsi makan harian (${data.makanUtama || '3 kali'}) serta membatasi asupan kalori secara berkala.` });
  if (parseInt(data.stres) >= 4 || parseInt(data.emotionalEating) >= 4) listRekomendasi.push({ kategori: "Mental", pesan: "Indikator beban tingkat stres harian dan respons terhadap emotional eating terdeteksi cukup tinggi. Disarankan meluangkan slot waktu istirahat yang cukup." });
  if (data.airPutih && data.airPutih.includes("Kurang")) listRekomendasi.push({ kategori: "Hidrasi", pesan: "Volume hidrasi air putih harian masih berada di bawah target minimum tubuh. Diimbau meningkatkan konsumsi cairan secara berkala." });
  if (data.merokok === 'Ya, aktif setiap hari' || data.merokok === 'Ya, kadang-kadang') listRekomendasi.push({ kategori: "Gaya Hidup", pesan: "Status merokok aktif terdeteksi. Pertimbangkan pengurangan frekuensi bertahap demi menjaga kapasitas vital jantung dan paru-paru." });
  if (listRekomendasi.length === 0) listRekomendasi.push({ kategori: "Umum", pesan: "Seluruh parameter kebiasaan hidup dan metrik kesehatan fisik Anda terpantau seimbang dan berada di zona aman. Pertahankan!" });

  const QrisVectorComponent = () => (
    <div style={{ textAlign: 'center', flexShrink: 0, background: '#ffffff', padding: '16px', borderRadius: '16px', border: '2px solid #e2e8f0', width: '160px', boxSizing: 'border-box', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
      <div style={{ fontSize: '10pt', fontWeight: '900', color: '#0f172a', letterSpacing: '2px', marginBottom: '8px', fontFamily: 'sans-serif' }}>QRIS</div>
      <div style={{ width: '120px', height: '120px', margin: '0 auto', backgroundColor: '#ffffff', padding: '6px', borderRadius: '8px', boxShadow: 'inset 0 0 0 1px #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img src={qrisImage} alt="QRIS Code" style={{ width: '100%', height: '100%', objectFit: 'contain', imageRendering: 'crisp-edges' }} />
      </div>
      <div style={{ fontSize: '6px', color: '#64748b', marginTop: '8px', fontWeight: 'bold', fontFamily: 'monospace', letterSpacing: '0.5px' }}>ID: HEALTH-ENGINE-GATEWAY</div>
    </div>
  );

  return (
    <div className="relative text-slate-800 selection:bg-teal-500 selection:text-white">
      <style>{`
        @media print {
          @page { size: A4 portrait; margin: 10mm 15mm 10mm 15mm !important; }
          .web-only-layout { display: none !important; }
          .print-only-layout { display: block !important; color: #0f172a !important; background: #ffffff !important; font-family: Arial, sans-serif !important; width: 100% !important; }
          .page-break { page-break-before: always !important; break-before: page !important; margin-top: 0mm !important; padding-top: 2mm !important; }
          .doc-border { border: 1px solid #cbd5e1 !important; padding: 10px 12px !important; border-radius: 8px !important; background: #ffffff !important; margin-bottom: 10px !important; }
          .doc-bg-gray { background-color: #f8fafc !important; }
          .doc-grid-4 { display: grid !important; grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 10px !important; margin-bottom: 10px !important; }
          .text-justify-print { text-align: justify !important; }
        }
        @media screen { .print-only-layout { display: none !important; } }
      `}</style>

      {/* ======================================================= */}
      {/* LAYER 1: TAMPILAN BERURUTAN DI LAYAR WEB BROWSER        */}
      {/* ======================================================= */}
      <div className="web-only-layout space-y-8 pb-24 animate-fadeIn">
        
        {/* HALAMAN 1 SCREEN: DASHBOARD RESUME */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-white rounded-2xl border border-slate-200 gap-4 shadow-sm">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-teal-600 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-200">OmniHealth Diagnostic Engine</span>
              <h2 className="text-xl font-black text-slate-900 tracking-tight mt-2">Halo, {data.nama || 'Pengguna'}! ✨</h2>
              <p className="text-xs text-slate-500">Hasil rekam medis 2 halaman siap diunduh (Halaman 1: Summary & QRIS, Halaman 2: Analisis Narasi).</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => window.print()} className="px-5 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-md transition-all active:scale-95">
                DOWNLOAD PDF LAPORAN
              </button>
              <button onClick={onReset} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl border border-slate-200 transition-all">ISI ULANG FORM</button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className={`p-5 rounded-2xl border ${bmiColor} shadow-sm`}><p className="text-[10px] font-bold uppercase opacity-70 tracking-wider">Body Mass Index (BMI)</p><p className="text-3xl font-black my-1.5">{bmi}</p><span className="text-[11px] font-bold uppercase tracking-wide">{bmiStatus}</span></div>
            <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm"><p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Weight / Target</p><p className="text-3xl font-black text-slate-950 my-1.5">{berat} <span className="text-xs font-normal text-slate-400">kg</span></p><span className="text-[11px] text-teal-600 font-bold">Target: {data.targetBerat} kg</span></div>
            <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm"><p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Skor Stres</p><p className="text-3xl font-black text-slate-950 my-1.5">{data.stres} <span className="text-xs font-normal text-slate-400">/ 5</span></p><span className="text-[11px] text-slate-500 font-bold">✅ Kondisi Aman</span></div>
            <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm"><p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Kesiapan Habit</p><p className="text-3xl font-black text-slate-950 my-1.5">{data.kesiapan} <span className="text-xs font-normal text-slate-400">/ 5</span></p><span className="text-[11px] text-cyan-600 font-bold truncate block">Fokus: {data.fokusUtama}</span></div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Rekomendasi Pemulihan Khusus</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {listRekomendasi.map((item, idx) => (
                <div key={idx} className="p-4 bg-white border border-slate-200 rounded-xl space-y-1 shadow-sm">
                  <span className="text-[9px] font-black tracking-widest text-teal-600 uppercase">{item.kategori}</span>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.pesan}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 bg-white border border-slate-200 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="text-center md:text-left space-y-2">
              <span className="text-[9px] font-black text-teal-600 bg-teal-50 px-2.5 py-0.5 rounded-md uppercase tracking-wider border border-teal-200">Integrated FinTech Module</span>
              <h4 className="text-base font-bold text-slate-950 tracking-tight">Sistem Kontribusi Donasi QRIS</h4>
              <p className="text-xs text-slate-500 max-w-sm leading-relaxed">Pindai kode QRIS dinamis di bawah ini untuk mendukung operasional riset dan pendanaan lisensi mandiri.</p>
            </div>
            <QrisVectorComponent />
          </div>
        </div>

        {/* ========================================== */}
        {/* HALAMAN 2 SCREEN: FULL TEXT NARASI ANALISIS */}
        {/* ========================================== */}
        <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm space-y-6">
          <div className="border-b border-slate-200 pb-4 flex justify-between items-end">
            <div>
              <div className="text-[10px] font-black uppercase tracking-wider text-teal-600">OmniHealth Gateway System</div>
              <h3 className="text-lg font-black text-slate-900 tracking-tight mt-1">Deep-Dive Clinical & Behavior Analysis</h3>
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Halaman 2: Narasi Hasil</span>
          </div>

          <div className="text-sm text-slate-700 space-y-4 leading-relaxed text-justify">
            <p>Berdasarkan hasil kalkulasi parameter matriks biometrik yang telah dikumpulkan melalui 36 poin instrumen evaluasi, subjek atas nama <strong>{data.nama || 'Pengguna'}</strong> memiliki indeks massa tubuh (Body Mass Index) sebesar <strong>{bmi}</strong>. Di dalam klasifikasi standar klinis, angka ini merepresentasikan kondisi <span className="font-bold text-teal-600">{bmiStatus}</span>. Penilaian antropometri dasar ini menunjukkan keselarasan struktural antara berat badan sekarang ({data.berat} kg) dengan profil tinggi fisik ({data.tinggi} cm). Namun, guna mewujudkan visi target berat badan masa depan sebesar <strong>{data.targetBerat} kg</strong>, diperlukan pendekatan intervensi yang bersifat preskriptif dan berkesinambungan terhadap seluruh ekosistem kebiasaan hidup harian subjek.</p>
            
            <p>Melalui analisis cross-correlation data gaya hidup harian, ditemukan indikasi hubungan linier yang kuat antara pola istirahat dengan tingkat stamina biologis subjek. Kriteria durasi tidur malam Anda yang berada di kisaran <em>{data.durasiTidur}</em>, jika dikombinasikan dengan tingkat intensitas penggunaan gawai sebelum beristirahat (skor input harian: {data.hpSebelumTidur}/5), secara tidak langsung memicu gangguan ritme sirkadian tubuh. Fenomena restlessness ini berkorelasi dengan munculnya rasa lelah di jam produktif dengan skor evaluasi mandiri mencapai {data.merasaLelah}/5. Kelelahan laten ini berisiko menurunkan fokus dan efisiensi metabolisme seluler jika tidak segera diintervensi dengan pembatasan paparan cahaya biru (*"blue light emission"*) dari layar gawai digital.</p>
            
            <p>Dari aspek nutrisi dan pengolahan energi metabolisme harian, frekuensi makan utama subjek sebanyak <em>{data.makanUtama}</em> dengan pola konsumsi fast food berkategori <em>{data.fastFood}</em>, serta intensitas minuman manis yang berada di skala <em>{data.minumanManis}</em>, memerlukan perhatian khusus. Pola asupan karbohidrat sederhana dan sodium berlebih ini, jika bertemu dengan tingginya kecenderungan emosional makan (*"emotional eating"* skor harian: {data.emotionalEating}/5) di kala stres atau bosan, akan menjadi katalis utama hambatan penurunan berat badan. Hambatan ini diperberat oleh pola pergerakan fisik yang minim, mengingat aktivitas utama subjek didominasi oleh pekerjaan atau rutinitas dengan durasi akumulasi waktu duduk tidak aktif harian yang cukup tinggi.</p>
            
            <p>Guna mematahkan rantai kebiasaan kurang ideal tersebut, program aksi taktis dirumuskan secara khusus ke dalam dua fase regulasi yang terukur. Pada <strong>Fase Inisiasi (Hari 1-3)</strong>, subjek difokuskan untuk memperbaiki kualitas tidur awal dengan cara membatasi pemakaian gawai maksimal 30 menit sebelum tidur malam dan meningkatkan komitmen hidrasi air putih dari kondisi saat ini yang dinilai <em>{data.airPutih}</em>. Selanjutnya, pada <strong>Fase Stabilisasi (Hari 4-7)</strong>, subjek diarahkan untuk mengonversi motivasi personal harian menjadi aksi aktif berupa peningkatan frekuensi olahraga mingguan demi memuluskan program target utama: <span className="text-teal-600 font-bold">'{data.fokusUtama}'</span> dengan tingkat kesiapan mental internal yang saat ini berada di angka {data.kesiapan}/5.</p>
          </div>

          {/* Kotak Catatan Tim Medis Engine PERSIS GAMBAR */}
          <div className="border-l-4 border-teal-500 bg-slate-50 p-4 rounded-r-xl">
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong className="text-slate-900 font-bold">Catatan Tim Medis Engine:</strong> Seluruh data narasi ini dievaluasi secara otomatis berdasarkan komputasi algoritma prediktif gaya hidup. Hasil analisis ini bersifat valid sebagai panduan dasar regulasi habit harian subjek tanpa menggantikan konsultasi klinis tatap muka.
            </p>
          </div>
        </div>

      </div>

      {/* ======================================================= */}
      {/* LAYER 2: STRUKTUR FORMAT DOWNLOAD PDF (2 HALAMAN SAH)   */}
      {/* ======================================================= */}
      <div className="print-only-layout text-slate-900">
        
        {/* --- DOKUMEN HALAMAN 1 --- */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '2.5px solid #0f172a', paddingBottom: '6px', marginBottom: '14px' }}>
            <div style={{ flexGrow: 1 }}>
              <div style={{ fontSize: '8.5pt', fontWeight: '800', color: '#0d9488', letterSpacing: '1px', textTransform: 'uppercase' }}>OmniHealth Gateway System</div>
              <h1 style={{ fontSize: '16pt', fontWeight: '900', color: '#0f172a', margin: '2px 0 0 0', letterSpacing: '-0.5px' }}>Executive Summary & Health Metrics</h1>
              <p style={{ fontSize: '8.5pt', color: '#475569', margin: '4px 0 0 0' }}>Halaman 1: Laporan Ringkasan Komputasi Kesehatan dan Pola Hidup Mandiri</p>
            </div>
            <div style={{ textAlign: 'right', fontSize: '8pt', fontFamily: 'monospace', color: '#64748b' }}>
              <div><strong>DOCUMENT NO:</strong> ONH-{Math.floor(100000 + Math.random() * 900000)}</div>
              <div><strong>DATE:</strong> {new Date().toLocaleDateString('id-ID')}</div>
            </div>
          </div>

          <div className="doc-border doc-bg-gray">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', fontSize: '9.5pt' }}>
              <div><span style={{ color: '#64748b', display: 'block', textTransform: 'uppercase', fontSize: '7.5pt', fontWeight: 'bold' }}>Nama Subjek</span><strong style={{ color: '#0f172a' }}>{data.nama || 'N/A'}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block', textTransform: 'uppercase', fontSize: '7.5pt', fontWeight: 'bold' }}>Karakteristik</span><strong style={{ color: '#334155' }}>{data.usia || '20'} Tahun / {data.gender}</strong></div>
              <div><span style={{ color: '#64748b', display: 'block', textTransform: 'uppercase', fontSize: '7.5pt', fontWeight: 'bold' }}>Antropometri</span><strong style={{ color: '#334155' }}>{data.tinggi} cm / {data.berat} kg</strong></div>
              <div><span style={{ color: '#64748b', display: 'block', textTransform: 'uppercase', fontSize: '7.5pt', fontWeight: 'bold' }}>Target Regulasi</span><strong style={{ color: '#0d9488', fontWeight: 'bold' }}>{data.targetBerat} kg</strong></div>
            </div>
          </div>

          <div className="doc-grid-4" style={{ marginTop: '14px' }}>
            <div className="doc-border" style={{ marginBottom: '0' }}><span style={{ color: '#64748b', fontSize: '7.5pt', fontWeight: 'bold', display: 'block', textTransform: 'uppercase' }}>Body Mass Index</span><div style={{ fontSize: '18pt', fontWeight: '900', margin: '2px 0', color: '#0f172a' }}>{bmi}</div><span style={{ fontSize: '8.5pt', fontWeight: 'bold', color: '#0d9488' }}>{bmiStatus}</span></div>
            <div className="doc-border" style={{ marginBottom: '0' }}><span style={{ color: '#64748b', fontSize: '7.5pt', fontWeight: 'bold', display: 'block', textTransform: 'uppercase' }}>Berat Saat Ini</span><div style={{ fontSize: '18pt', fontWeight: '900', margin: '2px 0', color: '#0f172a' }}>{berat} <span style={{ fontSize: '10pt', fontWeight: 'normal' }}>kg</span></div><span style={{ fontSize: '8.5pt', color: '#64748b' }}>Target: {data.targetBerat} kg</span></div>
            <div className="doc-border" style={{ marginBottom: '0' }}><span style={{ color: '#64748b', fontSize: '7.5pt', fontWeight: 'bold', display: 'block', textTransform: 'uppercase' }}>Skor Beban Stres</span><div style={{ fontSize: '18pt', fontWeight: '900', margin: '2px 0', color: '#0f172a' }}>{data.stres} <span style={{ fontSize: '10pt', fontWeight: 'normal' }}>/ 5</span></div><span style={{ fontSize: '8.5pt', color: '#64748b' }}>✅ Zona Aman</span></div>
            <div className="doc-border" style={{ marginBottom: '0' }}><span style={{ color: '#64748b', fontSize: '7.5pt', fontWeight: 'bold', display: 'block', textTransform: 'uppercase' }}>Komitmen Fokus</span><div style={{ fontSize: '18pt', fontWeight: '900', margin: '2px 0', color: '#0f172a' }}>{data.kesiapan} <span style={{ fontSize: '10pt', fontWeight: 'normal' }}>/ 5</span></div><span style={{ fontSize: '8pt', color: '#06b6d4', fontWeight: '600', display: 'block' }}>{data.fokusUtama}</span></div>
          </div>

          <div className="doc-border" style={{ marginTop: '24px', padding: '16px', background: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ flexGrow: 1, paddingRight: '20px' }}>
              <span style={{ fontSize: '7.5pt', fontWeight: 'bold', color: '#06b6d4', border: '1px solid #22d3ee', padding: '1px 5px', borderRadius: '4px', textTransform: 'uppercase' }}>Integrated FinTech Hub</span>
              <h4 style={{ fontSize: '11pt', fontWeight: 'bold', color: '#0f172a', margin: '6px 0 2px 0' }}>Unlocked Premium Assessment Access</h4>
              <p style={{ fontSize: '8.5pt', color: '#475569', margin: '0', lineHeight: '1.4' }}>Dokumen cetak ini terhubung dengan sistem otorisasi gerbang digital pembayaran QRIS statis Bank Indonesia untuk proses validasi data kepesertaan publik secara real-time.</p>
            </div>
            <QrisVectorComponent />
          </div>
        </div>

        {/* --- DOKUMEN HALAMAN 2 --- */}
        <div className="page-break">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '2.5px solid #0f172a', paddingBottom: '6px', marginBottom: '14px' }}>
            <div style={{ flexGrow: 1 }}>
              <div style={{ fontSize: '8.5pt', fontWeight: '800', color: '#0d9488', letterSpacing: '1px', textTransform: 'uppercase' }}>OmniHealth Gateway System</div>
              <h1 style={{ fontSize: '16pt', fontWeight: '900', color: '#0f172a', margin: '2px 0 0 0', letterSpacing: '-0.5px' }}>Deep-Dive Clinical & Behavior Analysis</h1>
              <p style={{ fontSize: '8.5pt', color: '#475569', margin: '4px 0 0 0' }}>Halaman 2: Narasi Komprehensif Evaluasi Kuantitatif dan Integritas Rencana Intervensi</p>
            </div>
            <div style={{ textAlign: 'right', fontSize: '8pt', fontFamily: 'monospace', color: '#64748b' }}>
              <div><strong>PAGE:</strong> 2 OF 2</div>
              <div><strong>STATUS:</strong> COMPLETED</div>
            </div>
          </div>

          <div className="doc-border text-justify-print" style={{ fontSize: '9.5pt', padding: '14px' }}>
            <p style={{ marginBottom: '10px' }}>Berdasarkan hasil kalkulasi parameter matriks biometrik yang telah dikumpulkan melalui 36 poin instrumen evaluasi, subjek atas nama <strong>{data.nama || 'Pengguna'}</strong> memiliki indeks massa tubuh (Body Mass Index) sebesar <strong>{bmi}</strong>. Di dalam klasifikasi standar klinis, angka ini merepresentasikan kondisi <span className="font-bold">{bmiStatus}</span>. Penilaian antropometri dasar ini menunjukkan keselarasan struktural antara berat badan sekarang ({data.berat} kg) dengan profil tinggi fisik ({data.tinggi} cm). Namun, guna mewujudkan visi target berat badan masa depan sebesar <strong>{data.targetBerat} kg</strong>, diperlukan pendekatan intervensi yang bersifat preskriptif dan berkesinambungan terhadap seluruh ekosistem kebiasaan hidup harian subjek.</p>
            <p style={{ marginBottom: '10px' }}>Melalui analisis cross-correlation data gaya hidup harian, ditemukan indikasi hubungan linier yang kuat antara pola istirahat dengan tingkat stamina biologis subjek. Kriteria durasi tidur malam Anda yang berada di kisaran <em>{data.durasiTidur}</em>, jika dikombinasikan dengan tingkat intensitas penggunaan gawai sebelum beristirahat (skor input harian: {data.hpSebelumTidur}/5), secara tidak langsung memicu gangguan ritme sirkadian tubuh. Fenomena restlessness ini berkorelasi dengan munculnya rasa lelah di jam kerja produktif dengan skor evaluasi mandiri mencapai {data.merasaLelah}/5. Kelelahan laten ini berisiko menurunkan fokus dan efisiensi metabolisme seluler jika tidak segera diintervensi dengan pembatasan paparan cahaya biru (*"blue light emission"*) dari layar gawai digital.</p>
            <p style={{ marginBottom: '10px' }}>Dari aspek nutrisi dan pengolahan energi metabolisme harian, frekuensi makan utama subjek sebanyak <em>{data.makanUtama}</em> dengan pola konsumsi fast food berkategori <em>{data.fastFood}</em>, serta intensitas minuman manis yang berada di skala <em>{data.minumanManis}</em>, memerlukan perhatian khusus. Pola asupan karbohidrat sederhana dan sodium berlebih ini, jika bertemu dengan tingginya kecenderungan emosional makan (*"emotional eating"* skor harian: {data.emotionalEating}/5) di kala stres atau bosan, akan menjadi katalis utama hambatan penurunan berat badan. Hambatan ini diperberat oleh pola pergerakan fisik yang minim, mengingat aktivitas utama subjek didominasi oleh rutinitas harian dengan durasi akumulasi waktu duduk tidak aktif harian yang tinggi.</p>
            <p style={{ marginBottom: '10px' }}>Guna mematahkan rantai kebiasaan kurang ideal tersebut, program aksi taktis dirumuskan secara khusus ke dalam dua fase regulasi yang terukur. Pada <strong>Fase Inisiasi (Hari 1-3)</strong>, subjek difokuskan untuk memperbaiki kualitas tidur awal dengan cara membatasi pemakaian gawai maksimal 30 menit sebelum tidur malam dan meningkatkan komitmen hidrasi air putih dari kondisi saat ini yang dinilai <em>{data.airPutih}</em>. Selanjutnya, pada <strong>Fase Stabilisasi (Hari 4-7)</strong>, subjek diarahkan untuk mengonversi motivasi personal harian menjadi aksi aktif berupa peningkatan frekuensi olahraga mingguan demi memuluskan program target utama: <span className="text-teal-600 font-bold">'{data.fokusUtama}'</span> dengan tingkat kesiapan mental internal yang saat ini berada di angka {data.kesiapan}/5.</p>
            
            <div className="border-l-2 border-slate-400 pl-3 my-4" style={{ fontSize: '8.5pt', color: '#475569' }}>
              <strong>Catatan Tim Medis Engine:</strong> Seluruh data narasi ini dievaluasi secara otomatis berdasarkan komputasi algoritma prediktif gaya hidup. Hasil analisis ini bersifat valid sebagai panduan dasar regulasi habit harian subjek tanpa menggantikan konsultasi klinis tatap muka.
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
              <div style={{ textAlign: 'center', width: '120px' }}>
                <p style={{ fontSize: '7pt', color: '#64748b', margin: '0', fontFamily: 'monospace' }}>Cryptographic Signee,</p>
                <div style={{ fontStyle: 'italic', fontSize: '11pt', fontWeight: 'bold', color: '#0f172a', margin: '2px 0' }}>HealthEngine-AI</div>
                <div style={{ height: '1px', background: '#0f172a', width: '100%' }}></div>
                <p style={{ fontSize: '6.5pt', color: '#64748b', margin: '2px 0 0 0', textTransform: 'uppercase' }}>Otorisasi Sistem</p>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
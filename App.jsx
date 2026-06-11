import React, { useState, useEffect, useRef } from 'react';
import ProgressBar from './components/ProgressBar';
import HealthForm from './components/HealthForm';
import HealthDashboard from './components/HealthDashboard';

const initialFormState = {
  nama: '', usia: '', gender: 'Laki-laki',
  tinggi: '', berat: '', targetBerat: '',
  kondisiKesehatan: [], riwayatKeluarga: [], obatRutin: 'Tidak', suplemen: 'Tidak', alergi: 'Tidak', operasiSerius: 'Tidak',
  durasiTidur: '6 - 8 jam', hpSebelumTidur: '3', lelahDalamSehari: '3', frekuensiOlahraga: '3-4 kali seminggu', waktuDuduk: '4 - 6 jam', aktivitasUtama: 'Pekerjaan Meja / Sedentary', screenTime: '4 - 6 jam', merokok: 'Tidak', airPutih: '1.5 - 2.5 Liter',
  makanUtama: '3 kali', fastFood: 'Kadang-kadang (1-3x seminggu)', sayurBuah: 'Setiap hari', minumanManis: 'Jarang / Air Putih Saja', makanBukanLapar: '3',
  emotionalEating: '3', sulitKontrolPorsi: '3', stres: '3', meTime: '3', bangunSegar: '3', energiStabil: '3',
  fokusUtama: 'Menjaga Kebugaran Tubuh Saja', urgensiTujuan: '3', kesiapan: '3', motivasi: ''
};

export default function App() {
  const [formData, setFormData] = useState(initialFormState);
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmit, setIsSubmit] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const formRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep]);

  useEffect(() => {
    const dataTersimpan = localStorage.getItem('health_dashboard_data');
    if (dataTersimpan) {
      try {
        setFormData(JSON.parse(dataTersimpan));
        setIsSubmit(true);
      } catch (err) {
        console.error("Gagal memuat memory cache", err);
      }
    }
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      localStorage.setItem('health_dashboard_data', JSON.stringify(formData));
      setIsLoading(false);
      setIsSubmit(true);
    }, 1500);
  };

  const handleReset = () => {
    localStorage.removeItem('health_dashboard_data');
    setFormData(initialFormState);
    setCurrentStep(0);
    setIsSubmit(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between selection:bg-teal-400 selection:text-slate-900">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-teal-500 to-cyan-400 flex items-center justify-center text-slate-950 font-black text-lg shadow-md">H</div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-white leading-none">Health Assessment</h1>
              <span className="text-[9px] text-teal-400 font-bold uppercase tracking-widest">Personalized Dashboard</span>
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <span className="text-xs text-slate-400 font-medium block">Personal Health Engine v1.0</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl w-full mx-auto p-4 md:p-6 flex-grow flex flex-col justify-center">
        {isLoading ? (
          <div className="text-center py-16 space-y-3">
            <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <h3 className="text-md font-bold text-white uppercase tracking-wider">Memproses Data...</h3>
          </div>
        ) : isSubmit ? (
          <HealthDashboard data={formData} onReset={handleReset} />
        ) : (
          <div ref={formRef} className="w-full">
            <ProgressBar currentStep={currentStep} totalSteps={7} />
            <HealthForm formData={formData} setFormData={setFormData} currentStep={currentStep} setCurrentStep={setCurrentStep} onSubmit={handleFormSubmit} />
          </div>
        )}
      </main>

      <footer className="py-3 text-center border-t border-slate-950 bg-slate-950/40 text-[10px] text-slate-600 font-medium tracking-wide">
        &copy; 2026 Interactive Health Engine. All Rights Reserved.
      </footer>
    </div>
  );
}
import React, { useState, useRef } from 'react';
import { X, Save, Printer, FileText, CheckCircle, AlertTriangle, XCircle, Copy, Building, User, Calendar, Download } from 'lucide-react';

interface ReferenceCheckModalProps {
  isOpen: boolean;
  onClose: () => void;
  candidateName: string;
  position: string;
}

export const ReferenceCheckModal: React.FC<ReferenceCheckModalProps> = ({ isOpen, onClose, candidateName, position }) => {
  if (!isOpen) return null;

  const printableRef = useRef<HTMLDivElement>(null);

  // Form State matching the Excel structure
  const [formState, setFormState] = useState({
    statusKandidat: 'New Hire Eksternal',
    pengalaman: 'Fresh graduated, pengalaman magang',
    namaPerusahaan: '',
    referensiNama: '',
    referensiJabatan: '',
    referensiNoHp: '',
    masaKerjaTahun: 0,
    masaKerjaBulan: 0,
    kehadiran: 'Tepat Waktu',
    masalahKesehatan: 'Tidak Pernah Sakit yang Berkepanjangan',
    relasiAtasan: 'Baik',
    relasiRekan: 'Baik',
    relasiBawahan: 'Baik',
    integritas: 'Tidak ada masalah Fraud',
    performance: 'On Target',
    alasanResignKategori: 'Mengundurkan Diri Baik-Baik',
    alasanResignDetail: '',
    sosmedCheck: 'Baik - Akun tidak mengandung hal negatif',
    rekomendasi: 'Direkomendasikan',
    justifikasi: '',
    pembuat: 'Suci Ramanda Putri', 
    pemeriksa: 'Yeni Kristanti',
    mengetahui: 'Wisnu Pramusinto'
  });

  // Template Logic
  const applyTemplate = (type: 'clean' | 'conditional' | 'reject') => {
    if (type === 'clean') {
      setFormState(prev => ({
        ...prev,
        kehadiran: 'Tepat Waktu',
        masalahKesehatan: 'Tidak Pernah Sakit yang Berkepanjangan',
        relasiAtasan: 'Baik',
        relasiRekan: 'Baik',
        relasiBawahan: 'Baik',
        integritas: 'Tidak ada masalah Fraud',
        performance: 'On Target',
        alasanResignKategori: 'Mengundurkan Diri Baik-Baik',
        sosmedCheck: 'Baik - Akun tidak mengandung hal negatif',
        rekomendasi: 'Direkomendasikan',
        justifikasi: `Kandidat ${candidateName} memiliki track record yang bersih. Hasil verifikasi referensi menyatakan kinerja baik dan tidak ada isu integritas. Disarankan untuk lanjut ke tahap offering.`
      }));
    } else if (type === 'conditional') {
      setFormState(prev => ({
        ...prev,
        kehadiran: 'Kadang Terlambat',
        performance: 'On Target',
        rekomendasi: 'Direkomendasikan',
        justifikasi: `Secara umum kualifikasi ${candidateName} sesuai, namun terdapat catatan terkait ketepatan waktu di perusahaan sebelumnya. Disarankan probation 3 bulan dengan monitoring ketat.`
      }));
    } else if (type === 'reject') {
      setFormState(prev => ({
        ...prev,
        integritas: 'Terindikasi Fraud',
        rekomendasi: 'Tidak Rekomendasi',
        justifikasi: `DITEMUKAN RED FLAG: Indikasi masalah integritas/fraud di perusahaan sebelumnya. Kandidat tidak direkomendasikan untuk diproses lebih lanjut demi keamanan perusahaan.`
      }));
    }
  };

  const handlePrint = () => {
    // Show instruction to help user understand how to download
    alert("PANDUAN DOWNLOAD PDF:\n\n1. Jendela tampilan cetak akan terbuka.\n2. Pada bagian 'Destination' atau 'Tujuan', ubah Printer menjadi 'Save as PDF' atau 'Simpan sebagai PDF'.\n3. Klik tombol 'Save' atau 'Simpan' untuk men-download file.");
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm animate-fade-in py-4 px-4 print:p-0 print:bg-white print:block print:relative">
      <div className="bg-white w-full max-w-5xl h-full max-h-[95vh] rounded-xl shadow-2xl overflow-hidden flex flex-col relative border border-slate-200 print:max-h-none print:h-auto print:border-none print:shadow-none print:rounded-none">
        
        {/* WATERMARK BACKGROUND - Logo PT Swapro (Fixed position for print) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden print:fixed print:inset-0 print:opacity-100">
             <img 
               src="https://i.imgur.com/Lf2IC1Z.png" 
               alt="Watermark" 
               className="w-[500px] opacity-[0.03] grayscale transform -rotate-12 print:opacity-[0.05]"
             />
        </div>

        {/* Header (Screen Only) */}
        <div className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center z-10 shrink-0 print:hidden">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <FileText size={20} />
              REFERENCE CHECK FORM
            </h2>
            <p className="text-slate-400 text-xs mt-1">PT SWAPRO INTERNATIONAL - CONFIDENTIAL</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Toolbar (Screen Only) */}
        <div className="bg-blue-50 px-6 py-3 border-b border-blue-100 flex flex-col md:flex-row items-center justify-between gap-4 z-10 shrink-0 print:hidden">
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-sm font-bold text-blue-800 whitespace-nowrap"><Copy size={16} className="inline mr-1"/> Template Hasil:</span>
            <select 
              className="bg-white border border-blue-200 text-blue-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2"
              onChange={(e) => applyTemplate(e.target.value as any)}
              defaultValue=""
            >
              <option value="" disabled>-- Pilih Skenario --</option>
              <option value="clean">✅ Lolos Verifikasi (Clean Sheet)</option>
              <option value="conditional">⚠️ Lolos dengan Catatan</option>
              <option value="reject">❌ Gagal / Blacklist</option>
            </select>
          </div>
          <div className="text-right">
             <div className="text-sm font-bold text-slate-800">{candidateName}</div>
             <div className="text-xs text-slate-500">{position}</div>
          </div>
        </div>

        {/* PRINT HEADER (Visible only on print) */}
        <div className="hidden print:flex flex-row justify-between items-end border-b-2 border-black pb-4 mb-6 px-8 pt-8 print:break-after-avoid">
           <div className="flex items-center gap-4">
              <img src="https://i.imgur.com/Lf2IC1Z.png" alt="Logo" className="h-12 w-auto grayscale" />
              <div>
                <h1 className="text-2xl font-bold text-black leading-none">REFERENCE CHECK FORM</h1>
                <p className="text-sm text-gray-600 mt-1">PT SWAPRO INTERNATIONAL</p>
              </div>
           </div>
           <div className="text-right">
             <p className="text-xs text-gray-500">Dokumen Rahasia</p>
             <p className="text-sm font-bold">{candidateName}</p>
             <p className="text-xs text-gray-600">{position}</p>
           </div>
        </div>

        {/* Scrollable Form Content */}
        <div id="printable-content" ref={printableRef} className="flex-1 overflow-y-auto p-8 relative z-10 custom-scrollbar print:p-8 print:overflow-visible">
          
          {/* Enforce grid-cols-2 specifically for print to prevent layout breaking */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 print:grid-cols-2 print:gap-x-12 print:gap-y-4">
            
            {/* COLUMN 1 */}
            <div className="space-y-6 print:space-y-4">
              
              {/* A. Status */}
              <div className="bg-white/80 p-5 rounded-xl border border-slate-200 shadow-sm print:border print:border-gray-300 print:shadow-none print:p-4 print:bg-white print:break-inside-avoid">
                <h3 className="font-bold text-slate-800 border-b pb-2 mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                  <User size={14} className="text-blue-600 print:text-black"/> A. Status Kandidat
                </h3>
                <div className="space-y-2">
                  {['New Hire Eksternal', 'WOM to Outsourcing'].map(opt => (
                    <label key={opt} className="flex items-center gap-3 cursor-pointer group">
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center print:border-gray-800 ${formState.statusKandidat === opt ? 'border-blue-600 bg-blue-600 print:bg-black' : 'border-slate-300 bg-white'}`}>
                        {formState.statusKandidat === opt && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                      </div>
                      <input type="radio" checked={formState.statusKandidat === opt} onChange={() => setFormState({...formState, statusKandidat: opt})} className="hidden" />
                      <span className="text-sm text-slate-700 font-medium group-hover:text-blue-600 print:text-black">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* B. Pengalaman */}
              <div className="bg-white/80 p-5 rounded-xl border border-slate-200 shadow-sm print:border print:border-gray-300 print:shadow-none print:p-4 print:bg-white print:break-inside-avoid">
                <h3 className="font-bold text-slate-800 border-b pb-2 mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
                  <Building size={14} className="text-blue-600 print:text-black"/> B. Pengalaman
                </h3>
                <div className="space-y-2">
                  {['Pengalaman Kerja', 'Fresh graduated, pengalaman magang', 'Fresh graduated, pengalaman freelance', 'Fresh graduated, tanpa pengalaman'].map(opt => (
                    <label key={opt} className="flex items-start gap-3 cursor-pointer group">
                      <div className={`mt-0.5 w-4 h-4 min-w-[1rem] rounded-full border flex items-center justify-center print:border-gray-800 ${formState.pengalaman === opt ? 'border-blue-600 bg-blue-600 print:bg-black' : 'border-slate-300 bg-white'}`}>
                        {formState.pengalaman === opt && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                      </div>
                      <input type="radio" checked={formState.pengalaman === opt} onChange={() => setFormState({...formState, pengalaman: opt})} className="hidden" />
                      <span className="text-sm text-slate-700 font-medium group-hover:text-blue-600 leading-snug print:text-black">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* C, D, E Details */}
              <div className="bg-white/80 p-5 rounded-xl border border-slate-200 shadow-sm space-y-5 print:border print:border-gray-300 print:shadow-none print:p-4 print:bg-white print:break-inside-avoid">
                <div>
                   <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">C. Nama Perusahaan Terakhir</label>
                   <input type="text" className="w-full border-b-2 border-slate-200 focus:border-blue-500 outline-none py-1.5 bg-transparent font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-300 transition-colors print:border-b print:border-gray-400 print:text-black" placeholder="Isi nama perusahaan..." value={formState.namaPerusahaan} onChange={e => setFormState({...formState, namaPerusahaan: e.target.value})} />
                </div>
                <div>
                   <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">D. Pemberi Referensi (Atasan/HRD)</label>
                   <div className="grid grid-cols-1 gap-3">
                     <div className="relative">
                       <span className="absolute left-0 top-2 text-xs text-slate-400 font-mono w-16">NAMA</span>
                       <input type="text" className="text-sm font-medium w-full border-b border-slate-200 pl-16 py-1.5 focus:border-blue-500 outline-none print:border-gray-400 print:text-black" placeholder="..." value={formState.referensiNama} onChange={e => setFormState({...formState, referensiNama: e.target.value})} />
                     </div>
                     <div className="relative">
                       <span className="absolute left-0 top-2 text-xs text-slate-400 font-mono w-16">JABATAN</span>
                       <input type="text" className="text-sm font-medium w-full border-b border-slate-200 pl-16 py-1.5 focus:border-blue-500 outline-none print:border-gray-400 print:text-black" placeholder="..." value={formState.referensiJabatan} onChange={e => setFormState({...formState, referensiJabatan: e.target.value})} />
                     </div>
                     <div className="relative">
                       <span className="absolute left-0 top-2 text-xs text-slate-400 font-mono w-16">PHONE</span>
                       <input type="text" className="text-sm font-medium w-full border-b border-slate-200 pl-16 py-1.5 focus:border-blue-500 outline-none print:border-gray-400 print:text-black" placeholder="..." value={formState.referensiNoHp} onChange={e => setFormState({...formState, referensiNoHp: e.target.value})} />
                     </div>
                   </div>
                </div>
                <div>
                   <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">E. Masa Kerja</label>
                   <div className="flex gap-4 items-center">
                      <div className="flex items-center gap-2 bg-slate-50 px-3 py-1 rounded border border-slate-200 print:bg-white print:border-gray-300">
                        <input type="number" className="w-12 bg-transparent text-right font-bold text-slate-800 outline-none print:text-black" value={formState.masaKerjaTahun} onChange={e => setFormState({...formState, masaKerjaTahun: parseInt(e.target.value) || 0})} /> 
                        <span className="text-xs font-bold text-slate-500">TAHUN</span>
                      </div>
                      <div className="flex items-center gap-2 bg-slate-50 px-3 py-1 rounded border border-slate-200 print:bg-white print:border-gray-300">
                        <input type="number" className="w-12 bg-transparent text-right font-bold text-slate-800 outline-none print:text-black" value={formState.masaKerjaBulan} onChange={e => setFormState({...formState, masaKerjaBulan: parseInt(e.target.value) || 0})} /> 
                        <span className="text-xs font-bold text-slate-500">BULAN</span>
                      </div>
                   </div>
                </div>
              </div>

               {/* F & G & H */}
               <div className="bg-white/80 p-5 rounded-xl border border-slate-200 shadow-sm space-y-5 print:border print:border-gray-300 print:shadow-none print:p-4 print:break-inside-avoid print:bg-white">
                  <div>
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">F. Masalah Kehadiran</h3>
                    <select className="w-full border-b-2 border-slate-200 py-1.5 text-sm font-medium bg-transparent outline-none focus:border-blue-500 print:border-b print:border-gray-400 print:appearance-none print:text-black" value={formState.kehadiran} onChange={e => setFormState({...formState, kehadiran: e.target.value})}>
                      <option>Tepat Waktu</option>
                      <option>Kadang Terlambat</option>
                      <option>Sering Terlambat</option>
                    </select>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">G. Masalah Kesehatan</h3>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" checked={formState.masalahKesehatan === 'Tidak Pernah Sakit yang Berkepanjangan'} onChange={() => setFormState({...formState, masalahKesehatan: 'Tidak Pernah Sakit yang Berkepanjangan'})} className="accent-blue-600" /> 
                        <span className="text-sm text-slate-700 print:text-black">Tidak Pernah</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" checked={formState.masalahKesehatan === 'Pernah Sakit'} onChange={() => setFormState({...formState, masalahKesehatan: 'Pernah Sakit'})} className="accent-blue-600" /> 
                        <span className="text-sm text-slate-700 print:text-black">Pernah Sakit</span>
                      </label>
                    </div>
                  </div>
                   <div>
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">H. Relasi Kerja</h3>
                    <div className="grid grid-cols-3 gap-4">
                       {[
                         { label: 'ATASAN', val: formState.relasiAtasan, set: (v:string) => setFormState({...formState, relasiAtasan: v}) },
                         { label: 'REKAN', val: formState.relasiRekan, set: (v:string) => setFormState({...formState, relasiRekan: v}) },
                         { label: 'BAWAHAN', val: formState.relasiBawahan, set: (v:string) => setFormState({...formState, relasiBawahan: v}) }
                       ].map((item, idx) => (
                         <div key={idx} className="text-center bg-slate-50 p-2 rounded-lg border border-slate-100 print:border-gray-200 print:bg-white">
                           <div className="text-[10px] font-bold text-slate-400 mb-1">{item.label}</div>
                           <select 
                             className="w-full bg-transparent text-center font-bold text-sm text-slate-800 outline-none print:appearance-none print:text-black"
                             value={item.val} 
                             onChange={e => item.set(e.target.value)}
                           >
                             <option>Baik</option>
                             <option>Tidak Baik</option>
                           </select>
                         </div>
                       ))}
                    </div>
                  </div>
               </div>

            </div>

            {/* COLUMN 2 */}
            <div className="space-y-6 print:space-y-4">
              
              {/* I & J & K */}
              <div className="bg-white/80 p-5 rounded-xl border border-slate-200 shadow-sm space-y-5 print:border print:border-gray-300 print:shadow-none print:p-4 print:bg-white print:break-inside-avoid">
                 <div>
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">I. Integritas (Fraud)</h3>
                    <div className="space-y-2">
                      {['Tidak ada masalah Fraud', 'Terindikasi Fraud', 'Pelaku Fraud'].map(opt => (
                        <label key={opt} className={`flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer ${
                          formState.integritas === opt 
                            ? (opt.includes('Fraud') && opt !== 'Tidak ada masalah Fraud' ? 'bg-red-50 border-red-200 text-red-700 print:bg-red-100' : 'bg-green-50 border-green-200 text-green-700 print:bg-green-100') 
                            : 'border-slate-100 hover:bg-slate-50 print:bg-white'
                        } print:border-gray-200 print:p-2`}>
                           <input type="radio" checked={formState.integritas === opt} onChange={() => setFormState({...formState, integritas: opt})} className={`accent-${opt.includes('Fraud') && opt !== 'Tidak ada masalah Fraud' ? 'red' : 'green'}-600`} />
                           <span className="text-sm font-medium print:text-black">{opt}</span>
                        </label>
                      ))}
                    </div>
                 </div>

                 <div>
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">J. Performance</h3>
                    <div className="flex rounded-lg overflow-hidden border border-slate-200 print:border-gray-300">
                       {['Exceed Target', 'On Target', 'Not Achieve Target'].map(opt => (
                         <button 
                           key={opt}
                           onClick={() => setFormState({...formState, performance: opt})}
                           className={`flex-1 py-2 px-1 text-[11px] font-bold uppercase transition-colors ${
                             formState.performance === opt 
                               ? 'bg-blue-600 text-white' 
                               : 'bg-white text-slate-500 hover:bg-slate-50'
                           } print:border-r print:last:border-r-0 print:border-gray-300 ${formState.performance === opt ? 'print:bg-gray-800 print:text-white' : 'print:text-black'}`}
                         >
                           {opt}
                         </button>
                       ))}
                    </div>
                 </div>

                 <div>
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">K. Alasan Resign</h3>
                    <select className="w-full border border-slate-300 rounded-md p-2 text-sm mb-2 bg-white print:border-gray-400 print:appearance-none print:text-black" value={formState.alasanResignKategori} onChange={e => setFormState({...formState, alasanResignKategori: e.target.value})}>
                      <option>Mengundurkan Diri Baik-Baik</option>
                      <option>Mengundurkan Diri Tidak Baik-Baik</option>
                      <option>Tidak Perpanjang Kontrak</option>
                      <option>PHK / Reorganisasi</option>
                      <option>Unperform</option>
                      <option>Diputus Kontrak</option>
                    </select>
                    <input type="text" className="w-full border-b border-slate-300 py-1 text-sm bg-transparent outline-none placeholder:text-slate-300 print:border-gray-400 print:text-black" placeholder="Penjelasan detail jika ada..." value={formState.alasanResignDetail} onChange={e => setFormState({...formState, alasanResignDetail: e.target.value})} />
                 </div>
              </div>

               {/* L. Sosmed */}
               <div className="bg-white/80 p-5 rounded-xl border border-slate-200 shadow-sm print:border print:border-gray-300 print:shadow-none print:p-4 print:break-inside-avoid print:bg-white">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">L. Akun Media Sosial</h3>
                   <div className="space-y-1">
                      {['Baik - Akun tidak mengandung hal negatif', 'Konten Provokatif / SARA / Pornografi', 'Tata Bahasa & kata kasar', 'Lainnya'].map(opt => (
                        <label key={opt} className={`flex items-center gap-2 p-2 rounded cursor-pointer border transition-colors ${formState.sosmedCheck === opt ? 'border-blue-500 bg-blue-50 print:bg-blue-100' : 'border-transparent hover:bg-slate-50 print:bg-white'} print:border-none print:p-1`}>
                           <div className={`w-3 h-3 rounded-full border ${formState.sosmedCheck === opt ? 'bg-blue-600 border-blue-600 print:bg-black' : 'border-slate-400'}`}></div>
                           <input type="radio" checked={formState.sosmedCheck === opt} onChange={() => setFormState({...formState, sosmedCheck: opt})} className="hidden" />
                           <span className="text-sm text-slate-700 print:text-black">{opt}</span>
                        </label>
                      ))}
                    </div>
               </div>

               {/* M. Rekomendasi & Justifikasi (IMPROVED LAYOUT) */}
               <div className={`p-6 rounded-xl border-2 transition-all print:border-2 print:break-inside-avoid ${
                 formState.rekomendasi === 'Direkomendasikan' 
                   ? 'border-green-500 bg-green-50/40 print:bg-green-100' 
                   : 'border-red-500 bg-red-50/40 print:bg-red-100'
               } print:border-black`}>
                  
                  <h3 className="font-extrabold text-slate-900 border-b border-slate-900/10 pb-3 mb-4 text-sm uppercase tracking-widest flex items-center gap-2">
                    M. KESIMPULAN AKHIR
                  </h3>
                  
                  <div className="flex gap-4 mb-6">
                     <label className={`flex-1 flex flex-col items-center justify-center py-4 px-2 bg-white rounded-xl border-2 cursor-pointer transition-all shadow-sm ${
                       formState.rekomendasi === 'Direkomendasikan' 
                         ? 'border-green-600 shadow-green-100 ring-1 ring-green-600' 
                         : 'border-slate-200 opacity-60 hover:opacity-100 hover:border-green-300'
                     } print:border-black print:opacity-100`}>
                        <div className={`mb-2 w-6 h-6 rounded-full border-2 flex items-center justify-center ${formState.rekomendasi === 'Direkomendasikan' ? 'border-green-600' : 'border-slate-300'}`}>
                           {formState.rekomendasi === 'Direkomendasikan' && <div className="w-3 h-3 bg-green-600 rounded-full print:bg-black" />}
                        </div>
                        <input type="radio" className="hidden" checked={formState.rekomendasi === 'Direkomendasikan'} onChange={() => setFormState({...formState, rekomendasi: 'Direkomendasikan'})} />
                        <span className={`font-black text-sm uppercase tracking-wide ${formState.rekomendasi === 'Direkomendasikan' ? 'text-green-700' : 'text-slate-500'} print:text-black`}>Direkomendasikan</span>
                     </label>

                     <label className={`flex-1 flex flex-col items-center justify-center py-4 px-2 bg-white rounded-xl border-2 cursor-pointer transition-all shadow-sm ${
                       formState.rekomendasi === 'Tidak Rekomendasi' 
                         ? 'border-red-600 shadow-red-100 ring-1 ring-red-600' 
                         : 'border-slate-200 opacity-60 hover:opacity-100 hover:border-red-300'
                     } print:border-black print:opacity-100`}>
                        <div className={`mb-2 w-6 h-6 rounded-full border-2 flex items-center justify-center ${formState.rekomendasi === 'Tidak Rekomendasi' ? 'border-red-600' : 'border-slate-300'}`}>
                           {formState.rekomendasi === 'Tidak Rekomendasi' && <div className="w-3 h-3 bg-red-600 rounded-full print:bg-black" />}
                        </div>
                        <input type="radio" className="hidden" checked={formState.rekomendasi === 'Tidak Rekomendasi'} onChange={() => setFormState({...formState, rekomendasi: 'Tidak Rekomendasi'})} />
                        <span className={`font-black text-sm uppercase tracking-wide ${formState.rekomendasi === 'Tidak Rekomendasi' ? 'text-red-700' : 'text-slate-500'} print:text-black`}>TIDAK Direkomendasikan</span>
                     </label>
                  </div>

                  <div>
                     <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Justifikasi / Catatan HRD</label>
                     <textarea 
                        className="w-full h-32 p-4 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white resize-none leading-relaxed print:border-gray-400 print:text-black"
                        placeholder="Jelaskan detail alasan rekomendasi..."
                        value={formState.justifikasi}
                        onChange={e => setFormState({...formState, justifikasi: e.target.value})}
                     ></textarea>
                  </div>
               </div>

            </div>
          </div>
          
          {/* Footer Signatures */}
          <div className="mt-12 pt-8 border-t-2 border-slate-200 print:break-inside-avoid print:mt-8 print:pt-4">
             <div className="grid grid-cols-3 gap-8 text-center">
                <div>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-16">Dibuat Oleh,</p>
                   <input type="text" className="text-center font-bold text-slate-900 border-b border-slate-300 w-full bg-transparent focus:outline-none focus:border-blue-600 py-1" value={formState.pembuat} onChange={e => setFormState({...formState, pembuat: e.target.value})} />
                </div>
                <div>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-16">Diperiksa Oleh,</p>
                   <input type="text" className="text-center font-bold text-slate-900 border-b border-slate-300 w-full bg-transparent focus:outline-none focus:border-blue-600 py-1" value={formState.pemeriksa} onChange={e => setFormState({...formState, pemeriksa: e.target.value})} />
                </div>
                <div>
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-16">Diketahui Oleh,</p>
                   <input type="text" className="text-center font-bold text-slate-900 border-b border-slate-300 w-full bg-transparent focus:outline-none focus:border-blue-600 py-1" value={formState.mengetahui} onChange={e => setFormState({...formState, mengetahui: e.target.value})} />
                </div>
             </div>
             <div className="mt-8 text-[10px] text-slate-400 text-center print:text-black">
                Dicetak otomatis melalui HR Portal PT Swapro International pada {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
             </div>
          </div>

        </div>

        {/* Footer Actions (Screen Only) */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-end gap-3 z-10 shrink-0 print:hidden">
           <button onClick={onClose} className="px-5 py-2 rounded-lg text-slate-600 font-medium hover:bg-slate-100 transition-colors">Batal</button>
           <button onClick={handlePrint} className="px-5 py-2 rounded-lg bg-white border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-colors flex items-center gap-2 shadow-sm">
             <Download size={18} /> Download PDF
           </button>
           <button onClick={onClose} className="px-6 py-2 rounded-lg bg-slate-900 text-white font-bold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-900/20">
             <Save size={18} /> Simpan Hasil
           </button>
        </div>

      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
          body {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          body * {
            visibility: hidden;
          }
          .fixed {
            position: absolute !important;
            inset: 0 !important;
            height: auto !important;
            width: 100% !important;
            background: white !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          /* Target our modal wrapper specifically */
          .fixed > div {
             box-shadow: none !important;
             border: none !important;
             border-radius: 0 !important;
             max-height: none !important;
             width: 100% !important;
             max-width: 100% !important;
          }
          #printable-content, #printable-content * {
            visibility: visible;
          }
          #printable-content {
             position: absolute;
             left: 0;
             top: 0;
             width: 100%;
             margin: 0;
             padding: 20px 30px !important; 
             overflow: visible !important;
          }
          /* Make sure our custom print header is visible */
          .print\\:flex {
            display: flex !important;
            visibility: visible !important;
          }
          .print\\:flex * {
             visibility: visible !important;
          }
          input, textarea, select {
            border-color: #000 !important;
            color: #000 !important;
          }
        }
      `}</style>
    </div>
  );
};
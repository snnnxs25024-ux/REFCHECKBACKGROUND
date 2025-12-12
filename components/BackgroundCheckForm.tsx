import React, { useState, useEffect, ChangeEvent } from 'react';
import { 
  User, 
  Users, 
  Briefcase, 
  Share2, 
  Upload, 
  Save, 
  CheckCircle,
  Sparkles,
  AlertCircle,
  FileText,
  ArrowLeft,
  Instagram,
  Facebook,
  Linkedin,
  MapPin,
  GraduationCap,
  Building,
  CheckSquare,
  ShieldCheck,
  Info
} from 'lucide-react';
import { FormData, INITIAL_FORM_DATA, Gender, BloodType } from '../types';
import { Input } from './ui/Input';
import { SectionCard } from './ui/SectionCard';
import { analyzeApplicantProfile } from '../services/geminiService';

interface BackgroundCheckFormProps {
  onBack: () => void;
}

export const BackgroundCheckForm: React.FC<BackgroundCheckFormProps> = ({ onBack }) => {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);

  // Auto-calculate Age
  useEffect(() => {
    if (formData.tanggalLahir) {
      const birthDate = new Date(formData.tanggalLahir);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      setFormData(prev => ({ ...prev, usia: age >= 0 ? age : 0 }));
    }
  }, [formData.tanggalLahir]);

  // Auto-calculate Work Duration (Lama Bekerja)
  useEffect(() => {
    if (formData.periodeMulaiKerja && formData.periodeSelesaiKerja) {
      const start = new Date(formData.periodeMulaiKerja);
      const end = new Date(formData.periodeSelesaiKerja);
      
      if (start <= end) {
        let years = end.getFullYear() - start.getFullYear();
        let months = end.getMonth() - start.getMonth();
        
        if (months < 0) {
          years--;
          months += 12;
        }

        let durationString = "";
        if (years > 0) durationString += `${years} Tahun `;
        if (months > 0) durationString += `${months} Bulan`;
        if (years === 0 && months === 0) durationString = "Kurang dari 1 Bulan";

        setFormData(prev => ({ ...prev, lamaBekerja: durationString.trim() }));
      } else {
         setFormData(prev => ({ ...prev, lamaBekerja: "Tanggal tidak valid" }));
      }
    }
  }, [formData.periodeMulaiKerja, formData.periodeSelesaiKerja]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files && files.length > 0) {
      // Validate PDF
      if (files[0].type !== "application/pdf") {
        alert("Mohon upload file dengan format PDF.");
        e.target.value = ""; // reset input
        return;
      }
      setFormData(prev => ({ ...prev, [name]: files[0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) return;

    setIsSubmitting(true);
    
    // Simulate AI Analysis and Submission
    try {
      // Optional: Call Gemini for analysis on submit to summarize the profile
      const analysis = await analyzeApplicantProfile(formData);
      setAiAnalysis(analysis);
      
      // Simulate network request
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      window.scrollTo({ top: 0, behavior: 'smooth' });
      alert("Data berhasil disimpan! Terima kasih telah melengkapi formulir.");
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan saat menyimpan data.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper to check if degree requires IPK (Higher Education)
  const isHigherEducation = (degree: string) => {
    return ['D3', 'D4', 'S1', 'S2', 'S3'].includes(degree);
  };

  return (
    <div className="max-w-5xl mx-auto pb-10">
      
      {/* Navigation & Header */}
      <div className="mb-8 relative">
        <button 
          onClick={onBack}
          className="absolute left-0 top-0 flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors px-3 py-2 rounded-lg hover:bg-slate-100"
        >
          <ArrowLeft size={20} />
          <span className="text-sm font-medium">Kembali</span>
        </button>

        <div className="text-center pt-8 md:pt-0">
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Form Background Checking</h1>
          <div className="inline-block bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold tracking-wider mb-4">
            PT SWAPRO INTERNATIONAL
          </div>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Mohon isi data di bawah ini dengan lengkap dan jujur. Informasi ini bersifat rahasia dan digunakan semata-mata untuk keperluan proses rekrutmen dan administrasi HRD.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {/* AI Analysis Result Display */}
        {aiAnalysis && (
          <div className="mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6 flex items-start gap-4 shadow-sm animate-fade-in">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Sparkles className="text-blue-600 w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-blue-900 mb-2">Analisis Profil Singkat (AI)</h3>
              <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">{aiAnalysis}</p>
            </div>
          </div>
        )}

        {/* 1. Data Pribadi */}
        <SectionCard title="Data Pribadi" icon={User} description="Informasi identitas dasar pelamar">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input 
              label="Nama Lengkap" 
              name="namaLengkap" 
              value={formData.namaLengkap} 
              onChange={handleChange} 
              required 
              placeholder="Sesuai KTP"
            />
            <Input 
              label="NIK (Nomor Induk Kependudukan)" 
              name="nik" 
              value={formData.nik} 
              onChange={handleChange} 
              required 
              maxLength={16}
              placeholder="16 digit angka"
            />
            <Input 
              label="Email Pribadi" 
              name="email" 
              type="email"
              value={formData.email} 
              onChange={handleChange} 
              required 
              placeholder="contoh@email.com"
            />
            <Input 
              label="Nomor HP / WhatsApp" 
              name="noHp" 
              value={formData.noHp} 
              onChange={handleChange} 
              required 
              placeholder="0812..."
            />
            
            {/* Alamat KTP (Simple) */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Alamat Sesuai KTP <span className="text-red-500">*</span></label>
              <textarea 
                name="alamatKtp"
                value={formData.alamatKtp}
                onChange={handleChange}
                rows={2}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                required
                placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota/Kabupaten"
              />
            </div>

            {/* Split Domisili Address */}
            <div className="md:col-span-2 bg-slate-50 p-4 rounded-lg border border-slate-200">
              <div className="flex items-center gap-2 mb-4 text-slate-800 font-semibold border-b border-slate-200 pb-2">
                 <MapPin size={18} className="text-blue-600"/> Alamat Domisili Saat Ini
              </div>
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                <div className="md:col-span-6">
                   <Input label="Nama Jalan / Blok / No. Rumah" name="domisiliJalan" value={formData.domisiliJalan} onChange={handleChange} required placeholder="Jl. Mawar No. 12" />
                </div>
                <div className="md:col-span-1">
                   <Input label="RT" name="domisiliRt" value={formData.domisiliRt} onChange={handleChange} required placeholder="001" />
                </div>
                <div className="md:col-span-1">
                   <Input label="RW" name="domisiliRw" value={formData.domisiliRw} onChange={handleChange} required placeholder="002" />
                </div>
                <div className="md:col-span-2">
                   <Input label="Kelurahan / Desa" name="domisiliKelurahan" value={formData.domisiliKelurahan} onChange={handleChange} required />
                </div>
                <div className="md:col-span-2">
                   <Input label="Kecamatan" name="domisiliKecamatan" value={formData.domisiliKecamatan} onChange={handleChange} required />
                </div>
                <div className="md:col-span-2">
                   <Input label="Kota / Kabupaten" name="domisiliKota" value={formData.domisiliKota} onChange={handleChange} required />
                </div>
                <div className="md:col-span-2">
                   <Input label="Provinsi" name="domisiliProvinsi" value={formData.domisiliProvinsi} onChange={handleChange} required />
                </div>
                <div className="md:col-span-2">
                   <Input label="Kode Pos" name="domisiliKodePos" value={formData.domisiliKodePos} onChange={handleChange} required type="number" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Jenis Kelamin <span className="text-red-500">*</span></label>
              <select 
                name="jenisKelamin"
                value={formData.jenisKelamin}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-md bg-white focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              >
                <option value={Gender.MALE}>Laki-laki</option>
                <option value={Gender.FEMALE}>Perempuan</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Agama <span className="text-red-500">*</span></label>
              <select 
                name="agama"
                value={formData.agama}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-md bg-white focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              >
                <option value="Islam">Islam</option>
                <option value="Kristen Protestan">Kristen Protestan</option>
                <option value="Kristen Katolik">Kristen Katolik</option>
                <option value="Hindu">Hindu</option>
                <option value="Buddha">Buddha</option>
                <option value="Konghucu">Konghucu</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>

            <Input 
              label="Tempat Lahir" 
              name="tempatLahir" 
              value={formData.tempatLahir} 
              onChange={handleChange} 
              required 
            />
            
            <div className="grid grid-cols-2 gap-4">
              <Input 
                label="Tanggal Lahir" 
                name="tanggalLahir" 
                type="date"
                value={formData.tanggalLahir} 
                onChange={handleChange} 
                required 
              />
              <Input 
                label="Usia (Tahun)" 
                name="usia" 
                value={formData.usia.toString()} 
                readOnly 
                className="bg-slate-100 font-bold text-blue-700"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Golongan Darah</label>
              <select 
                name="golonganDarah"
                value={formData.golonganDarah}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-md bg-white focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              >
                <option value={BloodType.UNKNOWN}>- Tidak Tahu -</option>
                <option value={BloodType.A}>A</option>
                <option value={BloodType.B}>B</option>
                <option value={BloodType.AB}>AB</option>
                <option value={BloodType.O}>O</option>
              </select>
            </div>
          </div>
        </SectionCard>

        {/* 2. Data Keluarga */}
        <SectionCard title="Data Keluarga Inti" icon={Users} description="Data orang tua kandung sesuai Kartu Keluarga">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input 
              label="Nama Ayah Kandung" 
              name="namaAyahKandung" 
              value={formData.namaAyahKandung} 
              onChange={handleChange} 
              required 
            />
             <div className="grid grid-cols-2 gap-2">
              <Input 
                label="Tempat Lahir Ayah" 
                name="tempatLahirAyah" 
                value={formData.tempatLahirAyah} 
                onChange={handleChange} 
                required 
              />
              <Input 
                label="Tgl Lahir Ayah" 
                name="tanggalLahirAyah" 
                type="date"
                value={formData.tanggalLahirAyah} 
                onChange={handleChange} 
                required 
              />
            </div>

            <Input 
              label="Nama Ibu Kandung" 
              name="namaIbuKandung" 
              value={formData.namaIbuKandung} 
              onChange={handleChange} 
              required 
            />
            <div className="grid grid-cols-2 gap-2">
              <Input 
                label="Tempat Lahir Ibu" 
                name="tempatLahirIbu" 
                value={formData.tempatLahirIbu} 
                onChange={handleChange} 
                required 
              />
              <Input 
                label="Tgl Lahir Ibu" 
                name="tanggalLahirIbu" 
                type="date"
                value={formData.tanggalLahirIbu} 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>
        </SectionCard>

        {/* 3. Data Pendidikan */}
        <SectionCard title="Riwayat Pendidikan" icon={GraduationCap} description="Pendidikan terakhir yang ditempuh">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Jenjang Pendidikan <span className="text-red-500">*</span></label>
              <select 
                name="pendidikanTerakhir"
                value={formData.pendidikanTerakhir}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-slate-300 rounded-md bg-white focus:ring-blue-500 focus:border-blue-500 shadow-sm"
              >
                <option value="SMA/SMK">SMA / SMK / Sederajat</option>
                <option value="D3">Diploma (D3)</option>
                <option value="D4">Diploma (D4) / Sarjana Terapan</option>
                <option value="S1">Sarjana (S1)</option>
                <option value="S2">Magister (S2)</option>
                <option value="S3">Doktor (S3)</option>
              </select>
            </div>

            <div className="md:col-span-2">
               <Input label="Nama Sekolah / Universitas" name="namaSekolahUniversitas" value={formData.namaSekolahUniversitas} onChange={handleChange} required placeholder="Contoh: Universitas Indonesia" />
            </div>
            
            {/* Jurusan now available for all levels including SMA/SMK */}
            <div className="md:col-span-2 animate-fade-in">
               <Input label="Fakultas / Jurusan" name="fakultasJurusan" value={formData.fakultasJurusan} onChange={handleChange} required placeholder="Contoh: IPA / Teknik Mesin / Manajemen" />
            </div>

            {/* Changed from Date to Year Number */}
            <Input label="Tahun Masuk" name="tahunMasukPendidikan" type="number" placeholder="YYYY" min="1950" max="2099" value={formData.tahunMasukPendidikan} onChange={handleChange} required />
            <Input label="Tahun Lulus" name="tahunLulusPendidikan" type="number" placeholder="YYYY" min="1950" max="2099" value={formData.tahunLulusPendidikan} onChange={handleChange} required />

            {/* Conditional Fields for Higher Education (IPK only) */}
            {isHigherEducation(formData.pendidikanTerakhir) && (
              <div className="md:col-span-2 animate-fade-in">
                 <Input label="IPK Terakhir" name="ipk" value={formData.ipk} onChange={handleChange} required placeholder="Contoh: 3.50" type="number" step="0.01" max="4.00" />
              </div>
            )}
          </div>
        </SectionCard>

        {/* 4. Pengalaman Kerja */}
        <SectionCard title="Pengalaman Kerja" icon={Briefcase} description="Pengalaman kerja di perusahaan terakhir">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="md:col-span-2 bg-slate-50 p-4 rounded-lg border border-slate-200 mb-2">
              <div className="flex items-center gap-2 mb-4 text-slate-800 font-semibold border-b border-slate-200 pb-2">
                 <Building size={18} className="text-blue-600"/> Detail Perusahaan Terakhir
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <Input label="Nama Perusahaan" name="namaPerusahaan" value={formData.namaPerusahaan} onChange={handleChange} required />
                 <Input label="Posisi / Jabatan Terakhir" name="posisiTerakhir" value={formData.posisiTerakhir} onChange={handleChange} required />
                 
                 <Input label="Mulai Bekerja" name="periodeMulaiKerja" type="date" value={formData.periodeMulaiKerja} onChange={handleChange} required />
                 <Input label="Selesai Bekerja" name="periodeSelesaiKerja" type="date" value={formData.periodeSelesaiKerja} onChange={handleChange} required />
                 
                 <div className="md:col-span-2">
                    <Input 
                      label="Lama Bekerja (Otomatis)" 
                      name="lamaBekerja" 
                      value={formData.lamaBekerja} 
                      readOnly 
                      className="bg-slate-100 font-bold text-blue-700"
                    />
                 </div>

                 <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Deskripsi Pekerjaan <span className="text-red-500">*</span></label>
                  <textarea 
                    name="deskripsiPekerjaan"
                    value={formData.deskripsiPekerjaan}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                    required
                    placeholder="Jelaskan peran, tanggung jawab, dan pencapaian utama Anda..."
                  />
                </div>
              </div>
            </div>

            <div className="md:col-span-2 border-t pt-4">
                <h3 className="font-semibold text-slate-700 mb-4">Referensi & Alasan</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input 
                    label="Nama Atasan Terakhir" 
                    name="namaAtasanTerakhir" 
                    value={formData.namaAtasanTerakhir} 
                    onChange={handleChange} 
                    required 
                  />

                  <Input 
                    label="Jabatan Atasan" 
                    name="jabatanAtasan" 
                    value={formData.jabatanAtasan} 
                    onChange={handleChange} 
                    required 
                  />

                  <Input 
                    label="Nomor Telepon Atasan" 
                    name="nomorAtasan" 
                    value={formData.nomorAtasan} 
                    onChange={handleChange} 
                    required 
                    placeholder="Untuk referensi kerja"
                  />

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Alasan Resign <span className="text-red-500">*</span></label>
                    <textarea 
                      name="alasanResign"
                      value={formData.alasanResign}
                      onChange={handleChange}
                      rows={2}
                      className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                      required
                      placeholder="Alasan pindah atau berhenti dari perusahaan sebelumnya"
                    />
                  </div>
                </div>
            </div>
          </div>
        </SectionCard>

        {/* 4. Sosial Media */}
        <SectionCard title="Akun Sosial Media" icon={Share2} description="Jejak digital (kosongkan jika tidak punya)">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Instagram */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Instagram className="h-5 w-5 text-pink-600" />
              </div>
              <input
                type="text"
                name="instagram"
                value={formData.instagram}
                onChange={handleChange}
                placeholder="Username Instagram"
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-all placeholder:text-slate-400"
              />
            </div>

            {/* Facebook */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Facebook className="h-5 w-5 text-blue-600" />
              </div>
              <input
                type="text"
                name="facebook"
                value={formData.facebook}
                onChange={handleChange}
                placeholder="Username / Link Facebook"
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all placeholder:text-slate-400"
              />
            </div>

            {/* LinkedIn */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Linkedin className="h-5 w-5 text-blue-700" />
              </div>
              <input
                type="text"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
                placeholder="Link Profil LinkedIn"
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-700 focus:border-blue-700 outline-none transition-all placeholder:text-slate-400"
              />
            </div>

          </div>
        </SectionCard>

        {/* 5. Upload Dokumen */}
        <SectionCard title="Upload Dokumen" icon={Upload} description="Pastikan dokumen dalam format PDF">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors">
              <div className="bg-red-50 p-3 rounded-full mb-3">
                <FileText className="w-8 h-8 text-red-600" />
              </div>
              <label className="block text-sm font-medium text-slate-900 mb-1">
                Scan KTP (PDF) <span className="text-red-500">*</span>
              </label>
              <p className="text-xs text-slate-500 mb-4">Format PDF, Maks 2MB</p>
              <input 
                type="file" 
                name="fotoKtp"
                onChange={handleFileChange}
                required
                accept="application/pdf"
                className="text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-red-700 hover:file:bg-red-100"
              />
              {formData.fotoKtp && (
                 <div className="mt-2 text-xs text-green-600 font-medium flex items-center gap-1">
                   <CheckCircle size={12} /> {formData.fotoKtp.name}
                 </div>
              )}
            </div>

            <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors">
              <div className="bg-red-50 p-3 rounded-full mb-3">
                <FileText className="w-8 h-8 text-red-600" />
              </div>
              <label className="block text-sm font-medium text-slate-900 mb-1">
                Paklaring (PDF) <span className="text-red-500">*</span>
              </label>
              <p className="text-xs text-slate-500 mb-4">Format PDF, Maks 2MB</p>
              <input 
                type="file" 
                name="paklaring"
                onChange={handleFileChange}
                required
                accept="application/pdf"
                className="text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-red-700 hover:file:bg-red-100"
              />
              {formData.paklaring && (
                 <div className="mt-2 text-xs text-green-600 font-medium flex items-center gap-1">
                   <CheckCircle size={12} /> {formData.paklaring.name}
                 </div>
              )}
            </div>

          </div>
          <div className="mt-4 flex items-center gap-2 p-3 bg-yellow-50 text-yellow-800 rounded-lg text-sm border border-yellow-200">
             <AlertCircle size={16} />
             <span>Wajib mengupload file dokumen dalam format <strong>PDF</strong> agar mudah diverifikasi.</span>
          </div>
        </SectionCard>

        {/* Legal Consent Card - PREMIUM DESIGN */}
        <div 
          onClick={() => setFormData(prev => ({ ...prev, consent: !prev.consent }))}
          className={`mt-10 group relative rounded-xl border-2 transition-all duration-300 cursor-pointer overflow-hidden ${
            formData.consent 
              ? 'border-blue-600 bg-blue-50/30' 
              : 'border-slate-200 bg-white hover:border-blue-300 hover:shadow-md'
          }`}
        >
          <div className="p-6 flex items-start gap-5">
            {/* Icon Box */}
            <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300 ${
              formData.consent ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-100 text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-500'
            }`}>
              <ShieldCheck size={24} strokeWidth={formData.consent ? 2.5 : 2} />
            </div>

            <div className="flex-1 pt-1">
              <h3 className={`text-lg font-bold mb-2 transition-colors ${
                formData.consent ? 'text-blue-900' : 'text-slate-800'
              }`}>
                Pernyataan Keaslian & Legalitas Data
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Saya dengan ini menyatakan bahwa seluruh data dan dokumen yang saya lampirkan dalam formulir ini adalah <strong className="text-slate-900">BENAR, LENGKAP, dan SAH</strong> secara hukum. Saya memahami bahwa pemalsuan data dapat mengakibatkan diskualifikasi atau sanksi hukum sesuai peraturan perusahaan PT SWAPRO.
              </p>
            </div>

            {/* Custom Checkbox UI */}
            <div className={`flex-shrink-0 mt-1 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-300 ${
              formData.consent 
                ? 'bg-blue-600 border-blue-600 scale-110' 
                : 'border-slate-300 bg-white group-hover:border-blue-400'
            }`}>
              {formData.consent && <CheckSquare size={14} className="text-white" strokeWidth={3} />}
            </div>
          </div>
          
          {/* Decorative Bottom Bar */}
          <div className={`absolute bottom-0 left-0 h-1 transition-all duration-500 ${
            formData.consent ? 'w-full bg-blue-600' : 'w-0 bg-slate-300'
          }`} />
        </div>

        {/* Submit Button */}
        <div className="flex justify-end pt-8">
          <button
            type="submit"
            disabled={isSubmitting || !formData.consent}
            className={`flex items-center gap-2 px-10 py-4 rounded-xl font-bold text-white shadow-lg transform transition-all hover:-translate-y-0.5 ${
              isSubmitting || !formData.consent
                ? 'bg-slate-300 text-slate-500 cursor-not-allowed transform-none shadow-none' 
                : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:shadow-blue-300 hover:from-blue-700 hover:to-blue-800'
            }`}
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Memproses...
              </>
            ) : (
              <>
                <Save size={20} />
                Kirim Data Lamaran
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  );
};
export enum Gender {
  MALE = "Laki-laki",
  FEMALE = "Perempuan"
}

export enum BloodType {
  A = "A",
  B = "B",
  AB = "AB",
  O = "O",
  UNKNOWN = "-"
}

export interface FormData {
  // Personal Info
  namaLengkap: string;
  nik: string;
  noHp: string;
  email: string;
  alamatKtp: string;
  
  // Structured Domicile Address
  domisiliJalan: string;
  domisiliRt: string;
  domisiliRw: string;
  domisiliKelurahan: string;
  domisiliKecamatan: string;
  domisiliKota: string;
  domisiliProvinsi: string;
  domisiliKodePos: string;

  agama: string;
  jenisKelamin: Gender;
  golonganDarah: BloodType;
  tempatLahir: string;
  tanggalLahir: string;
  usia: number;

  // Family Info
  namaIbuKandung: string;
  namaAyahKandung: string;
  tempatLahirAyah: string;
  tanggalLahirAyah: string;
  tempatLahirIbu: string;
  tanggalLahirIbu: string;

  // Professional Info - Education
  pendidikanTerakhir: string;
  namaSekolahUniversitas: string;
  tahunMasukPendidikan: string; // Changed to Year string (YYYY)
  tahunLulusPendidikan: string; // Changed to Year string (YYYY)
  fakultasJurusan: string; // Available for all levels
  ipk: string; // Conditional for D3+

  // Professional Info - Experience
  namaPerusahaan: string;
  posisiTerakhir: string;
  periodeMulaiKerja: string;
  periodeSelesaiKerja: string;
  lamaBekerja: string;
  deskripsiPekerjaan: string;
  
  // Professional Info - References/Resign
  namaAtasanTerakhir: string;
  jabatanAtasan: string;
  nomorAtasan: string;
  alasanResign: string;

  // Social Media
  instagram: string;
  facebook: string;
  linkedin: string;

  // Files (PDF)
  fotoKtp: File | null;
  paklaring: File | null;

  // Consent
  consent: boolean;
}

export const INITIAL_FORM_DATA: FormData = {
  namaLengkap: "",
  nik: "",
  noHp: "",
  email: "",
  alamatKtp: "",
  
  // Domicile
  domisiliJalan: "",
  domisiliRt: "",
  domisiliRw: "",
  domisiliKelurahan: "",
  domisiliKecamatan: "",
  domisiliKota: "",
  domisiliProvinsi: "",
  domisiliKodePos: "",

  agama: "Islam",
  jenisKelamin: Gender.MALE,
  golonganDarah: BloodType.UNKNOWN,
  tempatLahir: "",
  tanggalLahir: "",
  usia: 0,
  
  namaIbuKandung: "",
  namaAyahKandung: "",
  tempatLahirAyah: "",
  tanggalLahirAyah: "",
  tempatLahirIbu: "",
  tanggalLahirIbu: "",
  
  // Education
  pendidikanTerakhir: "SMA/SMK",
  namaSekolahUniversitas: "",
  tahunMasukPendidikan: "",
  tahunLulusPendidikan: "",
  fakultasJurusan: "",
  ipk: "",

  // Experience
  namaPerusahaan: "",
  posisiTerakhir: "",
  periodeMulaiKerja: "",
  periodeSelesaiKerja: "",
  lamaBekerja: "",
  deskripsiPekerjaan: "",
  
  namaAtasanTerakhir: "",
  jabatanAtasan: "",
  nomorAtasan: "",
  alasanResign: "",
  
  instagram: "",
  facebook: "",
  linkedin: "",
  
  fotoKtp: null,
  paklaring: null,

  consent: false
};
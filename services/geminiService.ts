import { GoogleGenAI } from "@google/genai";
import { FormData } from "../types";

const API_KEY = process.env.API_KEY || "";

export const analyzeApplicantProfile = async (data: FormData): Promise<string> => {
  if (!API_KEY) {
    return "API Key not configured. Simulate: Profile looks complete and valid based on local validation.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    
    // Construct a safe summary of the data (excluding sensitive files)
    const profileSummary = `
      Applicant Name: ${data.namaLengkap}
      
      Last Education: ${data.pendidikanTerakhir} at ${data.namaSekolahUniversitas} (${data.tahunMasukPendidikan} - ${data.tahunLulusPendidikan})
      Major/Jurusan: ${data.fakultasJurusan || "N/A"}
      GPA: ${data.ipk || "N/A"}
      
      Last Experience: ${data.posisiTerakhir} at ${data.namaPerusahaan}
      Duration: ${data.lamaBekerja} (${data.periodeMulaiKerja} to ${data.periodeSelesaiKerja})
      Job Description: ${data.deskripsiPekerjaan}
      Reason for Resign: ${data.alasanResign}
      
      Age: ${data.usia}
      Domicile: ${data.domisiliKota}, ${data.domisiliProvinsi}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `
        Analyze the following brief background check data for a potential employee at PT SWAPRO.
        Provide a very short professional summary (max 3 sentences) highlighting their experience stability, education fit, and potential.
        
        Data:
        ${profileSummary}
      `,
    });

    return response.text || "No analysis generated.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Could not generate AI analysis at this time.";
  }
};
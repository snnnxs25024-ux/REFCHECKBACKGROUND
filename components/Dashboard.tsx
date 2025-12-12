import React, { useState } from 'react';
import { 
  Users, 
  UserCheck, 
  UserX, 
  Clock, 
  LogOut, 
  Search, 
  Filter, 
  MoreHorizontal,
  Briefcase,
  FileCheck
} from 'lucide-react';
import { ReferenceCheckModal } from './ReferenceCheckModal';

interface DashboardProps {
  onLogout: () => void;
}

// Dummy Data
const MOCK_CANDIDATES = [
  { id: 1, name: "Budi Santoso", position: "Sales Manager", date: "2024-05-20", status: "Pending", score: "85%" },
  { id: 2, name: "Siti Aminah", position: "Admin Staff", date: "2024-05-19", status: "Approved", score: "92%" },
  { id: 3, name: "Reza Rahardian", position: "Marketing", date: "2024-05-18", status: "Rejected", score: "40%" },
  { id: 4, name: "Dewi Lestari", position: "Finance", date: "2024-05-18", status: "Pending", score: "78%" },
  { id: 5, name: "Andi Wijaya", position: "IT Support", date: "2024-05-17", status: "Approved", score: "88%" },
  { id: 6, name: "Firyal Salsabila", position: "MAO Motor", date: "2024-05-16", status: "Pending", score: "81%" },
];

export const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);
  const [isReferenceModalOpen, setIsReferenceModalOpen] = useState(false);

  const handleOpenReference = (candidate: any) => {
    setSelectedCandidate(candidate);
    setIsReferenceModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-inter text-slate-900 flex flex-col">
      
      {/* Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">S</div>
              <span className="font-bold text-slate-800 text-lg">SWAPRO <span className="text-slate-400 font-normal">HR Portal</span></span>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex flex-col items-end mr-2">
                <span className="text-sm font-bold text-slate-700">Administrator</span>
                <span className="text-xs text-slate-500">Recruitment Team</span>
              </div>
              <button 
                onClick={onLogout}
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Dashboard Rekrutmen</h1>
          <p className="text-slate-500">Ringkasan aktivitas pelamar hari ini.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
              <Users size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Total Pelamar</p>
              <h3 className="text-2xl font-bold text-slate-900">142</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-yellow-50 text-yellow-600 rounded-lg">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Menunggu Review</p>
              <h3 className="text-2xl font-bold text-slate-900">18</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-lg">
              <UserCheck size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Lolos Seleksi</p>
              <h3 className="text-2xl font-bold text-slate-900">45</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-red-50 text-red-600 rounded-lg">
              <UserX size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Ditolak</p>
              <h3 className="text-2xl font-bold text-slate-900">79</h3>
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-slate-800">Kandidat Terbaru</h2>
            
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Cari nama / posisi..." 
                  className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="px-3 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
                <Filter size={18} />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-xs uppercase font-semibold text-slate-500">
                <tr>
                  <th className="px-6 py-4">Nama Kandidat</th>
                  <th className="px-6 py-4">Posisi Dilamar</th>
                  <th className="px-6 py-4">Tanggal Masuk</th>
                  <th className="px-6 py-4">AI Score</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_CANDIDATES.map((candidate) => (
                  <tr key={candidate.id} className="hover:bg-blue-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                          {candidate.name.charAt(0)}
                        </div>
                        <div className="font-medium text-slate-900">{candidate.name}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Briefcase size={14} className="text-slate-400" />
                        {candidate.position}
                      </div>
                    </td>
                    <td className="px-6 py-4">{candidate.date}</td>
                    <td className="px-6 py-4">
                       <span className={`font-bold ${
                         parseInt(candidate.score) > 80 ? 'text-green-600' : 
                         parseInt(candidate.score) > 60 ? 'text-yellow-600' : 'text-red-600'
                       }`}>
                         {candidate.score}
                       </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        candidate.status === 'Approved' ? 'bg-green-100 text-green-800' :
                        candidate.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {candidate.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => handleOpenReference(candidate)}
                        className="text-slate-400 hover:text-blue-600 p-2 hover:bg-blue-50 rounded-full transition-colors flex items-center gap-1 ml-auto"
                        title="Proses Penilaian"
                      >
                         <FileCheck size={18} />
                         <span className="hidden group-hover:inline text-xs font-bold">Review</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50 text-center text-xs text-slate-500">
            Menampilkan 5 pelamar terbaru
          </div>
        </div>
      </main>

      {/* Reference Check Modal */}
      {selectedCandidate && (
        <ReferenceCheckModal 
          isOpen={isReferenceModalOpen} 
          onClose={() => setIsReferenceModalOpen(false)} 
          candidateName={selectedCandidate.name}
          position={selectedCandidate.position}
        />
      )}
    </div>
  );
};
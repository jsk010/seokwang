
import React, { useState, useEffect } from 'react';
import { ThemeType, ChurchData, Sermon, ChurchEvent } from './types';
import ThemePreview from './components/ThemePreview';
import { Layout, Zap, Layers, Type, Lock, Unlock, X, Check, Key } from 'lucide-react';
import { INITIAL_CHURCH_DATA } from './constants';

const App: React.FC = () => {
  const [currentTheme, setCurrentTheme] = useState<ThemeType>(ThemeType.MODERN);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [churchData, setChurchData] = useState<ChurchData>(INITIAL_CHURCH_DATA);
  const [editingItem, setEditingItem] = useState<{ type: string; index?: number } | null>(null);

  // 관리자 비밀번호 설정
  const ADMIN_PASSWORD = "0326";

  useEffect(() => {
    const saved = localStorage.getItem('church_content_data');
    if (saved) {
      try {
        setChurchData(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load saved data");
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('church_content_data', JSON.stringify(churchData));
  }, [churchData]);

  const handleAdminToggle = () => {
    if (isAdmin) {
      setIsAdmin(false);
    } else {
      setIsPasswordModalOpen(true);
      setPasswordInput('');
      setPasswordError(false);
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAdmin(true);
      setIsPasswordModalOpen(false);
      setPasswordError(false);
    } else {
      setPasswordError(true);
    }
  };

  const handleUpdate = (newData: Partial<ChurchData>) => {
    setChurchData(prev => ({ ...prev, ...newData }));
    setEditingItem(null);
  };

  const handleEditSermon = (index: number, sermon: Sermon) => {
    const newSermons = [...churchData.sermons];
    newSermons[index] = sermon;
    handleUpdate({ sermons: newSermons });
  };

  const handleEditEvent = (index: number, event: ChurchEvent) => {
    const newEvents = [...churchData.events];
    newEvents[index] = event;
    handleUpdate({ events: newEvents });
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Admin Panel / Theme Selector */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] bg-white/90 backdrop-blur-xl border border-slate-200 p-2 rounded-2xl shadow-2xl flex flex-wrap justify-center gap-2 max-w-[95vw]">
        <div className="flex border-r pr-2 mr-2 gap-1">
          <button 
            onClick={() => setCurrentTheme(ThemeType.MODERN)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all font-bold ${currentTheme === ThemeType.MODERN ? 'bg-indigo-600 text-white shadow-lg' : 'hover:bg-slate-100 text-slate-600'}`}
          >
            <Zap size={16} /> <span className="hidden sm:inline">Modern</span>
          </button>
          <button 
            onClick={() => setCurrentTheme(ThemeType.TRADITIONAL)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all font-bold ${currentTheme === ThemeType.TRADITIONAL ? 'bg-amber-800 text-white shadow-lg' : 'hover:bg-slate-100 text-slate-600'}`}
          >
            <Layers size={16} /> <span className="hidden sm:inline">Tradition</span>
          </button>
          <button 
            onClick={() => setCurrentTheme(ThemeType.MINIMAL)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all font-bold ${currentTheme === ThemeType.MINIMAL ? 'bg-black text-white shadow-lg' : 'hover:bg-slate-100 text-slate-600'}`}
          >
            <Type size={16} /> <span className="hidden sm:inline">Minimal</span>
          </button>
        </div>
        
        <button 
          onClick={handleAdminToggle}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all font-bold ${isAdmin ? 'bg-rose-600 text-white shadow-lg' : 'bg-slate-200 text-slate-700'}`}
        >
          {isAdmin ? <Unlock size={16} /> : <Lock size={16} />}
          {isAdmin ? '편집 모드 ON' : '편집 모드'}
        </button>
      </div>

      {/* Password Verification Modal */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 z-[300] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in fade-in duration-300 p-8">
            <div className="flex flex-col items-center text-center mb-8">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-4">
                <Key size={32} />
              </div>
              <h2 className="text-2xl font-bold mb-2">관리자 인증</h2>
              <p className="text-slate-500">편집 모드 진입을 위해 비밀번호를 입력해주세요.</p>
            </div>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <input 
                  type="password" 
                  placeholder="비밀번호 입력"
                  className={`w-full px-6 py-4 rounded-xl border-2 outline-none transition-all ${passwordError ? 'border-rose-500 focus:ring-rose-200' : 'border-slate-100 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-50'}`}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  autoFocus
                />
                {passwordError && <p className="text-rose-500 text-sm mt-2 text-center">비밀번호가 올바르지 않습니다.</p>}
              </div>
              <div className="flex gap-3">
                <button 
                  type="button"
                  onClick={() => setIsPasswordModalOpen(false)}
                  className="flex-1 py-4 bg-slate-100 rounded-xl font-bold hover:bg-slate-200"
                >
                  취소
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg"
                >
                  확인
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Editing Modals */}
      {editingItem && (
        <div className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in fade-in duration-300">
            <div className="px-8 py-6 border-b flex justify-between items-center bg-slate-50">
              <h2 className="text-xl font-bold flex items-center gap-2">
                {editingItem.type === 'hero' ? '히어로 섹션 수정' : 
                 editingItem.type === 'sermon' ? '설교 정보 수정' : '소식 수정'}
              </h2>
              <button onClick={() => setEditingItem(null)} className="text-slate-400 hover:text-slate-900"><X /></button>
            </div>
            
            <div className="p-8 space-y-4 max-h-[70vh] overflow-y-auto">
              {editingItem.type === 'hero' && (
                <>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">제목</label>
                    <input className="w-full border rounded-lg p-3" defaultValue={churchData.heroTitle} onChange={(e) => handleUpdate({ heroTitle: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">강조 텍스트</label>
                    <input className="w-full border rounded-lg p-3" defaultValue={churchData.heroHighlight} onChange={(e) => handleUpdate({ heroHighlight: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">설명 문구</label>
                    <textarea className="w-full border rounded-lg p-3 h-24" defaultValue={churchData.heroSubtext} onChange={(e) => handleUpdate({ heroSubtext: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">배경 이미지 URL</label>
                    <input className="w-full border rounded-lg p-3" defaultValue={churchData.heroImage} onChange={(e) => handleUpdate({ heroImage: e.target.value })} />
                  </div>
                </>
              )}

              {editingItem.type === 'sermon' && typeof editingItem.index === 'number' && (
                <>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">설교 제목</label>
                    <input className="w-full border rounded-lg p-3" defaultValue={churchData.sermons[editingItem.index].title} onChange={(e) => handleEditSermon(editingItem.index!, { ...churchData.sermons[editingItem.index!], title: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1">설교자</label>
                      <input className="w-full border rounded-lg p-3" defaultValue={churchData.sermons[editingItem.index].speaker} onChange={(e) => handleEditSermon(editingItem.index!, { ...churchData.sermons[editingItem.index!], speaker: e.target.value })} />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1">날짜</label>
                      <input className="w-full border rounded-lg p-3" defaultValue={churchData.sermons[editingItem.index].date} onChange={(e) => handleEditSermon(editingItem.index!, { ...churchData.sermons[editingItem.index!], date: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">카테고리</label>
                    <input className="w-full border rounded-lg p-3" defaultValue={churchData.sermons[editingItem.index].category} onChange={(e) => handleEditSermon(editingItem.index!, { ...churchData.sermons[editingItem.index!], category: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">유튜브 영상 URL</label>
                    <input 
                      className="w-full border rounded-lg p-3" 
                      placeholder="https://www.youtube.com/watch?v=..."
                      defaultValue={churchData.sermons[editingItem.index].videoUrl} 
                      onChange={(e) => handleEditSermon(editingItem.index!, { ...churchData.sermons[editingItem.index!], videoUrl: e.target.value })} 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">별도 썸네일 URL (비워두면 유튜브 썸네일 사용)</label>
                    <input className="w-full border rounded-lg p-3" defaultValue={churchData.sermons[editingItem.index].thumbnail} onChange={(e) => handleEditSermon(editingItem.index!, { ...churchData.sermons[editingItem.index!], thumbnail: e.target.value })} />
                  </div>
                </>
              )}

              {editingItem.type === 'event' && typeof editingItem.index === 'number' && (
                <>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">소식 제목</label>
                    <input className="w-full border rounded-lg p-3" defaultValue={churchData.events[editingItem.index].title} onChange={(e) => handleEditEvent(editingItem.index!, { ...churchData.events[editingItem.index!], title: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">날짜 및 시간</label>
                    <input className="w-full border rounded-lg p-3" defaultValue={churchData.events[editingItem.index].date} onChange={(e) => handleEditEvent(editingItem.index!, { ...churchData.events[editingItem.index!], date: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">장소</label>
                    <input className="w-full border rounded-lg p-3" defaultValue={churchData.events[editingItem.index].location} onChange={(e) => handleEditEvent(editingItem.index!, { ...churchData.events[editingItem.index!], location: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">상세 설명</label>
                    <textarea className="w-full border rounded-lg p-3 h-24" defaultValue={churchData.events[editingItem.index].description} onChange={(e) => handleEditEvent(editingItem.index!, { ...churchData.events[editingItem.index!], description: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">이미지 URL</label>
                    <input className="w-full border rounded-lg p-3" defaultValue={churchData.events[editingItem.index].image} onChange={(e) => handleEditEvent(editingItem.index!, { ...churchData.events[editingItem.index!], image: e.target.value })} />
                  </div>
                </>
              )}
            </div>

            <div className="p-8 border-t flex gap-4">
              <button onClick={() => setEditingItem(null)} className="flex-1 py-4 bg-slate-100 rounded-xl font-bold hover:bg-slate-200">취소</button>
              <button onClick={() => setEditingItem(null)} className="flex-1 py-4 bg-indigo-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700">
                <Check size={18} /> 저장 완료
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Render the selected template */}
      <ThemePreview 
        themeType={currentTheme} 
        churchData={churchData} 
        isAdmin={isAdmin}
        onEdit={(type, index) => setEditingItem({ type, index })}
      />
    </div>
  );
};

export default App;

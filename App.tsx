
import React, { useState, useEffect } from 'react';
import { ThemeType, ViewType, ChurchData, Sermon, ChurchEvent } from './types.ts';
import ThemePreview from './components/ThemePreview.tsx';
import { Zap, Layers, Type, Lock, Unlock, X, Check, Key, Image as ImageIcon, Link as LinkIcon, Calendar as CalendarIcon, MapPin } from 'lucide-react';
import { INITIAL_CHURCH_DATA } from './constants.tsx';

const App: React.FC = () => {
  const [currentTheme, setCurrentTheme] = useState<ThemeType>(ThemeType.MODERN);
  const [currentView, setCurrentView] = useState<ViewType>(ViewType.HOME);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [churchData, setChurchData] = useState<ChurchData>(INITIAL_CHURCH_DATA);
  const [backupData, setBackupData] = useState<ChurchData | null>(null);
  const [editingItem, setEditingItem] = useState<{ type: string; index?: number } | null>(null);

  const ADMIN_PASSWORD = "0326";

  useEffect(() => {
    const saved = localStorage.getItem('church_content_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setChurchData({ ...INITIAL_CHURCH_DATA, ...parsed });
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

  const updateData = (newData: Partial<ChurchData>) => {
    setChurchData(prev => ({ ...prev, ...newData }));
  };

  const handleEditSermon = (index: number, sermon: Sermon) => {
    const newSermons = [...churchData.sermons];
    newSermons[index] = sermon;
    updateData({ sermons: newSermons });
  };

  const handleEditEvent = (index: number, event: ChurchEvent) => {
    const newEvents = [...churchData.events];
    newEvents[index] = event;
    updateData({ events: newEvents });
  };

  const startEditing = (type: string, index?: number) => {
    setBackupData({ ...churchData });
    setEditingItem({ type, index });
  };

  const handleCancel = () => {
    if (backupData) {
      setChurchData(backupData);
    }
    setEditingItem(null);
    setBackupData(null);
  };

  const handleSave = () => {
    setEditingItem(null);
    setBackupData(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans selection:bg-indigo-100">
      {/* 테마 및 관리자 패널 */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] bg-white/90 backdrop-blur-xl border border-slate-200 p-2 rounded-2xl shadow-2xl flex flex-wrap justify-center gap-2 max-w-[95vw]">
        <div className="flex border-r pr-2 mr-2 gap-1">
          <button 
            onClick={() => setCurrentTheme(ThemeType.MODERN)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all font-bold text-sm ${currentTheme === ThemeType.MODERN ? 'bg-indigo-600 text-white shadow-lg' : 'hover:bg-slate-100 text-slate-600'}`}
          >
            <Zap size={14} /> <span className="hidden sm:inline">Modern</span>
          </button>
          <button 
            onClick={() => setCurrentTheme(ThemeType.TRADITIONAL)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all font-bold text-sm ${currentTheme === ThemeType.TRADITIONAL ? 'bg-amber-800 text-white shadow-lg' : 'hover:bg-slate-100 text-slate-600'}`}
          >
            <Layers size={14} /> <span className="hidden sm:inline">Tradition</span>
          </button>
          <button 
            onClick={() => setCurrentTheme(ThemeType.MINIMAL)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all font-bold text-sm ${currentTheme === ThemeType.MINIMAL ? 'bg-black text-white shadow-lg' : 'hover:bg-slate-100 text-slate-600'}`}
          >
            <Type size={14} /> <span className="hidden sm:inline">Minimal</span>
          </button>
        </div>
        
        <button 
          onClick={handleAdminToggle}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all font-bold text-sm ${isAdmin ? 'bg-rose-600 text-white shadow-lg' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}
        >
          {isAdmin ? <Unlock size={14} /> : <Lock size={14} />}
          {isAdmin ? '편집 모드 ON' : '편집 모드'}
        </button>
      </div>

      {/* 비밀번호 확인 모달 */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 z-[300] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden p-8">
            <div className="flex flex-col items-center text-center mb-8">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-4">
                <Key size={32} />
              </div>
              <h2 className="text-2xl font-bold mb-2">관리자 인증</h2>
              <p className="text-slate-500 text-sm">편집 모드 진입을 위해 비밀번호(0326)를 입력해주세요.</p>
            </div>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <input 
                type="password" 
                placeholder="비밀번호 입력"
                className={`w-full px-6 py-4 rounded-xl border-2 outline-none transition-all ${passwordError ? 'border-rose-500 bg-rose-50' : 'border-slate-100 focus:border-indigo-600'}`}
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                autoFocus
              />
              {passwordError && <p className="text-rose-500 text-xs text-center font-bold">비밀번호가 올바르지 않습니다.</p>}
              <div className="flex gap-3">
                <button type="button" onClick={() => setIsPasswordModalOpen(false)} className="flex-1 py-4 bg-slate-100 rounded-xl font-bold hover:bg-slate-200 transition-colors">취소</button>
                <button type="submit" className="flex-1 py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg transition-colors">확인</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 통합 편집 모달 */}
      {editingItem && (
        <div className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-8 py-6 border-b flex justify-between items-center bg-slate-50 shrink-0">
              <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                <ImageIcon size={20} className="text-indigo-600" />
                {editingItem.type.toUpperCase()} 편집
              </h2>
              <button onClick={handleCancel} className="text-slate-400 hover:text-slate-900 transition-colors"><X /></button>
            </div>
            
            <div className="p-8 space-y-6 overflow-y-auto">
              {editingItem.type === 'hero' && (
                <div className="space-y-4">
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">메인 제목</label><input className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-indigo-600 outline-none" defaultValue={churchData.heroTitle} onChange={(e) => updateData({ heroTitle: e.target.value })} /></div>
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">강조 텍스트</label><input className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-indigo-600 outline-none" defaultValue={churchData.heroHighlight} onChange={(e) => updateData({ heroHighlight: e.target.value })} /></div>
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">설명 문구</label><textarea className="w-full border-2 border-slate-100 rounded-xl p-3 h-24 focus:border-indigo-600 outline-none" defaultValue={churchData.heroSubtext} onChange={(e) => updateData({ heroSubtext: e.target.value })} /></div>
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">배경 이미지 URL</label><input className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-indigo-600 outline-none" defaultValue={churchData.heroImage} onChange={(e) => updateData({ heroImage: e.target.value })} /></div>
                </div>
              )}
              {editingItem.type === 'welcome-header' && (
                <div className="space-y-4">
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">환영 제목</label><input className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-indigo-600 outline-none" defaultValue={churchData.welcomeTitle} onChange={(e) => updateData({ welcomeTitle: e.target.value })} /></div>
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">소개글</label><textarea className="w-full border-2 border-slate-100 rounded-xl p-3 h-24 focus:border-indigo-600 outline-none" defaultValue={churchData.welcomeSubtext} onChange={(e) => updateData({ welcomeSubtext: e.target.value })} /></div>
                </div>
              )}
              {editingItem.type === 'vision-cards' && (
                <div className="space-y-4">
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">비전 설명</label><textarea className="w-full border-2 border-slate-100 rounded-xl p-3 h-20 focus:border-indigo-600 outline-none" defaultValue={churchData.visionText} onChange={(e) => updateData({ visionText: e.target.value })} /></div>
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">역사 설명</label><textarea className="w-full border-2 border-slate-100 rounded-xl p-3 h-20 focus:border-indigo-600 outline-none" defaultValue={churchData.historyText} onChange={(e) => updateData({ historyText: e.target.value })} /></div>
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">리더십 설명</label><textarea className="w-full border-2 border-slate-100 rounded-xl p-3 h-20 focus:border-indigo-600 outline-none" defaultValue={churchData.leadershipText} onChange={(e) => updateData({ leadershipText: e.target.value })} /></div>
                </div>
              )}
              {editingItem.type === 'pastor' && (
                <div className="space-y-4">
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">인사말 본문</label><textarea className="w-full border-2 border-slate-100 rounded-xl p-3 h-32 focus:border-indigo-600 outline-none" defaultValue={churchData.pastorGreeting} onChange={(e) => updateData({ pastorGreeting: e.target.value })} /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">성함</label><input className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-indigo-600 outline-none" defaultValue={churchData.pastorName} onChange={(e) => updateData({ pastorName: e.target.value })} /></div>
                    <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">직함</label><input className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-indigo-600 outline-none" defaultValue={churchData.pastorTitle} onChange={(e) => updateData({ pastorTitle: e.target.value })} /></div>
                  </div>
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">사진 URL</label><input className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-indigo-600 outline-none" defaultValue={churchData.pastorImage} onChange={(e) => updateData({ pastorImage: e.target.value })} /></div>
                </div>
              )}
              {editingItem.type === 'community' && (
                <div className="space-y-4">
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">커뮤니티 제목</label><input className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-indigo-600 outline-none" defaultValue={churchData.communityTitle} onChange={(e) => updateData({ communityTitle: e.target.value })} /></div>
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">도입부 설명</label><textarea className="w-full border-2 border-slate-100 rounded-xl p-3 h-24 focus:border-indigo-600 outline-none" defaultValue={churchData.communityIntro} onChange={(e) => updateData({ communityIntro: e.target.value })} /></div>
                </div>
              )}
              {editingItem.type === 'registration' && (
                <div className="space-y-4">
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">등록 섹션 제목</label><input className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-indigo-600 outline-none" defaultValue={churchData.registrationTitle} onChange={(e) => updateData({ registrationTitle: e.target.value })} /></div>
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">설명</label><textarea className="w-full border-2 border-slate-100 rounded-xl p-3 h-24 focus:border-indigo-600 outline-none" defaultValue={churchData.registrationSubtext} onChange={(e) => updateData({ registrationSubtext: e.target.value })} /></div>
                </div>
              )}
              {editingItem.type === 'sermon' && typeof editingItem.index === 'number' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-2 p-3 bg-indigo-50 rounded-xl text-indigo-700 text-sm font-bold"><LinkIcon size={16}/> 설교 영상 정보</div>
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">제목</label><input className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-indigo-600 outline-none" defaultValue={churchData.sermons[editingItem.index].title} onChange={(e) => handleEditSermon(editingItem.index!, { ...churchData.sermons[editingItem.index!], title: e.target.value })} /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">날짜</label><input className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-indigo-600 outline-none" defaultValue={churchData.sermons[editingItem.index].date} onChange={(e) => handleEditSermon(editingItem.index!, { ...churchData.sermons[editingItem.index!], date: e.target.value })} /></div>
                    <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">카테고리</label><input className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-indigo-600 outline-none" defaultValue={churchData.sermons[editingItem.index].category} onChange={(e) => handleEditSermon(editingItem.index!, { ...churchData.sermons[editingItem.index!], category: e.target.value })} /></div>
                  </div>
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">유튜브 URL</label><input className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-indigo-600 outline-none" defaultValue={churchData.sermons[editingItem.index].videoUrl} onChange={(e) => handleEditSermon(editingItem.index!, { ...churchData.sermons[editingItem.index!], videoUrl: e.target.value })} /></div>
                </div>
              )}
              {editingItem.type === 'event' && typeof editingItem.index === 'number' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-2 p-3 bg-indigo-50 rounded-xl text-indigo-700 text-sm font-bold"><CalendarIcon size={16}/> 소식 정보</div>
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">제목</label><input className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-indigo-600 outline-none" defaultValue={churchData.events[editingItem.index].title} onChange={(e) => handleEditEvent(editingItem.index!, { ...churchData.events[editingItem.index!], title: e.target.value })} /></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">날짜</label><input className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-indigo-600 outline-none" defaultValue={churchData.events[editingItem.index].date} onChange={(e) => handleEditEvent(editingItem.index!, { ...churchData.events[editingItem.index!], date: e.target.value })} /></div>
                    <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">시간</label><input className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-indigo-600 outline-none" defaultValue={churchData.events[editingItem.index].time} onChange={(e) => handleEditEvent(editingItem.index!, { ...churchData.events[editingItem.index!], time: e.target.value })} /></div>
                  </div>
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">장소</label><input className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-indigo-600 outline-none" defaultValue={churchData.events[editingItem.index].location} onChange={(e) => handleEditEvent(editingItem.index!, { ...churchData.events[editingItem.index!], location: e.target.value })} /></div>
                  <div><label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">이미지 URL</label><input className="w-full border-2 border-slate-100 rounded-xl p-3 focus:border-indigo-600 outline-none" defaultValue={churchData.events[editingItem.index].image} onChange={(e) => handleEditEvent(editingItem.index!, { ...churchData.events[editingItem.index!], image: e.target.value })} /></div>
                </div>
              )}
            </div>

            <div className="p-8 border-t flex gap-4 shrink-0 bg-white">
              <button onClick={handleCancel} className="flex-1 py-4 bg-slate-100 rounded-xl font-bold hover:bg-slate-200 transition-colors">취소</button>
              <button onClick={handleSave} className="flex-1 py-4 bg-indigo-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 shadow-lg transition-colors">
                <Check size={18} /> 저장 완료
              </button>
            </div>
          </div>
        </div>
      )}

      <ThemePreview 
        themeType={currentTheme} 
        churchData={churchData} 
        isAdmin={isAdmin}
        view={currentView}
        setView={setCurrentView}
        onEdit={(type, index) => startEditing(type, index)}
      />
    </div>
  );
};

export default App;

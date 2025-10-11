
import React, { useState, useCallback, useEffect, useRef, FormEvent } from 'react';
import ReactDOM from 'react-dom/client';

// =================================================================
// TYPES (from types.ts)
// =================================================================
interface PracticeWord {
  word: string;
  startsWith: 'L' | 'N';
  difficulty: number;
}

type Difficulty = 'easy' | 'hard';

type GameMode = 'system' | 'user_permanent' | 'user_temporary';

interface ScoreRecord {
  id: string;
  playerName: string;
  correct: number;
  total: number;
  difficulty: Difficulty;
  timestamp: number;
  duration: number; // in seconds
}


// =================================================================
// CONSTANTS (from constants.ts)
// =================================================================
const WORD_LIST: PracticeWord[] = [
  // Words starting with L
  { word: 'Linh', startsWith: 'L', difficulty: 1 },
  { word: 'Lịch', startsWith: 'L', difficulty: 1 },
  { word: 'Lụa', startsWith: 'L', difficulty: 1 },
  { word: 'Lòng', startsWith: 'L', difficulty: 1 },
  { word: 'Lớp', startsWith: 'L', difficulty: 1 },
  { word: 'Lúc', startsWith: 'L', difficulty: 1 },
  { word: 'Lối', startsWith: 'L', difficulty: 1 },
  { word: 'Lỗ', startsWith: 'L', difficulty: 1 },
  { word: 'Lãi', startsWith: 'L', difficulty: 1 },
  { word: 'Lão', startsWith: 'L', difficulty: 1 },
  { word: 'Lực', startsWith: 'L', difficulty: 1 },
  { word: 'Lệnh', startsWith: 'L', difficulty: 1 },
  { word: 'Lưỡi', startsWith: 'L', difficulty: 1 },
  { word: 'Lươn', startsWith: 'L', difficulty: 1 },
  { word: 'Lưới', startsWith: 'L', difficulty: 1 },
  { word: 'Luật', startsWith: 'L', difficulty: 1 },
  { word: 'Lốp', startsWith: 'L', difficulty: 1 },
  { word: 'Lọ', startsWith: 'L', difficulty: 1 },
  { word: 'Lim', startsWith: 'L', difficulty: 1 },
  { word: 'Lân', startsWith: 'L', difficulty: 1 },
  { word: 'Lẻ', startsWith: 'L', difficulty: 1 },
  { word: 'Lác', startsWith: 'L', difficulty: 1 },
  { word: 'Lép', startsWith: 'L', difficulty: 1 },
  { word: 'Lập luận', startsWith: 'L', difficulty: 1 },
  { word: 'Lưu loát', startsWith: 'L', difficulty: 1 },
  { word: 'Lấp lánh', startsWith: 'L', difficulty: 1 },
  { word: 'Lạc lõng', startsWith: 'L', difficulty: 1 },
  { word: 'Lòng lợn', startsWith: 'L', difficulty: 1 },
  { word: 'Làm lành', startsWith: 'L', difficulty: 1 },
  { word: 'Lạnh lùng', startsWith: 'L', difficulty: 1 },
  { word: 'Lung lay', startsWith: 'L', difficulty: 1 },
  { word: 'Lễ phép', startsWith: 'L', difficulty: 1 },
  { word: 'Lý lịch', startsWith: 'L', difficulty: 1 },
  { word: 'Làm lơ', startsWith: 'L', difficulty: 1 },
  { word: 'Lố lăng', startsWith: 'L', difficulty: 1 },
  { word: 'Lộn xộn', startsWith: 'L', difficulty: 1 },
  { word: 'Lưu luyến', startsWith: 'L', difficulty: 1 },
  { word: 'Lão làng', startsWith: 'L', difficulty: 1 },
  { word: 'Lực lưỡng', startsWith: 'L', difficulty: 1 },
  { word: 'Linh hoạt', startsWith: 'L', difficulty: 1 },
  { word: 'Lãng mạn', startsWith: 'L', difficulty: 1 },
  { word: 'Lau lách', startsWith: 'L', difficulty: 1 },
  { word: 'Le lói', startsWith: 'L', difficulty: 1 },
  { word: 'Lo lắng', startsWith: 'L', difficulty: 1 },
  { word: 'Lấp liếm', startsWith: 'L', difficulty: 1 },
  { word: 'Lanh lảnh', startsWith: 'L', difficulty: 1 },
  { word: 'Lúc lắc', startsWith: 'L', difficulty: 1 },
  { word: 'Lai lịch', startsWith: 'L', difficulty: 1 },
  { word: 'Lực lượng', startsWith: 'L', difficulty: 1 },
  { word: 'Lối sống', startsWith: 'L', difficulty: 1 },
  { word: 'Lòng tốt', startsWith: 'L', difficulty: 1 },
  { word: 'Lòng thành', startsWith: 'L', difficulty: 1 },
  { word: 'Lòng tin', startsWith: 'L', difficulty: 1 },
  { word: 'Lời thề', startsWith: 'L', difficulty: 1 },
  { word: 'Lời ru', startsWith: 'L', difficulty: 1 },
  { word: 'Lời khuyên', startsWith: 'L', difficulty: 1 },
  { word: 'Lâm nghiệp', startsWith: 'L', difficulty: 1 },
  { word: 'Lâm sản', startsWith: 'L', difficulty: 1 },
  { word: 'Lưu bút', startsWith: 'L', difficulty: 1 },
  { word: 'Lưu lượng', startsWith: 'L', difficulty: 1 },
  { word: 'Lưu niệm', startsWith: 'L', difficulty: 1 },
  { word: 'Lưu trữ', startsWith: 'L', difficulty: 1 },
  { word: 'Lên tiếng', startsWith: 'L', difficulty: 1 },
  { word: 'Làm gương', startsWith: 'L', difficulty: 1 },
  { word: 'Làm phiền', startsWith: 'L', difficulty: 1 },
  { word: 'Làm biếng', startsWith: 'L', difficulty: 1 },
  { word: 'Làm reo', startsWith: 'L', difficulty: 1 },
  { word: 'Làm giàu', startsWith: 'L', difficulty: 1 },
  { word: 'Làm khó', startsWith: 'L', difficulty: 1 },
  { word: 'Làm chủ', startsWith: 'L', difficulty: 1 },
  { word: 'Lê thê', startsWith: 'L', difficulty: 1 },
  { word: 'Lan man', startsWith: 'L', difficulty: 1 },
  { word: 'Lãng du', startsWith: 'L', difficulty: 1 },
  { word: 'Lãng quên', startsWith: 'L', difficulty: 1 },
  { word: 'Lãng phí', startsWith: 'L', difficulty: 1 },
  { word: 'Liều lĩnh', startsWith: 'L', difficulty: 1 },
  { word: 'Lịch thiệp', startsWith: 'L', difficulty: 1 },
  { word: 'Lý tưởng', startsWith: 'L', difficulty: 1 },
  { word: 'Lỗ lãi', startsWith: 'L', difficulty: 1 },
  { word: 'Lỗi thời', startsWith: 'L', difficulty: 1 },
  { word: 'Lấn át', startsWith: 'L', difficulty: 1 },
  { word: 'Lấn chiếm', startsWith: 'L', difficulty: 1 },
  { word: 'La bàn', startsWith: 'L', difficulty: 1 },
  { word: 'Làng xóm', startsWith: 'L', difficulty: 1 },
  { word: 'Lá cây', startsWith: 'L', difficulty: 1 },
  { word: 'Lâu đài', startsWith: 'L', difficulty: 1 },
  { word: 'Lịch sử', startsWith: 'L', difficulty: 1 },
  { word: 'Lòng đất', startsWith: 'L', difficulty: 1 },
  { word: 'Lòng người', startsWith: 'L', difficulty: 1 },
  { word: 'Lời nói', startsWith: 'L', difficulty: 1 },
  { word: 'Lợi ích', startsWith: 'L', difficulty: 1 },
  { word: 'Lục địa', startsWith: 'L', difficulty: 1 },
  { word: 'Luật sư', startsWith: 'L', difficulty: 1 },
  { word: 'Lương tâm', startsWith: 'L', difficulty: 1 },
  { word: 'Lý do', startsWith: 'L', difficulty: 1 },
  { word: 'Làm lụng', startsWith: 'L', difficulty: 1 },
  { word: 'Làm quen', startsWith: 'L', difficulty: 1 },
  { word: 'Lạc đường', startsWith: 'L', difficulty: 1 },
  { word: 'Lắng nghe', startsWith: 'L', difficulty: 1 },
  { word: 'Lập công', startsWith: 'L', difficulty: 1 },
  { word: 'Lay động', startsWith: 'L', difficulty: 1 },
  { word: 'Luyện tập', startsWith: 'L', difficulty: 1 },
  { word: 'Lanh lợi', startsWith: 'L', difficulty: 1 },
  { word: 'Lâu đời', startsWith: 'L', difficulty: 1 },
  { word: 'Lịch sự', startsWith: 'L', difficulty: 1 },
  { word: 'Lợi hại', startsWith: 'L', difficulty: 1 },
  { word: 'Lười biếng', startsWith: 'L', difficulty: 1 },
  { word: 'Lung linh', startsWith: 'L', difficulty: 1 },
  { word: 'Loay hoay', startsWith: 'L', difficulty: 1 },
  // L words - Difficulty 2
  { word: 'Lẽo đẽo', startsWith: 'L', difficulty: 2 },
  { word: 'Lắt léo', startsWith: 'L', difficulty: 2 },
  { word: 'Lở loét', startsWith: 'L', difficulty: 2 },
  { word: 'Lấp lửng', startsWith: 'L', difficulty: 2 },
  { word: 'Lâm ly', startsWith: 'L', difficulty: 2 },
  { word: 'Lúng túng', startsWith: 'L', difficulty: 2 },
  { word: 'Làm nũng', startsWith: 'L', difficulty: 2 },
  { word: 'Lao lung', startsWith: 'L', difficulty: 2 },
  { word: 'Lủng củng', startsWith: 'L', difficulty: 2 },
  { word: 'Loang lổ', startsWith: 'L', difficulty: 2 },
  { word: 'Lặng lẽ', startsWith: 'L', difficulty: 2 },
  { word: 'Lao xao', startsWith: 'L', difficulty: 2 },
  { word: 'Lả lướt', startsWith: 'L', difficulty: 2 },
  { word: 'Lêu lổng', startsWith: 'L', difficulty: 2 },
  { word: 'Long lanh', startsWith: 'L', difficulty: 2 },
  { word: 'Lảnh lót', startsWith: 'L', difficulty: 2 },
  { word: 'Lòng thòng', startsWith: 'L', difficulty: 2 },
  // L words - Difficulty 3
  { word: 'Lão luyện', startsWith: 'L', difficulty: 3 },
  { word: 'Lưu lạc', startsWith: 'L', difficulty: 3 },
  { word: 'Lý luận', startsWith: 'L', difficulty: 3 },
  { word: 'Lẫm liệt', startsWith: 'L', difficulty: 3 },
  { word: 'Lịch lãm', startsWith: 'L', difficulty: 3 },
  // Words starting with N
  { word: 'Nắng', startsWith: 'N', difficulty: 1 },
  { word: 'Nước', startsWith: 'N', difficulty: 1 },
  { word: 'Nồi', startsWith: 'N', difficulty: 1 },
  { word: 'Nón', startsWith: 'N', difficulty: 1 },
  { word: 'Nai', startsWith: 'N', difficulty: 1 },
  { word: 'Na', startsWith: 'N', difficulty: 1 },
  { word: 'Nấm', startsWith: 'N', difficulty: 1 },
  { word: 'Nếp', startsWith: 'N', difficulty: 1 },
  { word: 'Nơ', startsWith: 'N', difficulty: 1 },
  { word: 'Năm', startsWith: 'N', difficulty: 1 },
  { word: 'Nét', startsWith: 'N', difficulty: 1 },
  { word: 'Nói', startsWith: 'N', difficulty: 1 },
  { word: 'Nằm', startsWith: 'N', difficulty: 1 },
  { word: 'Nấu', startsWith: 'N', difficulty: 1 },
  { word: 'Ném', startsWith: 'N', difficulty: 1 },
  { word: 'Nâng', startsWith: 'N', difficulty: 1 },
  { word: 'Nếm', startsWith: 'N', difficulty: 1 },
  { word: 'Nuốt', startsWith: 'N', difficulty: 1 },
  { word: 'Nổi', startsWith: 'N', difficulty: 1 },
  { word: 'Nấp', startsWith: 'N', difficulty: 1 },
  { word: 'Né', startsWith: 'N', difficulty: 1 },
  { word: 'Nung', startsWith: 'N', difficulty: 1 },
  { word: 'Nộp', startsWith: 'N', difficulty: 1 },
  { word: 'Nới', startsWith: 'N', difficulty: 1 },
  { word: 'Nén', startsWith: 'N', difficulty: 1 },
  { word: 'Nóng', startsWith: 'N', difficulty: 1 },
  { word: 'Nặng', startsWith: 'N', difficulty: 1 },
  { word: 'Nông', startsWith: 'N', difficulty: 1 },
  { word: 'Non', startsWith: 'N', difficulty: 1 },
  { word: 'No', startsWith: 'N', difficulty: 1 },
  { word: 'Nâu', startsWith: 'N', difficulty: 1 },
  { word: 'Nồng', startsWith: 'N', difficulty: 1 },
  { word: 'Nát', startsWith: 'N', difficulty: 1 },
  { word: 'Nông dân', startsWith: 'N', difficulty: 1 },
  { word: 'Nỗi niềm', startsWith: 'N', difficulty: 1 },
  { word: 'No nê', startsWith: 'N', difficulty: 1 },
  { word: 'Nóng nảy', startsWith: 'N', difficulty: 1 },
  { word: 'Nông nổi', startsWith: 'N', difficulty: 1 },
  { word: 'Năng nổ', startsWith: 'N', difficulty: 1 },
  { word: 'Náo nhiệt', startsWith: 'N', difficulty: 1 },
  { word: 'Nôn nao', startsWith: 'N', difficulty: 1 },
  { word: 'Nao núng', startsWith: 'N', difficulty: 1 },
  { word: 'Niềm vui', startsWith: 'N', difficulty: 1 },
  { word: 'Niềm tin', startsWith: 'N', difficulty: 1 },
  { word: 'Nỗi buồn', startsWith: 'N', difficulty: 1 },
  { word: 'Nỗi khổ', startsWith: 'N', difficulty: 1 },
  { word: 'Nếp nhà', startsWith: 'N', difficulty: 1 },
  { word: 'Nếp sống', startsWith: 'N', difficulty: 1 },
  { word: 'Nội bộ', startsWith: 'N', difficulty: 1 },
  { word: 'Nội chiến', startsWith: 'N', difficulty: 1 },
  { word: 'Nội thương', startsWith: 'N', difficulty: 1 },
  { word: 'Nội y', startsWith: 'N', difficulty: 1 },
  { word: 'Nội trợ', startsWith: 'N', difficulty: 1 },
  { word: 'Nông thôn', startsWith: 'N', difficulty: 1 },
  { word: 'Nông sản', startsWith: 'N', difficulty: 1 },
  { word: 'Nông trường', startsWith: 'N', difficulty: 1 },
  { word: 'Nuôi dưỡng', startsWith: 'N', difficulty: 1 },
  { word: 'Nuôi nấng', startsWith: 'N', difficulty: 1 },
  { word: 'Nói lắp', startsWith: 'N', difficulty: 1 },
  { word: 'Nói thách', startsWith: 'N', difficulty: 1 },
  { word: 'Nói dối', startsWith: 'N', difficulty: 1 },
  { word: 'Nói tục', startsWith: 'N', difficulty: 1 },
  { word: 'Nan giải', startsWith: 'N', difficulty: 1 },
  { word: 'Nóng lòng', startsWith: 'N', difficulty: 1 },
  { word: 'Nóng vội', startsWith: 'N', difficulty: 1 },
  { word: 'Náo loạn', startsWith: 'N', difficulty: 1 },
  { word: 'Não nề', startsWith: 'N', difficulty: 1 },
  { word: 'Nức nở', startsWith: 'N', difficulty: 1 },
  { word: 'Non nớt', startsWith: 'N', difficulty: 1 },
  { word: 'Nườm nượp', startsWith: 'N', difficulty: 1 },
  { word: 'Năm tháng', startsWith: 'N', difficulty: 1 },
  { word: 'Năng lực', startsWith: 'N', difficulty: 1 },
  { word: 'Non sông', startsWith: 'N', difficulty: 1 },
  { word: 'Nội dung', startsWith: 'N', difficulty: 1 },
  { word: 'Nước ngoài', startsWith: 'N', difficulty: 1 },
  { word: 'Núi non', startsWith: 'N', difficulty: 1 },
  { word: 'Nảy mầm', startsWith: 'N', difficulty: 1 },
  { word: 'Nắm bắt', startsWith: 'N', difficulty: 1 },
  { word: 'Nấu nướng', startsWith: 'N', difficulty: 1 },
  { word: 'Né tránh', startsWith: 'N', difficulty: 1 },
  { word: 'Níu kéo', startsWith: 'N', difficulty: 1 },
  { word: 'Noi gương', startsWith: 'N', difficulty: 1 },
  { word: 'Nói chuyện', startsWith: 'N', difficulty: 1 },
  { word: 'Nộp bài', startsWith: 'N', difficulty: 1 },
  { word: 'Nặng nhọc', startsWith: 'N', difficulty: 1 },
  { word: 'Nên thơ', startsWith: 'N', difficulty: 1 },
  { word: 'No đủ', startsWith: 'N', difficulty: 1 },
  { word: 'Nóng nực', startsWith: 'N', difficulty: 1 },
  { word: 'Nổi tiếng', startsWith: 'N', difficulty: 1 },
  // N words - Difficulty 2
  { word: 'Náo nức', startsWith: 'N', difficulty: 2 },
  { word: 'Nung nấu', startsWith: 'N', difficulty: 2 },
  { word: 'Nao nao', startsWith: 'N', difficulty: 2 },
  { word: 'Nấn ná', startsWith: 'N', difficulty: 2 },
  { word: 'Năn nỉ', startsWith: 'N', difficulty: 2 },
  { word: 'Nũng nịu', startsWith: 'N', difficulty: 2 },
  { word: 'Nằng nặc', startsWith: 'N', difficulty: 2 },
  { word: 'Nền nếp', startsWith: 'N', difficulty: 2 },
];


// =================================================================
// HELPER COMPONENTS & FUNCTIONS
// =================================================================
const BackIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"></path>
    </svg>
);

const ClockIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"></path>
    </svg>
);

const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
};

const StarIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
    </svg>
);

const SunIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="25" fill="#FFD700"/>
        <line x1="50" y1="10" x2="50" y2="20" stroke="#FFD700" strokeWidth="4" strokeLinecap="round"/>
        <line x1="50" y1="80" x2="50" y2="90" stroke="#FFD700" strokeWidth="4" strokeLinecap="round"/>
        <line x1="10" y1="50" x2="20" y2="50" stroke="#FFD700" strokeWidth="4" strokeLinecap="round"/>
        <line x1="80" y1="50" x2="90" y2="50" stroke="#FFD700" strokeWidth="4" strokeLinecap="round"/>
        <line x1="21.7" y1="21.7" x2="28.8" y2="28.8" stroke="#FFD700" strokeWidth="4" strokeLinecap="round"/>
        <line x1="71.2" y1="71.2" x2="78.3" y2="78.3" stroke="#FFD700" strokeWidth="4" strokeLinecap="round"/>
        <line x1="21.7" y1="78.3" x2="28.8" y2="71.2" stroke="#FFD700" strokeWidth="4" strokeLinecap="round"/>
        <line x1="71.2" y1="28.8" x2="78.3" y2="21.7" stroke="#FFD700" strokeWidth="4" strokeLinecap="round"/>
    </svg>
);

const TrophyIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M20.2,6H22V3H2v3h1.8c0.4,2.2,2.3,4,4.7,4s4.3-1.8,4.7-4h1.6c0.4,2.2,2.3,4,4.7,4S19.8,8.2,20.2,6z M12,11 c-1.7,0-3-1.3-3-3s1.3-3,3-3s3,1.3,3,3S13.7,11,12,11z M12,7c-0.6,0-1,0.4-1,1s0.4,1,1,1s1-0.4,1-1S12.6,7,12,7z M21,13 c-1.1,0-2,0.9-2,2v5H5v-5c0-1.1-0.9-2-2-2s-2,0.9-2,2v6c0,1.1,0.9,2,2,2h18c1.1,0,2-0.9,2-2v-6C23,13.9,22.1,13,21,13z"/></svg>
);

const SpeakerIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"></path>
    </svg>
);


// =================================================================
// COMPONENT: LoginScreen (from components/LoginScreen.tsx)
// =================================================================
const LoginScreen: React.FC<{ onLogin: (name: string) => void; }> = ({ onLogin }) => {
    const [name, setName] = useState('');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (name.trim()) {
            onLogin(name.trim());
        }
    };

    return (
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 text-center animate-fade-in">
            <SunIcon className="w-24 h-24 mx-auto text-yellow-400 -mt-20 mb-4" />
            <h2 className="text-3xl font-extrabold text-sky-800">Chào mừng em!</h2>
            <p className="text-slate-600 mt-2 font-semibold">Hãy nhập tên để bắt đầu và lưu điểm nhé.</p>
            <form onSubmit={handleSubmit} className="mt-8 flex flex-col items-center gap-4">
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tên của em"
                    className="w-full max-w-sm px-5 py-3 text-lg border-2 border-slate-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
                    autoFocus
                    maxLength={20}
                />
                <button
                    type="submit"
                    disabled={!name.trim()}
                    className="w-full max-w-sm py-4 px-6 bg-sky-600 text-white font-bold text-lg rounded-xl shadow-lg hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-all transform hover:scale-105 disabled:bg-slate-400 disabled:cursor-not-allowed disabled:scale-100"
                >
                    Bắt đầu
                </button>
            </form>
        </div>
    );
};


// =================================================================
// COMPONENT: DifficultySelector (from components/DifficultySelector.tsx)
// =================================================================
const DifficultyButton: React.FC<{
    icon: string;
    title: string;
    description: string;
    bgColor: string;
    onClick: () => void;
    isSelected: boolean;
}> = ({ icon, title, description, bgColor, onClick, isSelected }) => (
    <button
        onClick={onClick}
        className={`w-full p-6 text-left rounded-2xl shadow-lg transition-all transform hover:scale-105 focus:outline-none ${bgColor} ${isSelected ? 'ring-4 ring-white ring-opacity-75' : ''}`}
    >
        <div className="flex items-center gap-4">
            <span className="text-4xl">{icon}</span>
            <div>
                <h3 className="text-2xl font-bold text-white">{title}</h3>
                <p className="mt-1 text-white/90">{description}</p>
            </div>
        </div>
    </button>
);

const GameSetup: React.FC<{ playerName: string; onStartGame: (difficulty: Difficulty, numQuestions: number) => void; onLogout: () => void; onViewLeaderboard: () => void; }> = ({ playerName, onStartGame, onLogout, onViewLeaderboard }) => {
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [numQuestions, setNumQuestions] = useState<number>(10);
  
  const allWordsCount = WORD_LIST.length;
  const getAvailableQuestionCounts = (): number[] => {
      const counts = [6, 10, 20, 30, 50];
      return counts.filter(c => c < allWordsCount);
  };
  
  const availableQuestionCounts = getAvailableQuestionCounts();

  const handleDifficultySelect = (selected: Difficulty) => {
    setDifficulty(selected);
    if (!availableQuestionCounts.includes(numQuestions)) {
        setNumQuestions(10);
    }
  };
  
  const handleStart = () => {
    if(difficulty) {
        onStartGame(difficulty, numQuestions);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 animate-fade-in">
      <div className="flex justify-between items-start mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Chọn chế độ chơi</h2>
        <button onClick={onLogout} className="text-sm font-semibold text-sky-600 hover:underline bg-white/50 py-1 px-3 rounded-full">Đổi người chơi</button>
      </div>
      
      <div className="space-y-4">
        <div>
            <h3 className="font-bold text-slate-700 mb-3 text-lg">1. Chọn độ khó:</h3>
            <div className="space-y-4">
               <DifficultyButton 
                   icon="🌱"
                   title="Dễ"
                   description="Từ ngữ đơn giản, quen thuộc."
                   bgColor="bg-gradient-to-br from-emerald-500 to-green-600 focus:ring-green-300"
                   onClick={() => handleDifficultySelect('easy')}
                   isSelected={difficulty === 'easy'}
               />
               <DifficultyButton 
                   icon="🚀"
                   title="Khó"
                   description="Nghe 1 lần, 3 giây trả lời, tốc độ nhanh."
                   bgColor="bg-gradient-to-br from-amber-500 to-orange-600 focus:ring-red-300"
                   onClick={() => handleDifficultySelect('hard')}
                   isSelected={difficulty === 'hard'}
               />
            </div>
        </div>
        
        {difficulty && (
            <div className="animate-fade-in pt-4">
                <h3 className="font-bold text-slate-700 mb-3 text-lg">2. Chọn số câu:</h3>
                <div className="flex flex-wrap gap-3">
                    {availableQuestionCounts.map(count => (
                        <button key={count} onClick={() => setNumQuestions(count)} className={`px-5 py-2 rounded-full font-bold transition-all transform hover:scale-105 ${numQuestions === count ? 'bg-sky-600 text-white shadow-md' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}>{count} câu</button>
                    ))}
                </div>
            </div>
        )}
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <button
            onClick={handleStart}
            disabled={!difficulty}
            className="w-full flex-1 py-4 px-6 bg-sky-600 text-white font-bold text-lg rounded-xl shadow-lg hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-all transform hover:scale-105 disabled:bg-slate-400 disabled:cursor-not-allowed disabled:scale-100"
        >
          Bắt đầu
        </button>
        <button
            onClick={onViewLeaderboard}
            className="w-full sm:w-auto py-4 px-6 bg-white text-sky-700 rounded-xl shadow-md border-2 border-sky-200 hover:bg-sky-100 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 font-bold text-lg"
        >
          Bảng xếp hạng
        </button>
      </div>
    </div>
  );
};


// =================================================================
// COMPONENT: Scoreboard (from components/Scoreboard.tsx)
// =================================================================
const Scoreboard: React.FC<{ correct: number; total: number; elapsedTime: number; }> = ({ correct, total, elapsedTime }) => {
  return (
    <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-4 flex-grow flex justify-around items-center text-slate-700">
      <div className="text-center">
        <h2 className="text-lg font-bold text-slate-600">Điểm số</h2>
        <div className="text-3xl font-extrabold text-sky-700">
          {correct} / {total}
        </div>
      </div>
      <div className="border-l border-slate-300 h-12"></div>
      <div className="text-center">
        <h2 className="text-lg font-bold text-slate-600">Thời gian</h2>
        <div className="flex items-center gap-2 text-3xl font-extrabold text-sky-700">
          <ClockIcon className="w-7 h-7" />
          <span>{formatTime(elapsedTime)}</span>
        </div>
      </div>
    </div>
  );
};


// =================================================================
// COMPONENT: WordCard (from components/WordCard.tsx)
// =================================================================
const Confetti: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationFrameId = useRef<number>();

    const draw = useCallback((ctx: CanvasRenderingContext2D, particles: any[]) => {
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        particles.forEach(p => {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.opacity;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);
            ctx.restore();
        });
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        
        const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc344', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800', '#ff5722'];
        const numParticles = 200;
        let particles: any[] = [];
        for (let i = 0; i < numParticles; i++) {
            particles.push({
                x: canvas.width / 2,
                y: canvas.height,
                vx: (Math.random() - 0.5) * 15 * dpr,
                vy: Math.random() * -30 * dpr - (10 * dpr),
                size: (Math.random() * 10 + 5) * dpr,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.2,
                color: colors[Math.floor(Math.random() * colors.length)],
                opacity: 1,
            });
        }

        let animationStartTime: number | null = null;
        const animationDuration = 4000;

        const animate = (timestamp: number) => {
            if (!animationStartTime) animationStartTime = timestamp;
            const elapsedTime = timestamp - animationStartTime;
            let activeParticles = 0;
            particles.forEach(p => {
                p.vy += 0.5 * dpr; // gravity
                p.x += p.vx;
                p.y += p.vy;
                p.rotation += p.rotationSpeed;
                if (elapsedTime > animationDuration * 0.7) p.opacity -= 0.02;
                if (p.opacity > 0) activeParticles++;
            });
            draw(ctx, particles);
            if (elapsedTime < animationDuration && activeParticles > 0) {
                animationFrameId.current = requestAnimationFrame(animate);
            } else {
                onComplete();
            }
        };
        animationFrameId.current = requestAnimationFrame(animate);
        return () => { if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current); };
    }, [draw, onComplete]);

    return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-50" />;
};

const audioContext = typeof window !== 'undefined' ? new (window.AudioContext || (window as any).webkitAudioContext)() : null;
const playCorrectSound = () => {
  if (!audioContext || audioContext.state === 'suspended') audioContext.resume();
  if (!audioContext) return;
  const now = audioContext.currentTime;
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(523.25, now);
  oscillator.frequency.exponentialRampToValueAtTime(1046.50, now + 0.4);
  gainNode.gain.setValueAtTime(0, now);
  gainNode.gain.linearRampToValueAtTime(0.3, now + 0.05);
  gainNode.gain.linearRampToValueAtTime(0, now + 0.4);
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.5);
};
const playIncorrectSound = () => {
  if (!audioContext || audioContext.state === 'suspended') audioContext.resume();
  if (!audioContext) return;
  const now = audioContext.currentTime;
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  oscillator.type = 'square';
  oscillator.frequency.setValueAtTime(164.81, now);
  oscillator.frequency.exponentialRampToValueAtTime(100, now + 0.2);
  gainNode.gain.setValueAtTime(0, now);
  gainNode.gain.linearRampToValueAtTime(0.2, now + 0.05);
  gainNode.gain.linearRampToValueAtTime(0, now + 0.2);
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.3);
};

const WordCard: React.FC<{ word: PracticeWord; onCorrect: () => void; onIncorrect: () => void; onNext: () => void; isLastWord: boolean; difficulty: Difficulty; speechRate: number; onSpeechRateChange: (rate: number) => void; voices: SpeechSynthesisVoice[]; selectedVoiceURI: string | null; onVoiceChange: (uri: string) => void; }> = ({ word, onCorrect, onIncorrect, onNext, isLastWord, difficulty, speechRate, onSpeechRateChange, voices, selectedVoiceURI, onVoiceChange }) => {
  const [guess, setGuess] = useState<'L' | 'N' | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [timeLeft, setTimeLeft] = useState(3);
  const [showConfetti, setShowConfetti] = useState(false);
  const timerRef = useRef<number | null>(null);

  const handleTimesUp = useCallback(() => {
    if (isRevealed) return;
    setIsRevealed(true);
    playIncorrectSound();
    onIncorrect();
  }, [isRevealed, onIncorrect]);

  const speakWord = useCallback(() => {
    if (!word || typeof window.speechSynthesis === 'undefined') {
      alert('Trình duyệt của bạn không hỗ trợ tính năng này.');
      return;
    }
    window.speechSynthesis.cancel();
    
    setIsSpeaking(true);
    const utterance = new SpeechSynthesisUtterance(word.word);
    utterance.lang = 'vi-VN';
    utterance.rate = difficulty === 'hard' ? 1.0 : speechRate;
    
    if (selectedVoiceURI) {
        const voice = voices.find(v => v.voiceURI === selectedVoiceURI);
        if (voice) utterance.voice = voice;
    }
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = (e) => {
        console.error("Speech synthesis error:", e);
        setIsSpeaking(false);
    };
    window.speechSynthesis.speak(utterance);
  }, [word, speechRate, voices, selectedVoiceURI, difficulty]);

  useEffect(() => {
    if (difficulty === 'hard' && !isRevealed) {
        timerRef.current = window.setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timerRef.current!);
                    handleTimesUp();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [difficulty, isRevealed, handleTimesUp]);
  
  useEffect(() => {
    const timer = setTimeout(() => speakWord(), 300);
    return () => {
        clearTimeout(timer);
        if(window.speechSynthesis) window.speechSynthesis.cancel();
    };
  }, [speakWord]);
  
  const handleGuess = (selected: 'L' | 'N') => {
    if (isRevealed) return;
    setGuess(selected);
    setIsRevealed(true);
    if (selected === word.startsWith) {
      playCorrectSound();
      setShowConfetti(true);
      onCorrect();
    } else {
      playIncorrectSound();
      onIncorrect();
    }
  };

  const isCorrect = guess === word.startsWith;
  const getButtonClass = (letter: 'L' | 'N', baseClass: string) => {
    if (!isRevealed) return `${baseClass} text-white transform hover:-translate-y-1 hover:shadow-2xl focus:ring-4`;
    if (letter === word.startsWith) return "bg-green-500 text-white ring-4 ring-white/50";
    if (letter === guess) return "bg-red-500 text-white";
    return "bg-slate-300 text-slate-500 cursor-not-allowed opacity-80";
  };
  
  const microsoftVoices = voices.filter(v => v.name.toLowerCase().includes('microsoft'));
  const googleVoices = voices.filter(v => v.name.toLowerCase().includes('google') && !v.name.toLowerCase().includes('microsoft'));
  const otherVoices = voices.filter(v => !v.name.toLowerCase().includes('microsoft') && !v.name.toLowerCase().includes('google'));

  return (
    <div className="bg-white/90 rounded-3xl shadow-2xl p-6 md:p-8 transition-all duration-500 ease-in-out">
        {showConfetti && <Confetti onComplete={() => setShowConfetti(false)} />}
        {difficulty === 'hard' && !isRevealed && (
            <div className="w-full bg-slate-200 rounded-full h-3.5 mb-4 shadow-inner">
                <div
                    className="bg-gradient-to-r from-amber-400 to-orange-500 h-3.5 rounded-full"
                    style={{ width: `${(timeLeft / 3) * 100}%`, transition: timeLeft === 3 ? 'none' : 'width 1s linear' }}
                ></div>
            </div>
        )}
      <div className="flex flex-col items-center">
        <button onClick={speakWord} disabled={isSpeaking || difficulty === 'hard'} className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-yellow-400 text-yellow-900 flex items-center justify-center shadow-lg transition-transform transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-yellow-300 disabled:bg-yellow-300 disabled:cursor-wait disabled:scale-100" aria-label="Nghe lại từ">
          <SpeakerIcon className={`w-14 h-14 md:w-16 md:h-16 ${isSpeaking ? 'animate-pulse' : ''}`} />
        </button>
        <div className="mt-4 text-center">
          <p className="text-slate-500 font-semibold">Bấm vào loa để nghe từ</p>
          <div className="mt-4 w-full max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <div>
                    <label htmlFor="voice-select" className="text-sm text-slate-600 mr-2 font-bold">Giọng đọc:</label>
                    <select id="voice-select" value={selectedVoiceURI || ''} onChange={(e) => onVoiceChange(e.target.value)} className="rounded-lg border-slate-300 shadow-sm focus:border-sky-400 focus:ring focus:ring-sky-300 focus:ring-opacity-50 text-sm py-1.5 px-2 font-semibold" aria-label="Chọn giọng đọc" disabled={voices.length === 0}>
                        {voices.length > 0 ? (
                          <>
                            {microsoftVoices.length > 0 && <optgroup label="Giọng đọc đề xuất (Microsoft)">{microsoftVoices.map(voice => <option key={voice.voiceURI} value={voice.voiceURI}>{voice.name}</option>)}</optgroup>}
                            {googleVoices.length > 0 && <optgroup label="Giọng đọc Google">{googleVoices.map(voice => <option key={voice.voiceURI} value={voice.voiceURI}>{voice.name}</option>)}</optgroup>}
                            {otherVoices.length > 0 && <optgroup label="Giọng đọc khác">{otherVoices.map(voice => <option key={voice.voiceURI} value={voice.voiceURI}>{voice.name}</option>)}</optgroup>}
                          </>
                        ) : <option>Đang tải giọng đọc...</option>}
                    </select>
                </div>
                {difficulty !== 'hard' && (
                  <div>
                      <label htmlFor="speed-select" className="text-sm text-slate-600 mr-2 font-bold">Tốc độ:</label>
                      <select id="speed-select" value={speechRate} onChange={(e) => onSpeechRateChange(Number(e.target.value))} className="rounded-lg border-slate-300 shadow-sm focus:border-sky-400 focus:ring focus:ring-sky-300 focus:ring-opacity-50 text-sm py-1.5 px-2 font-semibold" aria-label="Chọn tốc độ đọc">
                          <option value="0.5">Rất chậm</option>
                          <option value="0.65">Chậm</option>
                          <option value="0.8">Vừa</option>
                          <option value="1.0">Nhanh</option>
                      </select>
                  </div>
                )}
            </div>
          </div>
        </div>
      </div>
      {isRevealed && (
         <div className="mt-8 flex flex-col items-center justify-center gap-4 w-full animate-fade-in">
            <div className={`text-center p-4 rounded-xl w-full ${guess !== null && isCorrect ? 'bg-green-100' : 'bg-red-100'}`}>
                <p className={`font-bold text-2xl mb-1 ${guess !== null && isCorrect ? 'text-green-800' : 'text-red-800'}`}>{guess === null ? 'Hết giờ!' : (isCorrect ? 'Chính xác!' : 'Chưa đúng!')}</p>
                <p className="text-6xl md:text-7xl font-extrabold tracking-wider text-sky-800">{word.word}</p>
            </div>
        </div>
      )}
      <div className="mt-8">
        {!isRevealed ? (
            <div className="grid grid-cols-2 gap-4 md:gap-6">
                <button onClick={() => handleGuess('L')} disabled={isRevealed} className={`py-8 md:py-10 text-5xl md:text-6xl font-extrabold rounded-2xl shadow-lg transition-all duration-300 focus:outline-none disabled:opacity-70 ${getButtonClass('L', 'bg-blue-500 focus:ring-blue-300')}`}>L</button>
                <button onClick={() => handleGuess('N')} disabled={isRevealed} className={`py-8 md:py-10 text-5xl md:text-6xl font-extrabold rounded-2xl shadow-lg transition-all duration-300 focus:outline-none disabled:opacity-70 ${getButtonClass('N', 'bg-teal-500 focus:ring-teal-300')}`}>N</button>
            </div>
        ) : (
            <div className="grid grid-cols-3 gap-4 md:gap-6 items-stretch animate-fade-in">
                <button disabled className={`py-8 md:py-10 text-5xl md:text-6xl font-extrabold rounded-2xl shadow-lg transition-all duration-300 focus:outline-none disabled:opacity-70 ${getButtonClass('L', '')}`}>L</button>
                <button onClick={onNext} className="w-full h-full flex flex-col items-center justify-center gap-2 p-2 bg-sky-600 text-white font-bold rounded-2xl shadow-lg hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-all transform hover:scale-105 text-lg md:text-xl" aria-label="Câu tiếp theo">
                    <span>{isLastWord ? 'Hoàn thành' : 'Câu tiếp theo'}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                </button>
                <button disabled className={`py-8 md:py-10 text-5xl md:text-6xl font-extrabold rounded-2xl shadow-lg transition-all duration-300 focus:outline-none disabled:opacity-70 ${getButtonClass('N', '')}`}>N</button>
            </div>
        )}
      </div>
    </div>
  );
};


// =================================================================
// COMPONENT: FinalScore (from components/FinalScore.tsx)
// =================================================================
const FinalScore: React.FC<{ score: { correct: number; total: number; }; onPlayAgain: () => void; onViewLeaderboard: () => void; }> = ({ score, onPlayAgain, onViewLeaderboard }) => {
  const percentage = score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0;
  let message = '';
  if (percentage >= 90) message = 'Xuất sắc! Em làm rất tốt!';
  else if (percentage >= 70) message = 'Giỏi lắm! Cố gắng thêm chút nữa nhé!';
  else if (percentage >= 50) message = 'Khá tốt! Em có thể làm tốt hơn.';
  else message = 'Cần luyện tập thêm em nhé!';

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 text-center animate-fade-in relative overflow-hidden">
      <StarIcon className="absolute -top-4 -left-4 w-24 h-24 text-yellow-300/50 transform rotate-12" />
      <StarIcon className="absolute -bottom-6 -right-5 w-24 h-24 text-yellow-300/50 transform -rotate-12" />
      <h2 className="text-4xl font-extrabold text-sky-800">Hoàn thành!</h2>
      <p className="text-xl text-slate-600 mt-2 font-semibold">{message}</p>
      <div className="my-8">
        <p className="text-2xl text-slate-700 font-bold">Điểm của em:</p>
        <p className="text-7xl font-extrabold text-sky-600 my-2">{score.correct} / {score.total}</p>
        <div className="w-full bg-slate-200 rounded-full h-5 mt-4 shadow-inner">
          <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-5 rounded-full transition-all duration-1000 ease-out" style={{ width: `${percentage}%` }}></div>
        </div>
        <p className="text-3xl font-bold text-emerald-600 mt-2 flex items-center justify-center gap-2">{percentage}% <StarIcon className="w-8 h-8 text-yellow-400" /></p>
      </div>
      <div className="flex flex-col sm:flex-row gap-4">
        <button onClick={onPlayAgain} className="w-full py-4 px-6 bg-sky-600 text-white font-bold text-lg rounded-xl shadow-lg hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-all transform hover:scale-105">Chơi lại</button>
        <button onClick={onViewLeaderboard} className="w-full py-4 px-6 bg-white text-sky-700 rounded-xl shadow-md border-2 border-sky-200 hover:bg-sky-100 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 font-bold text-lg transform hover:scale-105">Bảng xếp hạng</button>
      </div>
    </div>
  );
};


// =================================================================
// COMPONENT: Leaderboard (from components/Leaderboard.tsx)
// =================================================================
const Leaderboard: React.FC<{ scores: ScoreRecord[]; currentRecordId: string | null; onBack: () => void; onClearScores: () => void; }> = ({ scores, currentRecordId, onBack, onClearScores }) => {
  const lastGame = currentRecordId ? scores.find(s => s.id === currentRecordId) : null;
  const [activeTab, setActiveTab] = useState<Difficulty>(lastGame ? lastGame.difficulty : 'easy');
  const filteredScores = scores.filter(score => score.difficulty === activeTab);
  const getRankColor = (rank: number) => {
    if (rank === 0) return 'text-amber-500';
    if (rank === 1) return 'text-slate-500';
    if (rank === 2) return 'text-orange-500';
    return 'text-slate-500';
  }
  const getRankItemClass = (rank: number, id: string) => {
    let classes = 'flex items-center justify-between p-3 rounded-xl transition-all shadow-sm ';
    if (id === currentRecordId) return classes + 'bg-sky-200 scale-105 shadow-lg ring-2 ring-sky-400 ';
    if (rank === 0) return classes + 'bg-gradient-to-r from-amber-100 to-yellow-200';
    if (rank === 1) return classes + 'bg-gradient-to-r from-slate-100 to-gray-200';
    if (rank === 2) return classes + 'bg-gradient-to-r from-orange-100 to-amber-200';
    return classes + 'bg-white/70';
  }

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 w-full animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl md:text-3xl font-extrabold text-sky-800 flex items-center gap-3"><TrophyIcon className="w-9 h-9 text-yellow-500" />Bảng xếp hạng</h2>
        <button onClick={onBack} className="py-2 px-5 bg-white text-sky-700 font-bold rounded-xl shadow-md border-2 border-sky-200 hover:bg-sky-100 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500">Quay lại</button>
      </div>
      <div className="flex border-b-2 border-slate-200 mb-4">
        <button onClick={() => setActiveTab('easy')} className={`px-6 py-3 font-bold text-lg transition-colors ${activeTab === 'easy' ? 'text-sky-600 border-b-4 border-sky-600' : 'text-slate-500 hover:text-slate-800'}`}>Dễ</button>
        <button onClick={() => setActiveTab('hard')} className={`px-6 py-3 font-bold text-lg transition-colors ${activeTab === 'hard' ? 'text-amber-600 border-b-4 border-amber-600' : 'text-slate-500 hover:text-slate-800'}`}>Khó</button>
      </div>
      {filteredScores.length === 0 ? (
        <p className="text-center text-slate-600 py-8 font-semibold text-lg">Chưa có thành tích nào ở mức {activeTab === 'easy' ? 'Dễ' : 'Khó'}.</p>
      ) : (
        <div className="max-h-[45vh] overflow-y-auto pr-2 -mr-2">
            <ol className="space-y-3">
            {filteredScores.slice(0, 50).map((score, index) => (
                <li key={score.id} className={getRankItemClass(index, score.id)}>
                <div className="flex items-center gap-4">
                    <span className={`text-2xl font-extrabold w-8 text-center ${getRankColor(index)}`}>{index + 1}</span>
                    <div>
                        <p className="font-bold text-lg text-slate-800">{score.playerName}</p>
                         <div className="flex items-center gap-4 text-sm text-slate-500 mt-1 font-semibold">
                            <span>{new Date(score.timestamp).toLocaleDateString('vi-VN')}</span>
                            <span className="flex items-center gap-1"><ClockIcon className="w-4 h-4" />{formatTime(score.duration)}</span>
                        </div>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-2xl font-extrabold text-sky-700">{score.correct}/{score.total}</p>
                </div>
                </li>
            ))}
            </ol>
        </div>
      )}
      {scores.length > 0 && (
          <div className="mt-6 text-center border-t pt-6 border-slate-200">
            <button onClick={onClearScores} className="py-2 px-5 bg-red-100 text-red-700 font-bold rounded-xl shadow-sm border-2 border-red-200 hover:bg-red-200 hover:text-red-800 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400" aria-label="Xóa tất cả thành tích">Xóa tất cả thành tích</button>
        </div>
      )}
    </div>
  );
};


// =================================================================
// COMPONENT: ContributeWordModal (from components/ContributeWordModal.tsx)
// =================================================================
const ContributeWordModal: React.FC<{ onContribute: (newWord: PracticeWord) => void; onClose: () => void; }> = ({ onContribute, onClose }) => {
  const [word, setWord] = useState('');
  const [startsWith, setStartsWith] = useState<'L' | 'N'>('L');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleWordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newWord = e.target.value;
    setWord(newWord);
    setError(null);
    const trimmedLower = newWord.trim().toLowerCase();
    if (trimmedLower.startsWith('l')) setStartsWith('L');
    else if (trimmedLower.startsWith('n')) setStartsWith('N');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmedWord = word.trim();
    if (!trimmedWord) {
      setError('Vui lòng nhập một từ.');
      return;
    }
    const firstLetter = trimmedWord.charAt(0).toUpperCase();
    if (firstLetter !== 'L' && firstLetter !== 'N') {
      setError('Từ phải bắt đầu bằng L hoặc N.');
      return;
    }
    if (firstLetter !== startsWith) {
        setError(`Từ bắt đầu bằng '${firstLetter}' nhưng bạn đã chọn '${startsWith}'.`);
        return;
    }
    onContribute({ word: trimmedWord, startsWith: startsWith, difficulty: 1 });
    setSuccess(true);
    setWord('');
    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose} aria-modal="true" role="dialog">
      <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 w-full max-w-md relative" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors" aria-label="Đóng">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <h2 className="text-2xl font-bold text-indigo-800 text-center">Đóng góp từ mới</h2>
        <p className="text-center text-gray-600 mt-2">Từ của bạn sẽ được thêm vào danh sách luyện tập cá nhân.</p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="word-input" className="block text-sm font-medium text-gray-700">Từ mới</label>
            <input type="text" id="word-input" value={word} onChange={handleWordChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="Ví dụ: Lung linh" autoFocus />
          </div>
          <div>
            <span className="block text-sm font-medium text-gray-700">Bắt đầu bằng</span>
            <div className="mt-2 grid grid-cols-2 gap-3">
              <label className={`relative flex items-center justify-center p-3 border rounded-lg cursor-pointer transition-colors ${startsWith === 'L' ? 'bg-indigo-100 border-indigo-500 text-indigo-800' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <input type="radio" name="startsWith" value="L" checked={startsWith === 'L'} onChange={() => setStartsWith('L')} className="sr-only" />
                <span className="text-xl font-bold">L</span>
              </label>
              <label className={`relative flex items-center justify-center p-3 border rounded-lg cursor-pointer transition-colors ${startsWith === 'N' ? 'bg-indigo-100 border-indigo-500 text-indigo-800' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                <input type="radio" name="startsWith" value="N" checked={startsWith === 'N'} onChange={() => setStartsWith('N')} className="sr-only" />
                <span className="text-xl font-bold">N</span>
              </label>
            </div>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          {success && <p className="text-sm text-green-600 font-semibold">Cảm ơn bạn! Từ đã được thêm thành công.</p>}
          <div className="flex flex-col sm:flex-row-reverse gap-3 pt-2">
            <button type="submit" className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:w-auto">Thêm từ</button>
            <button type="button" onClick={onClose} className="w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:w-auto">Hủy</button>
          </div>
        </form>
      </div>
    </div>
  );
};


// =================================================================
// COMPONENT: App (from App.tsx)
// =================================================================
const App: React.FC = () => {
  const [gameState, setGameState] = useState<'login' | 'setup' | 'playing' | 'finished' | 'leaderboard'>('login');
  const [currentPlayer, setCurrentPlayer] = useState<string | null>(null);
  const [sessionData, setSessionData] = useState<{ words: PracticeWord[]; difficulty: Difficulty; gameMode: GameMode; totalQuestions: number; } | null>(null);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [speechRate, setSpeechRate] = useState(0.8);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string | null>(null);
  const [isContributeModalOpen, setIsContributeModalOpen] = useState(false);
  const [userWords, setUserWords] = useState<PracticeWord[]>([]);
  const [leaderboard, setLeaderboard] = useState<ScoreRecord[]>([]);
  const [lastGameId, setLastGameId] = useState<string | null>(null);
  const [gameStartTime, setGameStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    try {
      const savedUserWords = localStorage.getItem('ln_practice_user_words');
      if (savedUserWords) setUserWords(JSON.parse(savedUserWords));
      const savedLeaderboard = localStorage.getItem('ln_practice_leaderboard');
      if (savedLeaderboard) setLeaderboard(JSON.parse(savedLeaderboard));
      const savedPlayer = localStorage.getItem('ln_practice_current_player');
      if(savedPlayer) {
        setCurrentPlayer(savedPlayer);
        setGameState('setup');
      }
    } catch (error) {
        console.error("Failed to load data from localStorage", error);
    }
  }, []);

  useEffect(() => {
    let timer: number | undefined;
    if (gameState === 'playing' && gameStartTime) {
      timer = window.setInterval(() => setElapsedTime(Math.floor((Date.now() - gameStartTime) / 1000)), 1000);
    }
    return () => { if (timer) clearInterval(timer); };
  }, [gameState, gameStartTime]);

  useEffect(() => {
    const loadVoices = () => {
      if (typeof window.speechSynthesis === 'undefined') return;
      const availableVoices = window.speechSynthesis.getVoices();
      if (!availableVoices || availableVoices.length === 0) return;
      let vietnameseVoices = availableVoices.filter(voice => voice.lang === 'vi-VN');
      
      if (vietnameseVoices.length > 0) {
        vietnameseVoices.sort((a, b) => {
            const aName = a.name.toLowerCase(), bName = b.name.toLowerCase();
            const aIsMs = aName.includes('microsoft'), bIsMs = bName.includes('microsoft');
            if (aIsMs !== bIsMs) return aIsMs ? -1 : 1;
            const aIsGoogle = aName.includes('google'), bIsGoogle = bName.includes('google');
            if (aIsGoogle !== bIsGoogle) return aIsGoogle ? -1 : 1;
            return aName.localeCompare(bName);
        });
        setVoices(vietnameseVoices);
        const savedVoiceURI = localStorage.getItem('ln_practice_voice_uri');
        if (savedVoiceURI && vietnameseVoices.some(v => v.voiceURI === savedVoiceURI)) {
            setSelectedVoiceURI(savedVoiceURI);
        } else {
            const hoaiMyVoice = vietnameseVoices.find(v => v.name.includes('HoaiMy'));
            const namMinhVoice = vietnameseVoices.find(v => v.name.includes('NamMinh'));
            let defaultVoice = hoaiMyVoice || namMinhVoice || vietnameseVoices[0];
            if (defaultVoice) {
                setSelectedVoiceURI(defaultVoice.voiceURI);
                localStorage.setItem('ln_practice_voice_uri', defaultVoice.voiceURI);
            }
        }
      }
    };
    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => { if (window.speechSynthesis) window.speechSynthesis.onvoiceschanged = null; }
  }, []);
  
  const handleVoiceChange = (uri: string) => {
    setSelectedVoiceURI(uri);
    localStorage.setItem('ln_practice_voice_uri', uri);
  };

  const handleLogin = (name: string) => {
    const trimmedName = name.trim();
    if(trimmedName) {
        setCurrentPlayer(trimmedName);
        localStorage.setItem('ln_practice_current_player', trimmedName);
        setGameState('setup');
    }
  };
  
  const handleLogout = () => {
    setCurrentPlayer(null);
    localStorage.removeItem('ln_practice_current_player');
    setGameState('login');
  };

  const handleStartGame = useCallback((selectedDifficulty: Difficulty, numQuestions: number) => {
    const wordPool = WORD_LIST;
    const shuffled = [...wordPool].sort(() => Math.random() - 0.5);
    const wordsForSession = numQuestions > 0 ? shuffled.slice(0, numQuestions) : shuffled;

    setSessionData({ words: wordsForSession, difficulty: selectedDifficulty, gameMode: 'system', totalQuestions: wordsForSession.length });
    setCurrentWordIndex(0);
    setScore({ correct: 0, total: 0 });
    setGameStartTime(Date.now());
    setElapsedTime(0);
    setGameState('playing');
  }, []);
  
  const saveScore = useCallback(() => {
    if (!currentPlayer || !sessionData || !gameStartTime) return;
    const duration = Math.round((Date.now() - gameStartTime) / 1000);
    const newRecord: ScoreRecord = {
      id: `${Date.now()}-${currentPlayer}`,
      playerName: currentPlayer,
      correct: score.correct,
      total: score.total,
      difficulty: sessionData.difficulty,
      timestamp: Date.now(),
      duration: duration,
    };
    setLastGameId(newRecord.id);
    const updatedLeaderboard = [...leaderboard, newRecord]
      .sort((a, b) => {
        const scoreA = a.total > 0 ? a.correct / a.total : 0;
        const scoreB = b.total > 0 ? b.correct / b.total : 0;
        if (scoreB !== scoreA) return scoreB - scoreA;
        if (a.duration !== b.duration) return a.duration - b.duration;
        return a.timestamp - b.timestamp;
      });
    setLeaderboard(updatedLeaderboard);
    localStorage.setItem('ln_practice_leaderboard', JSON.stringify(updatedLeaderboard));
  }, [currentPlayer, score, sessionData, leaderboard, gameStartTime]);

  const handleCorrectAnswer = () => setScore(prev => ({ correct: prev.correct + 1, total: prev.total + 1 }));
  const handleIncorrectAnswer = () => setScore(prev => ({ ...prev, total: prev.total + 1 }));

  const handleNextWord = () => {
    if (sessionData && currentWordIndex < sessionData.words.length - 1) {
      setCurrentWordIndex(prev => prev + 1);
    } else {
      saveScore();
      setGameState('finished');
    }
  };

  const handlePlayAgain = () => {
    setGameState('setup');
    setSessionData(null);
  };
  
  const handleViewLeaderboard = () => setGameState('leaderboard');
  
  const handleContributeWord = (newWord: PracticeWord) => {
    const combinedWordList = [...WORD_LIST, ...userWords];
    if (!combinedWordList.some(w => w.word.toLowerCase() === newWord.word.toLowerCase())) {
        const updatedUserWords = [...userWords, newWord];
        setUserWords(updatedUserWords);
        localStorage.setItem('ln_practice_user_words', JSON.stringify(updatedUserWords));
    }
  };

  const handleClearLeaderboard = () => {
    if (window.confirm("Bạn có chắc chắn muốn xóa tất cả thành tích không? Hành động này không thể hoàn tác.")) {
        setLeaderboard([]);
        localStorage.removeItem('ln_practice_leaderboard');
        setLastGameId(null);
        handlePlayAgain();
    }
  };
  
  const renderGameState = () => {
    switch(gameState) {
        case 'login': return <LoginScreen onLogin={handleLogin} />;
        case 'setup': return <GameSetup playerName={currentPlayer!} onStartGame={handleStartGame} onLogout={handleLogout} onViewLeaderboard={handleViewLeaderboard} />;
        case 'playing':
            if (!sessionData) return null;
            return (
                <>
                  <div className="flex justify-between items-center mb-6 gap-4">
                       <Scoreboard correct={score.correct} total={score.total} elapsedTime={elapsedTime} />
                       <button onClick={handlePlayAgain} className="flex items-center gap-2 py-2 px-4 bg-white/70 text-gray-700 rounded-xl shadow-md hover:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500" aria-label="Quay về màn hình chọn cấp độ">
                          <BackIcon className="w-5 h-5" />
                          <span className="font-semibold hidden sm:inline">Quay lại</span>
                       </button>
                  </div>
                  <WordCard key={currentWordIndex} word={sessionData.words[currentWordIndex]} onCorrect={handleCorrectAnswer} onIncorrect={handleIncorrectAnswer} onNext={handleNextWord} isLastWord={currentWordIndex === sessionData.words.length - 1} difficulty={sessionData.difficulty} speechRate={speechRate} onSpeechRateChange={setSpeechRate} voices={voices} selectedVoiceURI={selectedVoiceURI} onVoiceChange={handleVoiceChange} />
                </>
            );
        case 'finished': return <FinalScore score={score} onPlayAgain={handlePlayAgain} onViewLeaderboard={handleViewLeaderboard} />;
        case 'leaderboard': return <Leaderboard scores={leaderboard} currentRecordId={lastGameId} onBack={handlePlayAgain} onClearScores={handleClearLeaderboard} />;
        default: return <LoginScreen onLogin={handleLogin} />;
    }
  }

  return (
    <main className="bg-gradient-to-br from-sky-200 to-blue-300 min-h-screen flex flex-col items-center justify-start p-4 pt-12" style={{ backgroundImage: 'radial-gradient(circle at top left, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 20%), radial-gradient(circle at bottom right, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 25%)' }}>
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-sky-800 tracking-tight">Luyện Nghe L/N KaTV</h1>
          <p className="text-lg text-sky-700 mt-2 font-semibold">{gameState === 'playing' ? 'Nghe và chọn chữ cái bắt đầu của từ.' : 'Một ứng dụng giúp bé học tốt hơn.'}</p>
           {currentPlayer && gameState !== 'login' && (
            <div className="mt-4 inline-block bg-white/50 backdrop-blur-sm p-2 px-4 rounded-full text-sm font-bold text-slate-700">Xin chào, {currentPlayer}! 👋</div>
           )}
        </header>
        {renderGameState()}
        {isContributeModalOpen && <ContributeWordModal onContribute={handleContributeWord} onClose={() => setIsContributeModalOpen(false)} />}
      </div>
    </main>
  );
};


// =================================================================
// RENDER APPLICATION
// =================================================================
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}
const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

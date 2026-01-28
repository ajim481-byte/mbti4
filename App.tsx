
import React, { useState, useEffect, useCallback } from 'react';
import { GameState, Choice } from './types';
import { QUESTIONS, SCORING_MAP } from './constants';
import { Progress } from './components/Progress';
import { generateMBTIDescription } from './services/geminiService';
import { ChevronRight, RefreshCw, BrainCircuit, Sparkles, User, HelpCircle } from 'lucide-react';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [choices, setChoices] = useState<Choice[]>([]);
  const [result, setResult] = useState<{ type: string; nickname: string; description: string } | null>(null);

  const startGame = () => {
    setGameState(GameState.PLAYING);
    setCurrentQuestionIndex(0);
    setChoices([]);
  };

  const handleChoice = (choice: Choice) => {
    const newChoices = [...choices, choice];
    setChoices(newChoices);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      calculateResult(newChoices);
    }
  };

  const calculateResult = async (finalChoices: Choice[]) => {
    setGameState(GameState.LOADING);

    const getScore = (indices: number[]) => {
      let countA = 0;
      indices.forEach(idx => {
        if (finalChoices[idx] === 'A') countA++;
      });
      return countA;
    };

    const ei = getScore(SCORING_MAP.EI) >= 2 ? 'E' : 'I';
    const ns = getScore(SCORING_MAP.NS) >= 1 ? 'N' : 'S';
    const ft = getScore(SCORING_MAP.FT) >= 1 ? 'F' : 'T';
    const pj = getScore(SCORING_MAP.PJ) >= 2 ? 'P' : 'J';

    const mbtiType = `${ei}${ns}${ft}${pj}`;
    
    try {
      const aiData = await generateMBTIDescription(mbtiType);
      setResult({
        type: mbtiType,
        nickname: aiData.nickname,
        description: aiData.description
      });
      setGameState(GameState.RESULT);
    } catch (error) {
      console.error("AI Generation failed", error);
      setResult({
        type: mbtiType,
        nickname: "미지의 탐구자",
        description: "당신은 정말 독특한 성격을 가지고 계시네요! 당신의 성향을 한마디로 정의하기는 어렵지만, 분명 멋진 사람일 거예요."
      });
      setGameState(GameState.RESULT);
    }
  };

  const renderStartScreen = () => (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center p-6 space-y-8 animate-in fade-in duration-700">
      <div className="relative">
        <div className="absolute -inset-4 bg-indigo-500/20 blur-2xl rounded-full animate-pulse"></div>
        <BrainCircuit className="w-24 h-24 text-indigo-400 relative z-10" />
      </div>
      <div className="space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300">
          〈선택의 방〉
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-md mx-auto leading-relaxed">
          당신은 여러 개의 “선택의 방”을 지나게 됩니다.<br/>
          가장 끌리는 선택지를 고르세요.
        </p>
      </div>
      <button 
        onClick={startGame}
        className="group relative inline-flex items-center justify-center px-10 py-4 font-bold text-white transition-all duration-200 bg-indigo-600 font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 hover:bg-indigo-500"
      >
        탐험 시작하기
        <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );

  const renderPlayingScreen = () => {
    const q = QUESTIONS[currentQuestionIndex];
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] w-full max-w-2xl mx-auto p-6 space-y-12">
        <div className="w-full space-y-4">
          <div className="flex justify-between items-end">
            <span className="text-indigo-400 font-bold text-sm">ROOM {currentQuestionIndex + 1}</span>
            <span className="text-gray-500 text-xs">{currentQuestionIndex + 1} / {QUESTIONS.length}</span>
          </div>
          <Progress current={currentQuestionIndex + 1} total={QUESTIONS.length} />
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-center leading-tight">
          {q.text}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          <button
            onClick={() => handleChoice('A')}
            className="group relative p-8 glass hover:bg-indigo-500/10 border-indigo-500/30 hover:border-indigo-500 rounded-3xl transition-all duration-300 text-left overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
              <Sparkles className="w-12 h-12" />
            </div>
            <span className="block text-indigo-400 font-bold mb-2">A</span>
            <p className="text-lg font-medium leading-snug">{q.optionA}</p>
          </button>

          <button
            onClick={() => handleChoice('B')}
            className="group relative p-8 glass hover:bg-purple-500/10 border-purple-500/30 hover:border-purple-500 rounded-3xl transition-all duration-300 text-left overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
              <HelpCircle className="w-12 h-12" />
            </div>
            <span className="block text-purple-400 font-bold mb-2">B</span>
            <p className="text-lg font-medium leading-snug">{q.optionB}</p>
          </button>
        </div>
      </div>
    );
  };

  const renderLoadingScreen = () => (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 space-y-6 animate-pulse">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-t-indigo-500 rounded-full animate-spin"></div>
      </div>
      <div className="text-center space-y-2">
        <h3 className="text-xl font-bold text-indigo-300">당신의 성향을 분석 중입니다...</h3>
        <p className="text-gray-500">선택의 방들이 마지막 문을 열고 있습니다.</p>
      </div>
    </div>
  );

  const renderResultScreen = () => {
    if (!result) return null;
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] w-full max-w-2xl mx-auto p-6 space-y-10 animate-in fade-in zoom-in duration-500">
        <div className="text-center space-y-4">
          <div className="inline-block px-4 py-1 bg-indigo-500/20 text-indigo-400 rounded-full text-sm font-bold tracking-widest uppercase">
            QUEST COMPLETE
          </div>
          <h1 className="text-6xl font-black tracking-tighter text-white">
            {result.type}
          </h1>
          <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">
            "{result.nickname}"
          </p>
        </div>

        <div className="glass p-8 rounded-[2rem] border-white/10 space-y-6 shadow-2xl">
          <div className="flex items-center space-x-3 text-indigo-300">
            <User className="w-6 h-6" />
            <h3 className="font-bold text-lg">당신의 성향 설명</h3>
          </div>
          <p className="text-gray-200 text-lg leading-relaxed whitespace-pre-wrap">
            {result.description}
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 w-full">
          <button 
            onClick={startGame}
            className="flex-1 inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-indigo-600 rounded-2xl hover:bg-indigo-500"
          >
            <RefreshCw className="mr-2 w-5 h-5" />
            다시 테스트하기
          </button>
          <button 
            onClick={() => {
              const text = `나의 MBTI는 [${result.type}] "${result.nickname}" 입니다! 당신의 선택의 방은?`;
              if (navigator.share) {
                navigator.share({ title: '선택의 방 MBTI', text, url: window.location.href });
              } else {
                alert('링크가 복사되었습니다!');
              }
            }}
            className="flex-1 inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-gray-800 rounded-2xl hover:bg-gray-700"
          >
            결과 공유하기
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-50 flex items-center justify-center relative overflow-hidden font-['Pretendard']">
      {/* Decorative Gradients */}
      <div className="fixed top-0 -left-20 w-80 h-80 bg-indigo-600/20 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-0 -right-20 w-80 h-80 bg-purple-600/20 blur-[100px] rounded-full pointer-events-none"></div>
      
      <main className="relative z-10 w-full">
        {gameState === GameState.START && renderStartScreen()}
        {gameState === GameState.PLAYING && renderPlayingScreen()}
        {gameState === GameState.LOADING && renderLoadingScreen()}
        {gameState === GameState.RESULT && renderResultScreen()}
      </main>

      <footer className="absolute bottom-6 w-full text-center text-gray-600 text-sm">
        © 2024 Room of Choices • Built with Gemini
      </footer>
    </div>
  );
};

export default App;

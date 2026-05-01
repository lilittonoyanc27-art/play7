import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, 
  User, 
  CheckCircle2, 
  AlertCircle, 
  Hammer, 
  Info, 
  RotateCcw, 
  ArrowRight, 
  Sparkles,
  Home,
  Wrench,
  Construction,
  Swords,
  Crown
} from 'lucide-react';
import { HACER_DATA, HACER_CONJUGATION, HacerQuestion } from './constants';

type GameState = 'start' | 'theory' | 'playing' | 'results';
type Player = 'Gor' | 'Gayane';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scores, setScores] = useState({ Gor: 0, Gayane: 0 });
  const [currentPlayer, setCurrentPlayer] = useState<Player>('Gor');
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [shuffledQuests, setShuffledQuests] = useState<HacerQuestion[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);

  useEffect(() => {
    if (gameState === 'start') {
      setShuffledQuests([...HACER_DATA].sort(() => 0.5 - Math.random()));
    }
  }, [gameState]);

  const startGame = () => {
    setGameState('playing');
    setCurrentIndex(0);
    setScores({ Gor: 0, Gayane: 0 });
    setCurrentPlayer('Gor');
    setFeedback(null);
    setShowExplanation(false);
  };

  const handleAnswer = (answer: string) => {
    if (feedback) return;
    
    const isCorrect = answer === shuffledQuests[currentIndex].correct;
    if (isCorrect) {
      setScores(prev => ({ ...prev, [currentPlayer]: prev[currentPlayer] + 1 }));
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }
    setShowExplanation(true);
  };

  const handleNext = () => {
    setFeedback(null);
    setShowExplanation(false);
    if (currentIndex < 14) {
      setCurrentIndex(prev => prev + 1);
      setCurrentPlayer(prev => prev === 'Gor' ? 'Gayane' : 'Gor');
    } else {
      setGameState('results');
    }
  };

  const winner = scores.Gor > scores.Gayane ? 'Gor' : scores.Gayane > scores.Gor ? 'Gayane' : 'Draw';

  return (
    <div className="min-h-screen bg-[#FDFCF0] text-slate-900 font-sans flex flex-col overflow-hidden selection:bg-amber-500 selection:text-white">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#4a3728 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

      <header className="bg-amber-50 border-b-4 border-amber-900/10 px-6 py-4 z-50 sticky top-0 shadow-sm">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <PlayerScoreCard name="ԳՈՌ" score={scores.Gor} active={currentPlayer === 'Gor'} color="amber" />
          
          <div className="flex flex-col items-center">
            <div className="bg-amber-100 p-2 rounded-full border-2 border-amber-200">
                <Construction className="text-amber-700 animate-pulse" size={24} />
            </div>
            <span className="text-[10px] font-black uppercase text-amber-800 mt-1 tracking-widest bg-amber-200/50 px-2 rounded-full">
              {currentIndex + 1} / 15
            </span>
          </div>

          <PlayerScoreCard name="ԳԱՅԱՆԵ" score={scores.Gayane} active={currentPlayer === 'Gayane'} color="emerald" textRight />
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto p-6 flex flex-col justify-center relative z-10">
        <AnimatePresence mode="wait">
          {gameState === 'start' && (
            <motion.div 
              key="start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center space-y-8"
            >
              <div className="space-y-4">
                <motion.div
                  animate={{ rotate: [0, -10, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="inline-block bg-amber-100 p-8 rounded-full border-4 border-amber-200 shadow-inner"
                >
                  <Hammer size={80} className="text-amber-700" />
                </motion.div>
                <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter text-amber-950">
                   HACER-Ի <span className="text-emerald-700 block">ԱՐՀԵՍՏԱՆՈՑ</span>
                </h2>
                <p className="text-amber-800/60 font-bold uppercase text-sm tracking-[0.4em] max-w-xl mx-auto">
                  Կառուցեք ձեր տնակը իսպաներենի օգնությամբ
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
                <button 
                  onClick={() => setGameState('theory')}
                  className="px-10 py-5 bg-white border-4 border-amber-900/10 text-amber-900 rounded-2xl font-black text-xl uppercase tracking-widest hover:bg-amber-50 transition-all flex items-center justify-center gap-3 shadow-sm"
                >
                  <Info size={24} /> Տեսություն
                </button>
                <button 
                  onClick={startGame}
                  className="px-10 py-5 bg-amber-800 text-white rounded-2xl font-black text-xl uppercase tracking-widest hover:bg-amber-900 hover:scale-105 transition-all flex items-center justify-center gap-3 shadow-lg shadow-amber-900/20"
                >
                  <Swords size={24} /> Սկսել Մարտը
                </button>
              </div>
            </motion.div>
          )}

          {gameState === 'theory' && (
            <motion.div 
              key="theory"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-8"
            >
              <div className="bg-white p-8 rounded-[2.5rem] border-4 border-amber-900/10 shadow-xl">
                <h2 className="text-4xl font-black text-amber-900 mb-8 uppercase italic tracking-tighter flex items-center gap-3">
                  <Wrench size={32} className="text-emerald-600" /> "HACER" (Անել / Պատրաստել)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {HACER_CONJUGATION.map((item, i) => (
                    <div key={i} className="flex justify-between items-center p-4 bg-amber-50 rounded-xl border-2 border-amber-100">
                      <span className="font-bold text-amber-800/50 uppercase text-[10px] tracking-widest">{item.subject}</span>
                      <span className="font-black text-amber-950 text-xl tracking-tight">{item.conjugation}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 p-6 bg-emerald-100/50 rounded-xl border-2 border-emerald-200 text-emerald-900 font-medium">
                  <p className="font-black uppercase text-xs tracking-widest mb-2 text-emerald-800">💡 Հուշում՝</p>
                  <p className="italic">Hacer-ը անկանոն է միայն "Yo" դեմքում (hago): Մյուս դեմքերում այն կանոնավոր է:</p>
                </div>
              </div>
              <button 
                onClick={startGame}
                className="w-full py-6 bg-amber-800 text-white rounded-2xl font-black text-xl uppercase tracking-widest hover:bg-amber-900 transition-all shadow-xl"
              >
                Սկսել Արկածը <ArrowRight className="inline ml-1" />
              </button>
            </motion.div>
          )}

          {gameState === 'playing' && (
            <motion.div 
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-12"
            >
              {/* Construction Field */}
              <div className="flex justify-around items-end h-48 relative">
                <div className="absolute w-full h-1 bg-amber-900/5 bottom-0" />
                <WorkshopHouse 
                   player="Gor" 
                   score={scores.Gor} 
                   active={currentPlayer === 'Gor'}
                   color="amber"
                />
                <WorkshopHouse 
                   player="Gayane" 
                   score={scores.Gayane} 
                   active={currentPlayer === 'Gayane'}
                   color="emerald"
                />
              </div>

              <div className="text-center space-y-10">
                <div className="relative inline-block max-w-4xl w-full">
                  <div className="bg-white/80 backdrop-blur-sm p-10 rounded-[3rem] border-4 border-amber-900/5 shadow-inner">
                    <h2 className="text-4xl md:text-5xl font-black text-amber-950 tracking-tighter uppercase leading-tight italic">
                      {shuffledQuests[currentIndex]?.sentence.split('____').map((part, i) => (
                        <React.Fragment key={i}>
                          {part}
                          {i === 0 && (
                            <span className={`inline-block border-b-4 mx-2 transition-all duration-300 px-4 min-w-[120px] ${feedback ? (feedback === 'correct' ? 'text-emerald-600 border-emerald-600' : 'text-rose-600 border-rose-600') : 'text-amber-800 border-amber-200 border-dashed'}`}>
                              {feedback ? shuffledQuests[currentIndex].correct : '????'}
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </h2>

                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                  {shuffledQuests[currentIndex]?.options.map((opt, i) => (
                    <button
                      key={i}
                      disabled={!!feedback}
                      onClick={() => handleAnswer(opt)}
                      className={`
                        py-6 px-4 rounded-2xl font-black text-xl italic uppercase transition-all border-4
                        ${feedback && opt === shuffledQuests[currentIndex].correct 
                          ? 'bg-emerald-500 border-emerald-400 text-white scale-105 shadow-lg' 
                          : feedback && opt !== shuffledQuests[currentIndex].correct
                            ? 'bg-slate-100 border-slate-200 text-slate-300 opacity-50 grayscale'
                            : 'bg-white border-amber-900/5 text-amber-900 hover:border-amber-500 hover:bg-amber-50'
                        }
                      `}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                {showExplanation && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-8 bg-white rounded-[2rem] border-4 border-amber-900/5 max-w-2xl mx-auto shadow-sm text-left relative overflow-hidden"
                  >
                     <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${feedback === 'correct' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                          <Info size={24} />
                        </div>
                        <div className="flex-1">

                          <p className="font-black text-amber-900 uppercase text-xs tracking-widest mb-1 opacity-40">Ինչու՞ այսպես</p>
                          <p className="text-amber-950 font-bold text-lg">{shuffledQuests[currentIndex].explanation}</p>
                          <button 
                            onClick={handleNext}
                            className="mt-6 flex items-center justify-center gap-3 bg-amber-800 text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-amber-900 transition-all w-full md:w-auto"
                          >
                             ՇԱՐՈՒՆԱԿԵԼ <ArrowRight size={20} />
                          </button>
                        </div>
                     </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {gameState === 'results' && (
            <motion.div 
              key="results"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center space-y-12"
            >
              <div className="relative inline-block">
                <div className={`w-64 h-64 rounded-[4rem] rotate-12 flex items-center justify-center mx-auto shadow-2xl border-8 border-white transition-all duration-1000 ${winner === 'Gor' ? 'bg-amber-500' : winner === 'Gayane' ? 'bg-emerald-500' : 'bg-slate-400'}`}>
                  {winner === 'Draw' ? (
                    <Trophy size={120} className="text-white -rotate-12" />
                  ) : (
                    <Crown size={120} className="text-white -rotate-12 animate-bounce" />
                  )}
                </div>
              </div>
              
              <div className="space-y-4">
                <h2 className="text-6xl md:text-8xl font-black italic uppercase text-amber-950 tracking-tighter leading-none">
                  {winner === 'Draw' ? "ՀԱՎԱՍԱՐ" : `${winner === 'Gor' ? 'ԳՈՌԸ' : 'ԳԱՅԱՆԵՆ'} ՀԱՂԹԵՑ`}
                </h2>
                <div className="flex justify-center gap-10 py-8">
                  <ResultStat name="ԳՈՌ" score={scores.Gor} color="text-amber-600" />
                  <ResultStat name="ԳԱՅԱՆԵ" score={scores.Gayane} color="text-emerald-600" />
                </div>
              </div>

              <button 
                onClick={() => setGameState('start')}
                className="px-16 py-8 bg-amber-900 text-white rounded-3xl font-black text-2xl uppercase tracking-widest hover:bg-amber-800 shadow-xl transition-all flex items-center justify-center gap-4 mx-auto active:translate-y-1"
              >
                <RotateCcw size={28} /> ՎԵՐԱՍԿՍԵԼ
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="px-8 py-10 text-center">
        <div className="max-w-xs mx-auto h-1 bg-amber-900/5 rounded-full mb-4" />
        <p className="text-amber-900/30 font-black italic uppercase tracking-[0.3em] text-[10px]">
          HACER WORKSHOP • PUZZLE ADVENTURE • 2026
        </p>
      </footer>
    </div>
  );
}

function PlayerScoreCard({ name, score, active, color, textRight }: any) {
  const isAmber = color === 'amber';
  return (
    <div className={`flex items-center gap-4 transition-all duration-500 ${active ? 'scale-110' : 'opacity-40 grayscale'}`}>
      {!textRight && (
        <div className={`w-12 h-12 ${isAmber ? 'bg-amber-500' : 'bg-emerald-500'} rounded-xl flex items-center justify-center shadow-lg text-white`}>
            <User size={24} />
        </div>
      )}
      <div className={textRight ? 'text-right' : 'text-left'}>
        <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none mb-1">{name}</p>
        <p className={`text-2xl font-black ${isAmber ? 'text-amber-700' : 'text-emerald-700'} leading-none`}>{score}</p>
      </div>
      {textRight && (
        <div className={`w-12 h-12 ${isAmber ? 'bg-amber-500' : 'bg-emerald-500'} rounded-xl flex items-center justify-center shadow-lg text-white`}>
            <User size={24} />
        </div>
      )}
    </div>
  );
}

function WorkshopHouse({ player, score, active, color }: any) {
  const isAmber = color === 'amber';
  // Calculate puzzle parts based on score (max 15 questions, 7-8 each)
  const parts = score;
  
  return (
    <div className="flex flex-col items-center relative h-full w-32">
      <div className="relative mb-2">
        <AnimatePresence>
           {active && (
             <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 1, scale: 1 }}
               className="absolute -top-12 left-1/2 -translate-x-1/2 bg-amber-900 text-white text-[8px] font-black py-1 px-2 rounded-full uppercase italic whitespace-nowrap"
             >
               ԿԱՌՈՒՑՈՒՄ Է...
             </motion.div>
           )}
        </AnimatePresence>
        
        <div className="relative w-24 h-24 flex items-end justify-center">
          {/* Base */}
          {parts >= 1 && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute bottom-0 w-20 h-12 bg-amber-100 border-2 border-amber-900/10 rounded-sm" />
          )}
          {/* Walls */}
          {parts >= 3 && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute bottom-1 w-16 h-10 border-x-4 border-amber-900/20" />
          )}
          {/* Roof */}
          {parts >= 5 && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute bottom-10 w-22 h-12">
               <div className={`w-full h-full ${isAmber ? 'bg-amber-700' : 'bg-emerald-700'} [clip-path:polygon(50%_0%,0%_100%,100%_100%)] shadow-sm`} />
            </motion.div>
          )}
          {/* Chimney or Window */}
          {parts >= 7 && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute bottom-6 w-4 h-4 bg-amber-900/20 rounded-full flex items-center justify-center">
                <Sparkles size={10} className="text-amber-500 animate-pulse" />
            </motion.div>
          )}
          <Home size={40} className={`absolute z-10 opacity-20 ${isAmber ? 'text-amber-900' : 'text-emerald-900'}`} />
        </div>
      </div>
      
      <p className={`text-[10px] font-black uppercase tracking-widest ${active ? 'text-amber-900' : 'text-slate-400'}`}>{player}</p>
    </div>
  );
}

function ResultStat({ name, score, color }: any) {
  return (
    <div className="bg-white p-6 rounded-3xl border-4 border-amber-900/5 shadow-sm min-w-[120px]">
      <p className="text-[10px] font-black uppercase text-slate-400 mb-1">{name}</p>
      <p className={`text-5xl font-black ${color} italic`}>{score}</p>
    </div>
  );
}

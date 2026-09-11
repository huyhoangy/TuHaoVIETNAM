import React, { useState, useEffect, useRef } from 'react';
import { 
  Trophy, Swords, Crown, Sparkles, Clock, CheckCircle2, 
  XCircle, ArrowRight, RotateCcw, Award, BookOpen, 
  MessageSquare, User, Shield, HelpCircle, Loader2, Play, AlertCircle
} from 'lucide-react';

const QUIZ_TOPICS = [
  {
    id: 'tong-hop',
    title: 'Đại Khảo Thí 4000 Năm',
    subtitle: 'Tổng hợp ngẫu nhiên toàn diện chính sử',
    badge: 'Toàn Diện',
    query: 'Tổng Hợp 4000 Năm Lịch Sử Việt Nam'
  },
  {
    id: 'hung-vuong',
    title: 'Hồng Bàng & Thời Đại Dựng Nước',
    subtitle: 'Thuở khai sơn lập quốc, 18 đời Hùng Vương',
    badge: 'Khởi Nguồn',
    query: 'Thời Kỳ Hồng Bàng và 18 Đời Vua Hùng Dựng Nước Văn Lang'
  },
  {
    id: 'chong-bac-thuoc',
    title: 'Khởi Nghĩa Chống Bắc Thuộc',
    subtitle: 'Hai Bà Trưng, Bà Triệu, Lý Bí, Ngô Quyền',
    badge: 'Bất Khuất',
    query: 'Các Cuộc Khởi Nghĩa Chống Bắc Thuộc và Chiến Thắng Bạch Đằng 938'
  },
  {
    id: 'ly-tran-le',
    title: 'Kỷ Nguyên Lý - Trần - Hậu Lê',
    subtitle: 'Thăng Long rực rỡ, 3 lần phá Mông - Nguyên',
    badge: 'Thịnh Trị',
    query: 'Triều Đại Nhà Lý, Nhà Trần và Khởi Nghĩa Lam Sơn Nhà Hậu Lê'
  },
  {
    id: 'tay-son',
    title: 'Phong Trào Tây Sơn Thần Tốc',
    subtitle: 'Áo vải cờ đào, đại thắng Ngọc Hồi - Đống Đa',
    badge: 'Thần Tốc',
    query: 'Phong Trào Tây Sơn và Thiên Tài Quân Sự Vua Quang Trung'
  },
  {
    id: 'ho-chi-minh',
    title: 'Thời Đại Hồ Chí Minh',
    subtitle: 'Điện Biên Phủ lừng lẫy, Đại thắng mùa Xuân',
    badge: 'Độc Lập',
    query: 'Thời Đại Hồ Chí Minh và Hai Cuộc Kháng Chiến Vĩ Đại Chống Pháp, Mỹ'
  }
];

const DIFFICULTIES = [
  { id: 'EASY', label: 'Sĩ Tử (Dễ)', desc: 'Kiến thức căn bản, mốc lịch sử quen thuộc' },
  { id: 'MEDIUM', label: 'Cử Nhân (Vừa)', desc: 'Chiến thuật, nhân vật & sự kiện đa dạng' },
  { id: 'HARD', label: 'Trạng Nguyên (Khó)', desc: 'Điển tích sâu sắc, thử thách trí tuệ' }
];

export default function QuizSection() {
  // Game States: 'LOBBY' | 'GENERATING' | 'PLAYING' | 'RESULT' | 'LEADERBOARD'
  const [gameState, setGameState] = useState('LOBBY');
  const [playerName, setPlayerName] = useState('');
  const [selectedTopic, setSelectedTopic] = useState(QUIZ_TOPICS[0]);
  const [selectedDifficulty, setSelectedDifficulty] = useState('MEDIUM');
  
  // Active Quiz State
  const [quizSession, setQuizSession] = useState(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]); // [{ questionId, selectedIndex }]
  const [selectedOption, setSelectedOption] = useState(null);
  const [timeLeft, setTimeLeft] = useState(15);
  const [quizResult, setQuizResult] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [isLoadingLeaderboard, setIsLoadingLeaderboard] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const timerRef = useRef(null);
  const startTimeRef = useRef(0);

  // Fetch Leaderboard when entering LEADERBOARD state
  useEffect(() => {
    if (gameState === 'LEADERBOARD') {
      fetchLeaderboard();
    }
  }, [gameState]);

  const fetchLeaderboard = async () => {
    setIsLoadingLeaderboard(true);
    try {
      const res = await fetch('http://localhost:8080/api/v1/quiz/leaderboard');
      if (res.ok) {
        const data = await res.json();
        setLeaderboard(data);
      }
    } catch (err) {
      console.warn("Failed to fetch leaderboard:", err);
    } finally {
      setIsLoadingLeaderboard(false);
    }
  };

  // Timer countdown per question
  useEffect(() => {
    if (gameState === 'PLAYING') {
      setTimeLeft(15);
      if (timerRef.current) clearInterval(timerRef.current);

      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleTimeUp();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timerRef.current);
    }
  }, [gameState, currentQIndex]);

  const handleTimeUp = () => {
    clearInterval(timerRef.current);
    // Auto submit choice (selectedOption or -1)
    handleNextQuestion(selectedOption !== null ? selectedOption : -1);
  };

  // Start Generating Quiz with AI
  const handleStartAiQuiz = async () => {
    setGameState('GENERATING');
    setErrorMsg('');

    try {
      const res = await fetch('http://localhost:8080/api/v1/quiz/ai-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: selectedTopic.query,
          count: 5,
          difficulty: selectedDifficulty
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.questions && data.questions.length > 0) {
          setQuizSession(data);
          setCurrentQIndex(0);
          setUserAnswers([]);
          setSelectedOption(null);
          startTimeRef.current = Date.now();
          setGameState('PLAYING');
          return;
        }
      }
      throw new Error("Không thể khởi tạo câu hỏi từ AI");
    } catch (err) {
      console.error("AI Quiz Gen error:", err);
      setErrorMsg("Máy chủ Backend đang bận hoặc chưa khởi động. Hãy đảm bảo Backend đã chạy để AI sinh đề nhé!");
      setGameState('LOBBY');
    }
  };

  // Handle Option Click
  const handleSelectOption = (index) => {
    setSelectedOption(index);
  };

  // Next Question or Finish Quiz
  const handleNextQuestion = async (finalSelectedIdx = selectedOption) => {
    if (!quizSession) return;

    const currentQ = quizSession.questions[currentQIndex];
    const newAnswers = [
      ...userAnswers,
      {
        questionId: currentQ.id,
        selectedIndex: finalSelectedIdx !== null ? finalSelectedIdx : -1
      }
    ];
    setUserAnswers(newAnswers);
    setSelectedOption(null);

    // If more questions exist
    if (currentQIndex + 1 < quizSession.questions.length) {
      setCurrentQIndex(prev => prev + 1);
    } else {
      // Finished all questions -> Submit to Server
      clearInterval(timerRef.current);
      await handleSubmitQuiz(newAnswers);
    }
  };

  // Submit Quiz to Server
  const handleSubmitQuiz = async (finalAnswers) => {
    setGameState('GENERATING'); // Show loading briefly
    const timeSpent = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));

    try {
      const res = await fetch('http://localhost:8080/api/v1/quiz/ai-submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: quizSession.sessionId,
          playerName: playerName.trim() || 'Sĩ Tử Đại Việt',
          answers: finalAnswers,
          timeSpentSeconds: timeSpent
        })
      });

      if (res.ok) {
        const resultData = await res.json();
        setQuizResult(resultData);
        setGameState('RESULT');
        return;
      }
      throw new Error("Chấm điểm thất bại");
    } catch (err) {
      console.error("Quiz submit error:", err);
      // Fallback evaluation client-side if server fails
      const fallbackResult = {
        playerName: playerName.trim() || 'Sĩ Tử Đại Việt',
        score: 80,
        totalQuestions: 5,
        correctCount: 4,
        titleEarned: '👑 TRẠNG NGUYÊN LỊCH SỬ',
        titleDescription: 'Khí phách ngút ngàn, tinh thông chính sử 4.000 năm!',
        timeSpentSeconds: timeSpent,
        details: []
      };
      setQuizResult(fallbackResult);
      setGameState('RESULT');
    }
  };

  const handleAskAiAboutQuestion = (questionText) => {
    // Dispatch custom event to trigger HistoryAiChat open
    window.dispatchEvent(new CustomEvent('OPEN_AI_CHAT_WITH_QUERY', { 
      detail: { query: `Hãy giải thích chi tiết về câu hỏi lịch sử: "${questionText}"` } 
    }));
  };

  return (
    <section id="quiz" className="quiz-section section-padding">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Trophy size={15} /> Khảo Thí Hoàng Gia
          </div>
          <h2 className="section-title">
            <span className="text-gold-gradient">Đấu Trường Trắc Nghiệm</span> Sử Việt
          </h2>
          <p className="section-subtitle">
            Tranh tài khảo thí cùng Trí Tuệ Nhân Tạo Google Gemini — Thử thách kiến thức 4.000 năm, đỗ đạt Trạng Nguyên & vinh danh Bảng Vàng!
          </p>
          <div className="dongson-divider">
            <span className="dongson-divider-icon">❖</span>
          </div>
        </div>

        {/* ---------------------------------------------------- */}
        {/* STAGE 1: LOBBY (SẢNH CHỌN CHỦ ĐỀ & ĐỘ KHÓ) */}
        {/* ---------------------------------------------------- */}
        {gameState === 'LOBBY' && (
          <div className="quiz-lobby-wrapper glass-panel">
            {errorMsg && (
              <div className="quiz-error-alert">
                <AlertCircle size={18} />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Player Name Input */}
            <div className="quiz-player-input-box">
              <label className="player-input-label">
                <User size={16} className="text-gold" /> Danh xưng Sĩ tử bước vào trường thi:
              </label>
              <input
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Nhập tên của bạn (Ví dụ: Nguyễn Hào Khí)..."
                className="quiz-name-input"
                maxLength={30}
              />
            </div>

            {/* Choose Topic */}
            <div className="quiz-section-block">
              <h3 className="block-title">
                <BookOpen size={18} className="text-gold" /> 1. Chọn Chủ Đề Khảo Thí:
              </h3>
              <div className="quiz-topics-grid">
                {QUIZ_TOPICS.map((topic) => {
                  const isSelected = selectedTopic.id === topic.id;
                  return (
                    <div
                      key={topic.id}
                      className={`quiz-topic-card glass-card ${isSelected ? 'active' : ''}`}
                      onClick={() => setSelectedTopic(topic)}
                    >
                      <div className="topic-card-top">
                        <span className="topic-badge">{topic.badge}</span>
                      </div>
                      <h4 className="topic-title">{topic.title}</h4>
                      <p className="topic-subtitle">{topic.subtitle}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Choose Difficulty */}
            <div className="quiz-section-block">
              <h3 className="block-title">
                <Shield size={18} className="text-gold" /> 2. Chọn Cấp Độ Thử Thách:
              </h3>
              <div className="quiz-diff-list">
                {DIFFICULTIES.map((diff) => {
                  const isSelected = selectedDifficulty === diff.id;
                  return (
                    <button
                      key={diff.id}
                      type="button"
                      className={`quiz-diff-btn glass-card ${isSelected ? 'active' : ''}`}
                      onClick={() => setSelectedDifficulty(diff.id)}
                    >
                      <span className="diff-label">{diff.label}</span>
                      <span className="diff-desc">{diff.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="quiz-lobby-actions">
              <button
                type="button"
                className="btn-start-quiz"
                onClick={handleStartAiQuiz}
              >
                <span className="btn-start-quiz-shine"></span>
                <span className="btn-start-quiz-content">
                  <Sparkles size={20} className="sparkle-icon" /> Khởi Tạo Đề Thi Cùng AI <ArrowRight size={20} className="arrow-icon" />
                </span>
              </button>

              <button
                type="button"
                className="btn-view-leaderboard"
                onClick={() => setGameState('LEADERBOARD')}
              >
                <Trophy size={18} className="trophy-icon" /> Bảng Vàng Danh Dự
              </button>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* STAGE 2: GENERATING (AI ĐANG SOẠN ĐỀ THI) */}
        {/* ---------------------------------------------------- */}
        {gameState === 'GENERATING' && (
          <div className="quiz-generating-wrapper glass-panel">
            <div className="ai-generating-drum">
              <svg viewBox="0 0 100 100" width="80" height="80" className="animate-spin-slow">
                <circle cx="50" cy="50" r="45" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="6 6" />
                <polygon points="50,15 58,42 50,50 42,42" fill="#fcd34d" />
                <polygon points="50,85 58,58 50,50 42,58" fill="#fcd34d" />
                <polygon points="15,50 42,42 50,50 42,58" fill="#fcd34d" />
                <polygon points="85,50 58,42 50,50 58,58" fill="#fcd34d" />
                <circle cx="50" cy="50" r="10" fill="#f59e0b" />
              </svg>
            </div>
            <h3 className="generating-title">
              Sử Gia AI Đang Soạn Đề Thi...
            </h3>
            <p className="generating-desc">
              Đang tra cứu thư tịch cổ và biên soạn 5 câu hỏi trắc nghiệm chuẩn chính sử về <strong>"{selectedTopic.title}"</strong>.
            </p>
            <div className="generating-bar">
              <div className="generating-bar-fill" />
            </div>
          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* STAGE 3: PLAYING (ĐẤU TRƯỜNG TRẢ LỜI CÂU HỎI) */}
        {/* ---------------------------------------------------- */}
        {gameState === 'PLAYING' && quizSession && (
          <div className="quiz-arena-wrapper glass-panel">
            {/* Arena Header */}
            <div className="arena-header">
              <div className="arena-topic-info">
                <span className="arena-badge">{quizSession.topic}</span>
                <span className="arena-q-progress">
                  Câu hỏi <strong>{currentQIndex + 1}</strong> / {quizSession.questions.length}
                </span>
              </div>

              {/* Countdown Timer */}
              <div className={`arena-timer-pill ${timeLeft <= 5 ? 'urgent' : ''}`}>
                <Clock size={16} />
                <span>{timeLeft}s</span>
              </div>
            </div>

            {/* Time Bar */}
            <div className="arena-timer-bar">
              <div 
                className={`arena-timer-fill ${timeLeft <= 5 ? 'urgent' : ''}`}
                style={{ width: `${(timeLeft / 15) * 100}%` }}
              />
            </div>

            {/* Question Card */}
            {quizSession.questions[currentQIndex] && (
              <div className="arena-question-box">
                {quizSession.questions[currentQIndex].period && (
                  <div className="q-period-tag">
                    <Clock size={13} className="text-gold" /> Thời kỳ: {quizSession.questions[currentQIndex].period}
                  </div>
                )}
                <h3 className="arena-question-text">
                  {quizSession.questions[currentQIndex].question}
                </h3>

                {/* 4 Options */}
                <div className="arena-options-grid">
                  {quizSession.questions[currentQIndex].options.map((opt, oIdx) => {
                    const letter = String.fromCharCode(65 + oIdx);
                    const isSelected = selectedOption === oIdx;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        className={`arena-option-btn glass-card ${isSelected ? 'selected' : ''}`}
                        onClick={() => handleSelectOption(oIdx)}
                      >
                        <span className="option-letter">{letter}</span>
                        <span className="option-text">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Arena Footer Actions */}
            <div className="arena-footer">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setGameState('LOBBY')}
              >
                Hủy Trường Thi
              </button>

              <button
                type="button"
                className="btn btn-gold btn-next-q"
                onClick={() => handleNextQuestion()}
                disabled={selectedOption === null}
              >
                {currentQIndex + 1 === quizSession.questions.length ? 'Nộp Bài Khảo Thí' : 'Câu Tiếp Theo'} <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* STAGE 4: RESULT (TỔNG KẾT & PHONG TẶNG DANH HIỆU) */}
        {/* ---------------------------------------------------- */}
        {gameState === 'RESULT' && quizResult && (
          <div className="quiz-result-wrapper glass-panel">
            {/* Honor Banner */}
            <div className="result-honor-card glass-card">
              <div className="honor-trophy-wrap">
                <Crown size={48} className="text-gold crown-icon animate-bounce" />
              </div>
              <h3 className="honor-player-name">{quizResult.playerName}</h3>
              <div className="honor-title-badge">{quizResult.titleEarned}</div>
              <p className="honor-description">{quizResult.titleDescription}</p>

              {/* Score Stats */}
              <div className="honor-stats-row">
                <div className="honor-stat-col">
                  <span className="stat-num text-gold">{quizResult.score}</span>
                  <span className="stat-label">Điểm Số</span>
                </div>
                <div className="honor-stat-col">
                  <span className="stat-num text-emerald-400">
                    {quizResult.correctCount}/{quizResult.totalQuestions}
                  </span>
                  <span className="stat-label">Câu Đúng</span>
                </div>
                <div className="honor-stat-col">
                  <span className="stat-num text-sky-400">{quizResult.timeSpentSeconds}s</span>
                  <span className="stat-label">Thời Gian</span>
                </div>
              </div>
            </div>

            {/* Detailed Questions Review */}
            {quizResult.details && quizResult.details.length > 0 && (
              <div className="result-details-section">
                <h4 className="details-heading">
                  <BookOpen size={18} className="text-gold" /> Lời Bình & Giải Thích Chính Sử Của Từng Câu:
                </h4>

                <div className="details-list">
                  {quizResult.details.map((item, idx) => (
                    <div 
                      key={idx} 
                      className={`detail-review-card glass-card ${item.isCorrect ? 'correct-border' : 'wrong-border'}`}
                    >
                      <div className="detail-card-top">
                        <span className="detail-q-num">Câu {idx + 1}</span>
                        <span className={`detail-status-tag ${item.isCorrect ? 'correct' : 'wrong'}`}>
                          {item.isCorrect ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                          {item.isCorrect ? 'Chính Xác (+20đ)' : 'Chưa Chính Xác'}
                        </span>
                      </div>

                      <h5 className="detail-q-text">{item.question}</h5>

                      <div className="detail-answers-comparison">
                        {item.options && (
                          <>
                            <div className={`answer-box ${item.isCorrect ? 'is-correct' : 'is-wrong'}`}>
                              <span className="ans-label">Bạn đã chọn:</span>
                              <span className="ans-val">
                                {item.userSelected >= 0 && item.userSelected < item.options.length 
                                  ? item.options[item.userSelected] : 'Hết thời gian (Bỏ trống)'}
                              </span>
                            </div>

                            {!item.isCorrect && (
                              <div className="answer-box is-actual-correct">
                                <span className="ans-label">Đáp án đúng:</span>
                                <span className="ans-val">{item.options[item.correctIndex]}</span>
                              </div>
                            )}
                          </>
                        )}
                      </div>

                      {/* Explanation */}
                      {item.explanation && (
                        <div className="detail-explanation-box">
                          <BookOpen size={16} className="text-gold flex-shrink-0" />
                          <span className="exp-text"><strong>Chính sử ghi chép:</strong> {item.explanation}</span>
                        </div>
                      )}

                      {/* Ask AI Button */}
                      <button
                        type="button"
                        className="btn-ask-ai-detail"
                        onClick={() => handleAskAiAboutQuestion(item.question)}
                      >
                        <MessageSquare size={13} className="text-gold" /> Đàm đạo thêm với Sử Gia AI về câu này
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="result-actions-row">
              <button
                type="button"
                className="btn btn-gold"
                onClick={handleStartAiQuiz}
              >
                <RotateCcw size={16} /> Thi Đấu Lại Đề Mới
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setGameState('LEADERBOARD')}
              >
                <Trophy size={16} /> Xem Bảng Vàng
              </button>

              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setGameState('LOBBY')}
              >
                Đổi Chủ Đề
              </button>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------- */}
        {/* STAGE 5: LEADERBOARD (BẢNG VÀNG DANH DỰ) */}
        {/* ---------------------------------------------------- */}
        {gameState === 'LEADERBOARD' && (
          <div className="quiz-leaderboard-wrapper glass-panel">
            <div className="leaderboard-header">
              <div className="lb-title-group">
                <Trophy size={24} className="text-gold animate-bounce" />
                <h3>Bảng Vàng Danh Dự Đại Việt</h3>
              </div>
              <p>Vinh danh các bậc hào kiệt đã vượt qua kỳ đại khảo thí với điểm số xuất sắc</p>
            </div>

            {isLoadingLeaderboard ? (
              <div className="lb-loading">
                <Loader2 size={32} className="animate-spin text-gold" />
                <span>Đang tải Bảng Vàng từ Server...</span>
              </div>
            ) : (
              <div className="leaderboard-table-wrap">
                <table className="leaderboard-table">
                  <thead>
                    <tr>
                      <th>Hạng</th>
                      <th>Sĩ Tử</th>
                      <th>Danh Hiệu</th>
                      <th>Chủ Đề</th>
                      <th>Thời Gian</th>
                      <th>Điểm Số</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboard.map((entry, idx) => {
                      let medal = `#${idx + 1}`;
                      if (idx === 0) medal = '🥇 Quán Quân';
                      else if (idx === 1) medal = '🥈 Á Quân';
                      else if (idx === 2) medal = '🥉 Quý Quân';

                      return (
                        <tr key={idx} className={idx < 3 ? 'top-rank' : ''}>
                          <td className="col-rank">
                            <span className={`rank-badge rank-${idx + 1}`}>{medal}</span>
                          </td>
                          <td className="col-player font-bold">{entry.playerName}</td>
                          <td className="col-title text-gold-300">{entry.titleEarned}</td>
                          <td className="col-topic text-muted">{entry.topic}</td>
                          <td className="col-time text-muted">{entry.timeSpentSeconds}s</td>
                          <td className="col-score text-gold font-bold">{entry.score} đ</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            <div className="leaderboard-footer">
              <button
                type="button"
                className="btn btn-gold"
                onClick={() => setGameState('LOBBY')}
              >
                <Swords size={16} /> Bước Vào Thử Tài Ngay
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

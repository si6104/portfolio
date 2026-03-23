import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const terminalLines = [
  { text: '> Initializing...', delay: 0 },
  { text: '> Loading portfolio...', delay: 400 },
  { text: '> Sai Trivedi', delay: 800 },
  { text: '> Full-Stack Developer', delay: 1200 },
  { text: '> Welcome!', delay: 1600 },
];

function InitialLoader({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState([]);
  const [currentText, setCurrentText] = useState('');
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [showCursor, setShowCursor] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  // Check if user has visited before
  useEffect(() => {
    const hasVisited = sessionStorage.getItem('hasVisited');
    if (hasVisited) {
      onComplete();
    }
  }, [onComplete]);

  // Cursor blink effect
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  // Typing effect
  useEffect(() => {
    if (currentLineIndex >= terminalLines.length) {
      setIsTyping(false);
      // Wait a moment then exit
      const exitTimer = setTimeout(() => {
        setIsExiting(true);
        sessionStorage.setItem('hasVisited', 'true');
        setTimeout(onComplete, 500);
      }, 800);
      return () => clearTimeout(exitTimer);
    }

    const line = terminalLines[currentLineIndex];
    const fullText = line.text;

    if (currentText.length < fullText.length) {
      const typeTimer = setTimeout(() => {
        setCurrentText(fullText.slice(0, currentText.length + 1));
      }, 50);
      return () => clearTimeout(typeTimer);
    } else {
      // Line complete, add to visible lines and move to next
      const nextLineTimer = setTimeout(() => {
        setVisibleLines((prev) => [...prev, fullText]);
        setCurrentText('');
        setCurrentLineIndex((prev) => prev + 1);
      }, 200);
      return () => clearTimeout(nextLineTimer);
    }
  }, [currentText, currentLineIndex, onComplete]);

  const handleSkip = useCallback(() => {
    setIsExiting(true);
    sessionStorage.setItem('hasVisited', 'true');
    setTimeout(onComplete, 300);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-900"
        >
          {/* Background gradient animation */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{
                background: [
                  'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)',
                  'radial-gradient(circle at 80% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)',
                  'radial-gradient(circle at 50% 80%, rgba(16, 185, 129, 0.15) 0%, transparent 50%)',
                  'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)',
                ],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0"
            />
          </div>

          {/* Terminal window */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative w-full max-w-xl mx-4 bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-700"
          >
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-gray-900 border-b border-gray-700">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-4 text-gray-400 text-sm font-mono">terminal</span>
            </div>

            {/* Terminal body */}
            <div className="p-6 font-mono text-sm md:text-base min-h-[200px]">
              {/* Completed lines */}
              {visibleLines.map((line, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`mb-2 ${
                    line.includes('Sai Trivedi')
                      ? 'text-orange-400 text-lg font-bold'
                      : line.includes('Full-Stack')
                      ? 'text-purple-400'
                      : line.includes('Welcome')
                      ? 'text-green-400'
                      : 'text-gray-300'
                  }`}
                >
                  {line}
                </motion.div>
              ))}

              {/* Currently typing line */}
              {isTyping && currentLineIndex < terminalLines.length && (
                <div
                  className={`mb-2 ${
                    terminalLines[currentLineIndex].text.includes('Sai Trivedi')
                      ? 'text-orange-400 text-lg font-bold'
                      : terminalLines[currentLineIndex].text.includes('Full-Stack')
                      ? 'text-purple-400'
                      : terminalLines[currentLineIndex].text.includes('Welcome')
                      ? 'text-green-400'
                      : 'text-gray-300'
                  }`}
                >
                  {currentText}
                  <span
                    className={`inline-block w-2 h-5 ml-1 bg-current align-middle ${
                      showCursor ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </div>
              )}
            </div>

            {/* Progress bar */}
            <div className="h-1 bg-gray-700">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((currentLineIndex + 1) / terminalLines.length) * 100}%` }}
                className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-green-500"
              />
            </div>
          </motion.div>

          {/* Skip button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            onClick={handleSkip}
            className="absolute bottom-8 right-8 text-gray-400 hover:text-white text-sm font-medium transition-colors flex items-center gap-2"
          >
            Skip Animation
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </motion.button>

          {/* Decorative elements */}
          <div className="absolute top-8 left-8 text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            &lt;ST /&gt;
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default InitialLoader;


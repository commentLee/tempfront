import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

const quotes = [
    "Memories are timeless treasures of the heart.",
    "Those we love don't go away, they walk beside us every day.",
    "What is lovely never dies, but passes into other loveliness.",
    "Your memory is a keepsake from which I'll never part."
];

const steps = [
    "Analyzing silhouette...",
    "Removing background...",
    "Adjusting lighting...",
    "Applying warm textures...",
    "Synthesizing memories..."
];

const Screen4_Processing = ({ onNext }) => {
    const [stepIndex, setStepIndex] = useState(0);
    const [quoteIndex, setQuoteIndex] = useState(0);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Progress bar simulation
        const interval = setInterval(() => {
            setProgress(old => {
                if (old >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return old + 1; // 100 ticks -> 3-4 seconds total roughly if tick is fast
            });
        }, 40); // 4 seconds total

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (progress === 100) {
            setTimeout(onNext, 1000);
        }
    }, [progress, onNext]);

    useEffect(() => {
        // Rotate text based on progress roughly
        const totalSteps = steps.length;
        const currentStep = Math.min(Math.floor((progress / 100) * totalSteps), totalSteps - 1);
        setStepIndex(currentStep);
    }, [progress]);

    useEffect(() => {
        setQuoteIndex(Math.floor(Math.random() * quotes.length));
    }, []);

    return (
        <div style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center'
        }}>
            <div style={{ position: 'relative', marginBottom: '3rem' }}>
                <div className="spinner"></div>
                <Sparkles
                    size={48}
                    color="var(--accent)"
                    style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
                />
            </div>

            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{steps[stepIndex]}</h2>

            <div style={{ width: '300px', height: '6px', background: 'var(--bg-secondary)', borderRadius: '3px', margin: '0 auto 3rem auto', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${progress}%`, background: 'var(--accent)', transition: 'width 0.1s linear' }} />
            </div>

            <div style={{ maxWidth: '600px', padding: '2rem', background: 'var(--bg-secondary)', borderRadius: '16px' }}>
                <p style={{ fontStyle: 'italic', fontSize: '1.25rem', fontFamily: 'serif', color: 'var(--text-secondary)' }}>
                    "{quotes[quoteIndex]}"
                </p>
            </div>

            <style>{`
        .spinner {
          width: 120px;
          height: 120px;
          border: 4px solid var(--bg-secondary);
          border-top: 4px solid var(--accent);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
};

export default Screen4_Processing;

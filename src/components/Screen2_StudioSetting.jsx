import { useState, useRef, useEffect } from 'react';
import { Move, Maximize, Sliders } from 'lucide-react';

const Screen2_StudioSetting = ({ onNext, userData, updateUserData }) => {
    const videoRef = useRef(null);
    const [ghostSize, setGhostSize] = useState(50); // %
    const [ghostOpacity, setGhostOpacity] = useState(50); // %
    const [ghostPosition, setGhostPosition] = useState({ x: 50, y: 50 }); // %
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        // Start Webcam
        const startCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (err) {
                console.error("Camera access denied:", err);
            }
        };
        startCamera();

        return () => {
            // Cleanup tracks
            if (videoRef.current && videoRef.current.srcObject) {
                videoRef.current.srcObject.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const handleStart = () => {
        updateUserData('ghostSettings', { size: ghostSize, opacity: ghostOpacity, position: ghostPosition });
        onNext();
    };

    // Simple drag logic
    const handleDrag = (e) => {
        if (!isDragging) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setGhostPosition({ x, y });
    };

    return (
        <div style={{ height: '100%', display: 'flex', gap: '2rem' }}>
            {/* Main Viewfinder Area */}
            <div
                className="viewfinder"
                style={{
                    flex: 3,
                    position: 'relative',
                    backgroundColor: '#000',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    cursor: isDragging ? 'grabbing' : 'grab'
                }}
                onMouseDown={() => setIsDragging(true)}
                onMouseUp={() => setIsDragging(false)}
                onMouseLeave={() => setIsDragging(false)}
                onMouseMove={handleDrag}
            >
                <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }}
                />

                {/* Ghost Overlay */}
                <div style={{
                    position: 'absolute',
                    top: `${ghostPosition.y}%`,
                    left: `${ghostPosition.x}%`,
                    width: `${ghostSize}%`,
                    height: `${ghostSize}%`,
                    transform: 'translate(-50%, -50%)',
                    opacity: ghostOpacity / 100,
                    pointerEvents: 'none', // Allow clicks continuously on container
                    // Placeholder for the "Ghost" - using a CSS shape or SVG
                    backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    {/* Using text or icon as placeholder if image is missing */}
                    <div style={{ fontSize: '10rem', color: 'white', filter: 'blur(2px)' }}>👤</div>
                </div>

                {/* Overlay Text */}
                <div style={{
                    position: 'absolute',
                    bottom: '2rem',
                    left: '0',
                    width: '100%',
                    textAlign: 'center',
                    color: 'rgba(255,255,255,0.7)',
                    pointerEvents: 'none'
                }}>
                    Drag to position • Adjust sliders on right
                </div>
            </div>

            {/* Sidebar Controls */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem', padding: '1rem 0' }}>
                <div>
                    <h2 style={{ marginBottom: '0.5rem' }}>Adjust Guide</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Match the ghost with your pose.</p>
                </div>

                <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '16px' }}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ display: 'flex', gap: '8px' }}><Maximize size={18} /> Size</span>
                            <span>{ghostSize}%</span>
                        </label>
                        <input
                            type="range"
                            min="20"
                            max="100"
                            value={ghostSize}
                            onChange={(e) => setGhostSize(e.target.value)}
                            style={{ width: '100%', accentColor: 'var(--accent)' }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ display: 'flex', gap: '8px' }}><Sliders size={18} /> Opacity</span>
                            <span>{ghostOpacity}%</span>
                        </label>
                        <input
                            type="range"
                            min="10"
                            max="90"
                            value={ghostOpacity}
                            onChange={(e) => setGhostOpacity(e.target.value)}
                            style={{ width: '100%', accentColor: 'var(--accent)' }}
                        />
                    </div>
                </div>

                <div style={{ marginTop: 'auto' }}>
                    <button
                        className="btn btn-primary"
                        style={{ width: '100%', fontSize: '1.25rem', padding: '1rem' }}
                        onClick={handleStart}
                    >
                        I'm Ready
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Screen2_StudioSetting;

import { useState, useRef, useEffect } from 'react';

const Screen3_Capturing = ({ onNext, userData, updateUserData }) => {
    const videoRef = useRef(null);
    const [count, setCount] = useState(null); // 3, 2, 1, null
    const [shotCount, setShotCount] = useState(0); // 0 to 4
    const [capturedThumbs, setCapturedThumbs] = useState([]);
    const [flash, setFlash] = useState(false);

    // Setup Camera again (reuse component logic ideally, but duplicating for speed)
    useEffect(() => {
        const startCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                if (videoRef.current) videoRef.current.srcObject = stream;
            } catch (err) { console.error(err); }
        };
        startCamera();

        // Start sequence immediately
        startCountdown();

        return () => {
            if (videoRef.current && videoRef.current.srcObject) {
                videoRef.current.srcObject.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const startCountdown = () => {
        setCount(3);
    };

    useEffect(() => {
        if (count === null) return;

        if (count > 0) {
            const timer = setTimeout(() => setCount(count - 1), 1000);
            return () => clearTimeout(timer);
        } else if (count === 0) {
            takePhoto();
        }
    }, [count]);

    const takePhoto = () => {
        // Flash effect
        setFlash(true);
        setTimeout(() => setFlash(false), 200);

        // Capture (Simulated by grabbing frame from video)
        if (videoRef.current) {
            const canvas = document.createElement('canvas');
            canvas.width = videoRef.current.videoWidth;
            canvas.height = videoRef.current.videoHeight;
            canvas.getContext('2d').drawImage(videoRef.current, 0, 0);
            const imgUrl = canvas.toDataURL('image/jpeg');

            setCapturedThumbs(prev => [...prev, imgUrl]);
            setShotCount(prev => prev + 1);
        }
    };

    useEffect(() => {
        if (shotCount > 0 && shotCount < 4) {
            // Wait a bit then start next countdown
            const timer = setTimeout(() => startCountdown(), 2000);
            return () => clearTimeout(timer);
        } else if (shotCount === 4) {
            // Finished
            updateUserData('capturedImages', capturedThumbs);
            setTimeout(() => onNext(), 1500);
        }
    }, [shotCount]);

    /* Ghost Settings from previous screen */
    const { size, opacity, position } = userData.ghostSettings || { size: 50, opacity: 50, position: { x: 50, y: 50 } };

    return (
        <div style={{ height: '100%', display: 'flex', gap: '2rem' }}>
            <div style={{ flex: 3, position: 'relative', borderRadius: '24px', overflow: 'hidden', backgroundColor: 'black' }}>
                <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }}
                />

                {/* Ghost Overlay Fixed */}
                <div style={{
                    position: 'absolute',
                    top: `${position.y}%`,
                    left: `${position.x}%`,
                    width: `${size}%`,
                    height: `${size}%`,
                    transform: 'translate(-50%, -50%)',
                    opacity: opacity / 100,
                    backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                    <div style={{ fontSize: '10rem', color: 'white', filter: 'blur(2px)' }}>👤</div>
                </div>

                {/* Flash Overlay */}
                <div style={{
                    position: 'absolute', inset: 0, background: 'white',
                    opacity: flash ? 1 : 0, transition: 'opacity 0.1s ease', pointerEvents: 'none'
                }} />

                {/* Countdown Overlay */}
                {count > 0 && (
                    <div style={{
                        position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '10rem', fontWeight: 'bold', color: 'var(--accent)', textShadow: '0 4px 20px rgba(0,0,0,0.5)'
                    }}>
                        {count}
                    </div>
                )}
            </div>

            {/* Sidebar: Thumbnails */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <h3 style={{ textAlign: 'center' }}> {shotCount} / 4 </h3>
                <div style={{ display: 'grid', gridTemplateRows: 'repeat(4, 1fr)', gap: '1rem', height: '100%' }}>
                    {[0, 1, 2, 3].map(i => (
                        <div key={i} style={{
                            background: '#333', borderRadius: '12px', overflow: 'hidden', position: 'relative',
                            border: capturedThumbs[i] ? '2px solid var(--accent)' : 'none'
                        }}>
                            {capturedThumbs[i] ? (
                                <img src={capturedThumbs[i]} alt="shot" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#555' }}>
                                    {i + 1}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Screen3_Capturing;

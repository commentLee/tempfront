import { useState } from 'react';
import { Download, Share2, RotateCcw, Palette } from 'lucide-react';

const Screen5_Result = ({ onRestart, userData }) => {
    const [activeFilter, setActiveFilter] = useState('none');
    const [frameColor, setFrameColor] = useState('#ffffff'); // Default white

    const images = userData.capturedImages || [];
    // Fallback if no images (dev mode)
    const displayImages = images.length === 4 ? images : [
        'https://via.placeholder.com/300x200/333/fff?text=1',
        'https://via.placeholder.com/300x200/333/fff?text=2',
        'https://via.placeholder.com/300x200/333/fff?text=3',
        'https://via.placeholder.com/300x200/333/fff?text=4'
    ];

    const filters = {
        none: '',
        warm: 'sepia(0.3) saturate(1.4) contrast(1.1)',
        bw: 'grayscale(1) contrast(1.2)',
        vintage: 'sepia(0.6) hue-rotate(-20deg) contrast(0.9) brightness(1.1)'
    };

    const frames = [
        { name: 'White', color: '#ffffff' },
        { name: 'Black', color: '#1a1918' },
        { name: 'Sky', color: '#e0f2fe' },
        { name: 'Pink', color: '#fce7f3' },
        { name: 'Sand', color: '#f5f5f4' }
    ];

    return (
        <div style={{ height: '100%', display: 'flex', gap: '3rem', paddingBottom: '2rem' }}>

            {/* Result Preview (The 4-Cut Strip) */}
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'var(--bg-secondary)', borderRadius: '24px', padding: '2rem' }}>
                <div
                    id="photo-strip"
                    style={{
                        width: '320px',
                        background: frameColor,
                        padding: '20px 20px 60px 20px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                        transition: 'background 0.3s ease'
                    }}
                >
                    {displayImages.map((img, i) => (
                        <div key={i} style={{ width: '100%', aspectRatio: '3/2', overflow: 'hidden', background: '#000' }}>
                            <img
                                src={img}
                                style={{
                                    width: '100%', height: '100%', objectFit: 'cover',
                                    filter: filters[activeFilter],
                                    transition: 'filter 0.3s ease'
                                }}
                            />
                        </div>
                    ))}
                    <div style={{ textAlign: 'center', marginTop: '10px', opacity: 0.7 }}>
                        <h3 style={{ color: frameColor === '#1a1918' ? 'white' : 'black', fontSize: '1.2rem', fontFamily: 'serif' }}>Memorial Cut</h3>
                        <small style={{ color: frameColor === '#1a1918' ? '#ccc' : '#666' }}>2025. 01. 12</small>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div style={{ width: '350px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div>
                    <h2 style={{ marginBottom: '1.5rem' }}>Final Touch</h2>

                    <div style={{ marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>Filters</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                            {Object.keys(filters).map(key => (
                                <button
                                    key={key}
                                    onClick={() => setActiveFilter(key)}
                                    className={activeFilter === key ? 'btn-primary' : 'btn-outline'}
                                    style={{ textTransform: 'capitalize', borderRadius: '8px', padding: '0.5rem' }}
                                >
                                    {key === 'bw' ? 'B&W' : key}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>Frame Color</h3>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {frames.map(f => (
                                <button
                                    key={f.name}
                                    onClick={() => setFrameColor(f.color)}
                                    style={{
                                        width: '40px', height: '40px', borderRadius: '50%',
                                        background: f.color,
                                        border: activeFilter === f.name ? '3px solid var(--accent)' : '2px solid rgba(255,255,255,0.2)',
                                        cursor: 'pointer',
                                        boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                                    }}
                                    title={f.name}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <button className="btn btn-primary" style={{ width: '100%' }}>
                        <Download size={20} /> Save Image
                    </button>
                    <button className="btn btn-outline" style={{ width: '100%' }}>
                        <Share2 size={20} /> Share
                    </button>
                    <button className="btn" style={{ width: '100%', marginTop: '1rem', color: 'var(--text-secondary)' }} onClick={onRestart}>
                        <RotateCcw size={18} /> Start Over
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Screen5_Result;

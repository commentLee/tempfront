import { useState } from 'react';
import { Upload, Info, CheckCircle, Smartphone } from 'lucide-react';

const Screen1_Preparation = ({ onNext, updateUserData }) => {
    const [selectedTheme, setSelectedTheme] = useState('human'); // 'human' or 'pet'
    const [isDragging, setIsDragging] = useState(false);
    const [hasFile, setHasFile] = useState(false);

    // Simulation of file handling
    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        setHasFile(true);
        // In a real app, read the file here
    };

    const handleSelect = () => {
        setHasFile(true);
    };

    const handleNext = () => {
        updateUserData('theme', selectedTheme);
        updateUserData('uploadedImage', 'placeholder_blob_url'); // Mock
        onNext();
    };

    return (
        <div style={{ display: 'flex', gap: '4rem', height: '100%', alignItems: 'center' }}>
            {/* Left: Upload Area */}
            <div style={{ flex: 1 }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Who do you want to meet?</h2>

                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                    <button
                        onClick={() => setSelectedTheme('human')}
                        className={selectedTheme === 'human' ? 'btn-primary' : 'btn-outline'}
                        style={{ borderRadius: '12px', flex: 1, padding: '1rem' }}
                    >
                        Human
                    </button>
                    <button
                        onClick={() => setSelectedTheme('pet')}
                        className={selectedTheme === 'pet' ? 'btn-primary' : 'btn-outline'}
                        style={{ borderRadius: '12px', flex: 1, padding: '1rem' }}
                    >
                        Pet
                    </button>
                </div>

                <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={handleSelect}
                    style={{
                        border: `2px dashed ${isDragging ? 'var(--accent)' : 'var(--border-color)'}`,
                        borderRadius: '24px',
                        height: '400px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        backgroundColor: isDragging ? 'rgba(217, 119, 87, 0.1)' : 'transparent',
                        transition: 'all 0.3s ease'
                    }}
                >
                    {hasFile ? (
                        <>
                            <CheckCircle size={64} color="var(--accent)" style={{ marginBottom: '1.5rem' }} />
                            <p style={{ fontSize: '1.25rem', fontWeight: 500 }}>Photo Uploaded!</p>
                            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Click or drag to change</p>
                        </>
                    ) : (
                        <>
                            <Upload size={48} color="var(--text-secondary)" style={{ marginBottom: '1.5rem' }} />
                            <p style={{ fontSize: '1.25rem', fontWeight: 500 }}>Upload a clear photo</p>
                            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Drag & Drop or Click to Browse</p>
                        </>
                    )}
                </div>
            </div>

            {/* Right: Instructions */}
            <div style={{ flex: 1, paddingLeft: '2rem', borderLeft: '1px solid var(--border-color)' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Info size={24} color="var(--accent)" />
                    Best Practices
                </h3>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {[
                        "Choose a photo with good lighting (no harsh shadows).",
                        "Ensure the full silhouette is visible.",
                        "Avoid busy backgrounds if possible.",
                        "Front-facing angles work best for 4-Cut photos."
                    ].map((item, i) => (
                        <li key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <div style={{
                                minWidth: '24px', height: '24px',
                                borderRadius: '50%', background: 'var(--bg-secondary)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '0.875rem', fontWeight: 'bold'
                            }}>{i + 1}</div>
                            <span style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>{item}</span>
                        </li>
                    ))}
                </ul>

                <div style={{ marginTop: '4rem' }}>
                    <button
                        className="btn btn-primary"
                        style={{ width: '100%', fontSize: '1.25rem', padding: '1rem' }}
                        disabled={!hasFile}
                        onClick={handleNext}
                    >
                        Create Guide
                    </button>
                    {!hasFile && (
                        <p style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            Please upload a photo to continue
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Screen1_Preparation;

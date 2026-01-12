import { Camera } from 'lucide-react';

const Layout = ({ children, currentScreen }) => {
    return (
        <div className="layout">
            <header className="header" style={{
                padding: '1.5rem 2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid var(--border-color)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                        background: 'var(--accent)',
                        padding: '8px',
                        borderRadius: '12px',
                        display: 'flex'
                    }}>
                        <Camera color="white" size={24} />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '1.25rem', lineHeight: 1 }}>Memorial Cut</h1>
                        <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Moments Reconnected</span>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '4px' }}>
                    {[1, 2, 3, 4, 5].map(step => (
                        <div key={step} style={{
                            width: '40px',
                            height: '4px',
                            borderRadius: '2px',
                            background: step <= currentScreen ? 'var(--accent)' : 'var(--border-color)',
                            transition: 'background 0.3s ease'
                        }} />
                    ))}
                </div>
            </header>

            <main className="container fade-in">
                {children}
            </main>
        </div>
    );
};

export default Layout;

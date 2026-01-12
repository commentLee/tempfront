import { ArrowRight, Heart, Zap, Sparkles } from 'lucide-react';

const LandingPage = ({ onStart }) => {
    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            background: 'linear-gradient(135deg, var(--bg-primary) 0%, #2c2a28 100%)'
        }}>
            {/* Hero Section */}
            <section style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '4rem 2rem'
            }}>
                <div className="fade-in" style={{ animationDelay: '0.1s' }}>
                    <span style={{
                        display: 'inline-block',
                        padding: '0.5rem 1rem',
                        borderRadius: '999px',
                        background: 'rgba(217, 119, 87, 0.15)',
                        color: 'var(--accent)',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        marginBottom: '1.5rem'
                    }}>
                        AI-Powered Reunion Photography
                    </span>

                    <h1 style={{
                        fontSize: '4rem',
                        lineHeight: 1.1,
                        marginBottom: '1.5rem',
                        background: 'linear-gradient(to right, #ffffff, #a8a29e)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        Memorial Cut
                    </h1>

                    <p style={{
                        fontSize: '1.25rem',
                        color: 'var(--text-secondary)',
                        maxWidth: '600px',
                        margin: '0 auto 3rem auto',
                        lineHeight: 1.6
                    }}>
                        Bridge the gap between longing and reality. <br />
                        Experience a precious moment with your missed ones again through our advanced AR & AI technology.
                    </p>

                    <button
                        onClick={onStart}
                        className="btn btn-primary"
                        style={{
                            fontSize: '1.25rem',
                            padding: '1rem 2.5rem',
                            borderRadius: '16px'
                        }}
                    >
                        Start Experience <ArrowRight size={20} />
                    </button>
                </div>
            </section>

            {/* Features Grid */}
            <section style={{
                padding: '4rem 2rem',
                background: 'rgba(0,0,0,0.2)'
            }}>
                <div className="container" style={{ flexDirection: 'row', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    {[
                        {
                            icon: <Heart size={32} color="var(--accent)" />,
                            title: "Emotional Connection",
                            desc: "Recreate moments that feel warm and authentic."
                        },
                        {
                            icon: <Zap size={32} color="var(--accent)" />,
                            title: "Real-time AR",
                            desc: "Seamlessly blend silhouette guides with your live camera feed."
                        },
                        {
                            icon: <Sparkles size={32} color="var(--accent)" />,
                            title: "AI Synthesis",
                            desc: "High-quality image blending for a natural look."
                        }
                    ].map((feature, i) => (
                        <div key={i} className="fade-in" style={{
                            flex: '1 1 300px',
                            padding: '2rem',
                            borderRadius: '24px',
                            background: 'var(--bg-secondary)',
                            border: '1px solid var(--border-color)',
                            animationDelay: `${0.2 + (i * 0.1)}s`
                        }}>
                            <div style={{ marginBottom: '1rem' }}>{feature.icon}</div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{feature.title}</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <footer style={{ padding: '2rem', textAlign: 'center', color: '#555', fontSize: '0.9rem' }}>
                © 2025 Memorial Cut Project. All rights reserved.
            </footer>
        </div>
    );
};

export default LandingPage;

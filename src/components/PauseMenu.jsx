import { useEffect } from 'react';
import useGameStore from '../store/gameStore';
import { useContact } from '../utils/usePortfolioData';
import './PauseMenu.css';

export function PauseMenu() {
    const showPauseMenu = useGameStore((state) => state.showPauseMenu);
    const togglePauseMenu = useGameStore((state) => state.togglePauseMenu);
    const musicEnabled = useGameStore((state) => state.musicEnabled);
    const sfxEnabled = useGameStore((state) => state.sfxEnabled);
    const toggleMusic = useGameStore((state) => state.toggleMusic);
    const toggleSfx = useGameStore((state) => state.toggleSfx);
    const { contact } = useContact();

    // Handle ESC key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.code === 'Escape') {
                togglePauseMenu();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [togglePauseMenu]);

    if (!showPauseMenu) return null;

    const handleResume = () => {
        togglePauseMenu();
    };

    const handleOpenLink = (url) => {
        window.open(url, '_blank');
    };

    return (
        <div className="pause-menu-overlay">
            <div className="pause-menu">
                <div className="pause-menu-header">
                    <h1 className="pause-title">SYSTEM PAUSED</h1>
                    <div className="pause-decoration"></div>
                </div>

                <div className="pause-menu-content">
                    <button className="menu-btn primary" onClick={handleResume}>
                        <span className="btn-icon">▶</span>
                        <span className="btn-text">RESUME</span>
                    </button>

                    <div className="menu-section">
                        <h3 className="section-title">AUDIO SETTINGS</h3>
                        <div className="toggle-group">
                            <button
                                className={`toggle-btn ${musicEnabled ? 'active' : ''}`}
                                onClick={toggleMusic}
                            >
                                <span className="toggle-label">MUSIC</span>
                                <span className="toggle-status">{musicEnabled ? 'ON' : 'OFF'}</span>
                            </button>
                            <button
                                className={`toggle-btn ${sfxEnabled ? 'active' : ''}`}
                                onClick={toggleSfx}
                            >
                                <span className="toggle-label">SFX</span>
                                <span className="toggle-status">{sfxEnabled ? 'ON' : 'OFF'}</span>
                            </button>
                        </div>
                    </div>

                    <div className="menu-section">
                        <h3 className="section-title">CONTROLS</h3>
                        <div className="controls-list">
                            <div className="control-row">
                                <span className="control-key">WASD</span>
                                <span className="control-desc">Move around</span>
                            </div>
                            <div className="control-row">
                                <span className="control-key">MOUSE</span>
                                <span className="control-desc">Look around</span>
                            </div>
                            <div className="control-row">
                                <span className="control-key">E</span>
                                <span className="control-desc">Interact</span>
                            </div>
                            <div className="control-row">
                                <span className="control-key">SPACE</span>
                                <span className="control-desc">Jump</span>
                            </div>
                            <div className="control-row">
                                <span className="control-key">ESC</span>
                                <span className="control-desc">Pause menu</span>
                            </div>
                        </div>
                    </div>

                    <div className="menu-section">
                        <h3 className="section-title">QUICK LINKS</h3>
                        <div className="quick-links">
                            {contact?.github && (
                                <button
                                    className="link-btn"
                                    onClick={() => handleOpenLink(contact.github)}
                                >
                                    GITHUB
                                </button>
                            )}
                            {contact?.linkedin && (
                                <button
                                    className="link-btn"
                                    onClick={() => handleOpenLink(contact.linkedin)}
                                >
                                    LINKEDIN
                                </button>
                            )}
                            {contact?.resume && (
                                <button
                                    className="link-btn"
                                    onClick={() => handleOpenLink(contact.resume)}
                                >
                                    RESUME
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                <div className="pause-menu-footer">
                    <p className="footer-text">Click anywhere in the game to resume</p>
                </div>
            </div>
        </div>
    );
}

export default PauseMenu;

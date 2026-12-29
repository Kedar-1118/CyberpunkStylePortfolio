import useGameStore from '../store/gameStore';
import './Modal.css';

export function Modal() {
    const showModal = useGameStore((state) => state.showModal);
    const modalData = useGameStore((state) => state.modalData);
    const closeModal = useGameStore((state) => state.closeModal);

    if (!showModal || !modalData) return null;

    const renderContent = () => {
        switch (showModal) {
            case 'skill':
                return <SkillModal data={modalData} />;
            case 'project':
                return <ProjectModal data={modalData} />;
            case 'achievement':
                return <AchievementModal data={modalData} />;
            case 'experience':
                return <ExperienceModal data={modalData} />;
            case 'about':
                return <AboutModal data={modalData} />;
            default:
                return null;
        }
    };

    return (
        <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={closeModal}>×</button>
                {renderContent()}
            </div>
        </div>
    );
}

function SkillModal({ data }) {
    const categoryColors = {
        frontend: '#00ffff',
        backend: '#ff00ff',
        ai: '#ffff00',
        devops: '#00ff00',
        gamedev: '#ff6600',
    };

    return (
        <div className="modal-content skill-modal">
            <div
                className="skill-icon"
                style={{ backgroundColor: categoryColors[data.category] || '#00ffff' }}
            />
            <h2 className="modal-title">{data.name}</h2>
            <div className="skill-category">{data.category?.toUpperCase()}</div>
            <div className="skill-level-container">
                <div className="skill-level-bar">
                    <div
                        className="skill-level-fill"
                        style={{
                            width: `${data.level}%`,
                            backgroundColor: categoryColors[data.category] || '#00ffff'
                        }}
                    />
                </div>
                <span className="skill-level-text">{data.level}%</span>
            </div>
            <p className="modal-description">{data.description}</p>
        </div>
    );
}

function ProjectModal({ data }) {
    return (
        <div className="modal-content project-modal">
            <h2 className="modal-title">{data.title}</h2>
            <p className="modal-description">{data.description}</p>

            <div className="tech-stack">
                <h4>TECH STACK</h4>
                <div className="tech-tags">
                    {data.tech?.map((tech, i) => (
                        <span key={i} className="tech-tag">{tech}</span>
                    ))}
                </div>
            </div>

            <div className="project-links">
                {data.github && (
                    <a href={data.github} target="_blank" rel="noopener noreferrer" className="project-link github">
                        <span>GITHUB</span>
                    </a>
                )}
                {data.live && (
                    <a href={data.live} target="_blank" rel="noopener noreferrer" className="project-link live">
                        <span>LIVE DEMO</span>
                    </a>
                )}
            </div>
        </div>
    );
}

function AchievementModal({ data }) {
    return (
        <div className="modal-content achievement-modal">
            <div className="achievement-badge">🏆</div>
            <h2 className="modal-title">{data.title}</h2>
            <div className="achievement-date">{data.date}</div>
            <p className="modal-description">{data.description}</p>
        </div>
    );
}

function ExperienceModal({ data }) {
    return (
        <div className="modal-content experience-modal">
            <h2 className="modal-title">{data.role}</h2>
            <div className="company-name">{data.company}</div>
            <div className="experience-meta">
                <span>{data.period}</span>
                {data.location && <span>• {data.location}</span>}
            </div>
            <p className="modal-description">{data.description}</p>

            {data.highlights && (
                <div className="experience-highlights">
                    <h4>KEY TECHNOLOGIES</h4>
                    <div className="tech-tags">
                        {data.highlights.map((highlight, i) => (
                            <span key={i} className="tech-tag">{highlight}</span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

function AboutModal({ data }) {
    return (
        <div className="modal-content about-modal">
            <h2 className="modal-title">IDENTITY DATA</h2>
            <div className="about-bio">{data.bio}</div>

            {data.education && (
                <div className="education-section">
                    <h4>EDUCATION RECORD</h4>
                    {data.education.map((edu, i) => (
                        <div key={i} className="education-item">
                            <div className="edu-degree">{edu.degree}</div>
                            <div className="edu-institution">{edu.institution}</div>
                            <div className="edu-period">{edu.period}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Modal;

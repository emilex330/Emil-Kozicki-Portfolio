import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import chatSuggestions from '../data/chatSuggestions'
import profile from '../data/profile.json'

const [firstName, ...rest] = profile.name.split(' ')
const lastName = rest.join(' ')

function Hero({ onAsk }) {
    return (
        <section className="hero" id="top">
            <div className="hero__inner container">
                <div className="hero__main">
                    <div className="hero__meta">
                        <p className="hero__tagline">
                            {profile.headline} · {profile.location}
                        </p>
                        {profile.openToWork && (
                            <a className="hero__status" href="#contact">
                                <span className="hero__status-dot" aria-hidden="true" />
                                Open to new roles
                            </a>
                        )}
                    </div>

                    <h1 className="hero__name">
                        {firstName} <span className="hero__name-accent">{lastName}</span>
                    </h1>

                    <p className="hero__lead">
                        <strong>Backend-focused engineer</strong> building cloud integrations
                        and data pipelines with Python and AWS, with{' '}
                        <strong>full-stack experience</strong> from data model to UI.
                    </p>

                    <div className="hero__cta">
                        <div className="hero__actions">
                            <a
                                className="btn"
                                href="/Emil_Kozicki_Resume.pdf"
                                download
                            >
                                Download Resume
                            </a>
                            <a className="btn btn--ghost" href="#contact">
                                Get in touch
                            </a>
                        </div>

                        <div className="hero__social">
                            <a
                                className="icon-link"
                                href={profile.contact.github}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Emil on GitHub"
                                title="GitHub"
                            >
                                <FaGithub />
                            </a>
                            <a
                                className="icon-link"
                                href={profile.contact.linkedin}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Emil on LinkedIn"
                                title="LinkedIn"
                            >
                                <FaLinkedin />
                            </a>
                        </div>
                    </div>

                    {/* Smaller screens: one line in place of the assistant card */}
                    <a className="hero__ask-link" href="#chat">
                        Ask my AI assistant <span aria-hidden="true">→</span>
                    </a>
                </div>

                <aside className="hero__ask" aria-labelledby="hero-ask-title">
                    <h2 className="hero__ask-title" id="hero-ask-title">Ask my AI assistant</h2>
                    <p className="hero__ask-text">
                        I built it to answer questions about my work.
                    </p>
                    {chatSuggestions.map((question) => (
                        <button
                            key={question}
                            className="hero__ask-question"
                            type="button"
                            onClick={() => onAsk(question)}
                        >
                            {question}
                            <span aria-hidden="true">→</span>
                        </button>
                    ))}
                    <a className="hero__ask-own" href="#chat">Or ask your own question</a>
                </aside>
            </div>
        </section>
    )
}

export default Hero

import { useEffect, useState } from 'react'
import './App.css'
import audiencePhoto from '../Photo/WhatsApp Image 2026-12-09 at 7.14.01 AM.jpeg'
import foodFundraiserPhoto from '../Photo/Food fundraiser.jpeg'
// import speakerPhoto from '../Photo/WhatsApp Image 2026-12-09 at 7.14.02 AM 2.jpeg'
// import womenAudiencePhoto from '../Photo/WhatsApp Image 2026-12-09 at 7.14.02 AM8.jpeg'
// import groupAudiencePhoto from '../Photo/WhatsApp Image 2026-12-09 at 7.14.03 AM14.jpeg'
const slideshowPhotos = Object.entries(
  import.meta.glob('../Photo/*.jpeg', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
)
  .sort(([firstPath], [secondPath]) =>
    firstPath.localeCompare(secondPath, undefined, { numeric: true }),
  )
  .map(([, image], index) => ({
    image,
    alt: `Photo ${index + 1} from a Nurah Foundation community gathering`,
  }))

// const programs = [
//   {
//     number: '01',
//     title: 'A place to come together',
//     description:
//       'Community gatherings create room to listen, share experiences, and build new connections.',
//     image: womenAudiencePhoto,
//     alt: 'Women gathered together at a Nurah Foundation event',
//     tone: 'sage',
//   },
//   {
//     number: '02',
//     title: 'Voices worth hearing',
//     description:
//       'Speakers and community members bring their knowledge and perspectives into the conversation.',
//     image: speakerPhoto,
//     alt: 'A woman speaking to attendees at a Nurah Foundation gathering',
//     tone: 'rose',
//   },
//   {
//     number: '03',
//     title: 'Many perspectives, one room',
//     description:
//       'Events bring people together across generations to learn from one another and strengthen community ties.',
//     image: groupAudiencePhoto,
//     alt: 'A large audience gathered at a community event',
//     tone: 'gold',
//   },
// ]

// function ArrowIcon() {
//   return <span aria-hidden="true" className="arrow-icon">↗</span>
// }

function ChevronIcon({ direction }) {
  return <span aria-hidden="true" className={`chevron-icon ${direction}`} />
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activePhoto, setActivePhoto] = useState(0)
  const [isPlaying, setIsPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!isPlaying) return undefined

    const timer = window.setInterval(() => {
      setActivePhoto((current) => (current + 1) % slideshowPhotos.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [isPlaying])

  const showPhoto = (offset) => {
    setActivePhoto((current) =>
      (current + offset + slideshowPhotos.length) % slideshowPhotos.length,
    )
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Nurah Foundation home">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span className="brand-name">nurah<span>foundation</span></span>
        </a>
        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav id="main-navigation" className={menuOpen ? 'navigation is-open' : 'navigation'}>
          {/* <a href="#about" onClick={closeMenu}>Our story</a> */}
          {/* <a href="#programs" onClick={closeMenu}>What we do</a> */}
          {/* <a href="#moments" onClick={closeMenu}>Our community</a> */}
          {/* <a className="nav-cta" href="#contact" onClick={closeMenu}>Give with purpose <ArrowIcon /></a> */}
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            
            <h1>Nurah Foundation</h1>
            <p className="eyebrow"><span className="eyebrow-line" />Lagos, Nigeria</p>
            {/* <p className="hero-intro">We stand alongside families and communities, making room for dignity, opportunity, and a brighter tomorrow.</p> */}
          </div>
          <div className="hero-visual">
            <img
              className="hero-photo"
              src={audiencePhoto}
              alt="Families and community members attending a gathering"
            />
          </div>
          {/* <div className="hero-index" aria-hidden="true">01 — 04</div> */}
        </section>

        <section className="moments section-wrap" id="moments">
          {/* <div className="moments-heading">
            <p>Behind every program are people showing up for one another. These are the moments that make the work matter.</p>
          </div> */}
          <div className="slideshow" role="region" aria-label="Nurah Foundation community photos">
            <div className="slideshow-frame" aria-live="polite">
              <img
                key={slideshowPhotos[activePhoto].image}
                className="slideshow-image"
                src={slideshowPhotos[activePhoto].image}
                alt={slideshowPhotos[activePhoto].alt}
              />
              <div className="slideshow-counter" aria-label={`Photo ${activePhoto + 1} of ${slideshowPhotos.length}`}>
                <span>{String(activePhoto + 1).padStart(2, '0')}</span>
                <span className="counter-divider" />
                <span>{String(slideshowPhotos.length).padStart(2, '0')}</span>
              </div>
            </div>
            <div className="slideshow-controls">
              <div className="slideshow-actions">
                <button className="slide-button" type="button" aria-label="Previous photo" onClick={() => showPhoto(-1)}>
                  <ChevronIcon direction="left" />
                </button>
                <button className="slide-button" type="button" aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setIsPlaying((playing) => !playing)}>
                  <span className={`play-icon${isPlaying ? ' is-playing' : ''}`} aria-hidden="true" />
                </button>
                <button className="slide-button" type="button" aria-label="Next photo" onClick={() => showPhoto(1)}>
                  <ChevronIcon direction="right" />
                </button>
              </div>
              <input
                className="slideshow-range"
                type="range"
                min="0"
                max={slideshowPhotos.length - 1}
                value={activePhoto}
                aria-label="Choose a community photo"
                aria-valuetext={`Photo ${activePhoto + 1} of ${slideshowPhotos.length}`}
                onChange={(event) => setActivePhoto(Number(event.target.value))}
              />
              <p className="slideshow-caption">Moments from our community</p>
            </div>
          </div>
        </section>

        <section className="join">
          <div
            className="join-image"
            role="img"
            aria-label="Nurah Foundation Ramadan food bank fundraiser flyer with donation and drop-off information"
            style={{ '--join-photo': `url("${foodFundraiserPhoto}")` }}
          />
          <div className="join-copy">
            <p className="eyebrow">Ramadan food bank fundraiser</p>
            <h2>Bring your heart.<br /><em>Help nourish a community.</em></h2>
            <p>Join Nurah Foundation in supporting the Ramadan food bank. Find donation and drop-off details on the fundraiser flyer.</p>
          </div>
        </section>

   

      
      </main>

      <footer className="site-footer">
        <a className="brand brand-footer" href="#home">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span className="brand-name">nurah<span>foundation</span></span>
        </a>
        <p>Care is how we grow.</p>
        {/* <div className="footer-links"><a href="#about">Our story</a><a href="#programs">Our work</a><a href="#contact">Get involved</a></div> */}
        {/* <span className="copyright">© {new Date().getFullYear()} Nurah Foundation</span> */}
      </footer>
    </>
  )
}

export default App

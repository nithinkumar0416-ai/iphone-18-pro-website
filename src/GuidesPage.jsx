import { Link } from 'react-router-dom'
import { productReference } from './productData'
import './Guides.css'

const officialSources = [
  {
    label: 'iPhone 18 Pro technical specifications',
    url: productReference.url,
  },
  {
    label: 'Compare iPhone models',
    url: 'https://www.apple.com/in/iphone/compare/',
  },
  {
    label: 'Apple accessibility features',
    url: 'https://www.apple.com/in/accessibility/',
  },
  {
    label: 'iPhone repair and service',
    url: 'https://support.apple.com/en-in/iphone/repair',
  },
  {
    label: 'Apple recycling and reuse',
    url: 'https://www.apple.com/in/reuse-recycle/',
  },
  {
    label: 'Prepare an iPhone before selling or giving it away',
    url: 'https://support.apple.com/en-in/109511',
  },
]

const feedbackFormUrl =
  'https://docs.google.com/forms/d/e/1FAIpQLSfTOPGtnlxfjT23ilNdt-PRSF1zdvd3f8aSlzUTYYtbiYbm4g/viewform?usp=dialog&isCanvas=false'

export default function GuidesPage() {
  return (
    <main className="guide-page">
      <a className="skip-link" href="#guide-content">Skip to main content</a>
      <header className="guide-nav">
        <Link className="guide-brand" to="/">A18 Pro <span>Independent guide</span></Link>
        <nav aria-label="Main navigation">
          <Link to="/discover">Product details</Link>
          <a href="#sources">Sources</a>
        </nav>
      </header>

      <div className="guide-content" id="guide-content" tabIndex="-1">
        <section className="guide-hero" aria-labelledby="guide-title">
          <p className="guide-eyebrow">A practical, independent guide</p>
          <h1 id="guide-title">Choose what works for you.</h1>
          <p>
            Compare phones by your needs, budget and accessibility preferences.
            No single device is right for everyone.
          </p>
          <div className="guide-audience">
            <span>For first-time buyers</span>
            <span>For people comparing devices</span>
            <span>For accessibility needs</span>
          </div>
          <p className="guide-independence">
            This is an independent project, not an official Apple website.
            Product visuals are illustrative; use linked sources for verified details.
          </p>
        </section>

        <nav className="guide-index" aria-label="In this guide">
          <a href="#buying">Buying checklist</a>
          <a href="#accessibility">Accessibility</a>
          <a href="#repair">Repair and reuse</a>
          <a href="#feedback">Privacy and feedback</a>
        </nav>

        <section className="guide-section" id="buying" aria-labelledby="buying-title">
          <p className="guide-eyebrow">01 / Before you buy</p>
          <h2 id="buying-title">Start with your everyday needs.</h2>
          <ol className="guide-checklist">
            <li>
              <strong>Write down what matters.</strong>
              <span>Consider screen size, battery, camera, storage, durability and the tasks you do most.</span>
            </li>
            <li>
              <strong>Set a total budget.</strong>
              <span>Include the device, service plan, accessories and likely repair costs. Prices and availability change by region and date.</span>
            </li>
            <li>
              <strong>Compare current models.</strong>
              <span>Use current manufacturer specifications and compare only the features that matter to you. More expensive does not always mean a better fit.</span>
            </li>
            <li>
              <strong>Check the seller and support.</strong>
              <span>Before paying, confirm the seller, warranty, return policy and where you can get service.</span>
            </li>
            <li>
              <strong>Consider keeping your current device.</strong>
              <span>A repair, battery service or secure hand-me-down may meet your needs without buying a new phone.</span>
            </li>
          </ol>
          <a
            className="guide-source-link"
            href="https://www.apple.com/in/iphone/compare/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Compare current iPhone models at Apple
          </a>
        </section>

        <section className="guide-section" id="accessibility" aria-labelledby="accessibility-title">
          <p className="guide-eyebrow">02 / Accessibility</p>
          <h2 id="accessibility-title">Choose features you can use comfortably.</h2>
          <ul className="guide-bullet-list">
            <li>Think about the tasks you want help with, such as reading the screen, hearing audio or using touch controls.</li>
            <li>Try relevant built-in accessibility features on a device before buying when possible.</li>
            <li>Ask whether a feature is available for your device, language and region; availability can vary.</li>
            <li>Use a trusted accessibility resource or specialist for advice tailored to your needs.</li>
          </ul>
          <a
            className="guide-source-link"
            href="https://www.apple.com/in/accessibility/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore Apple accessibility features
          </a>
        </section>

        <section className="guide-section" id="repair" aria-labelledby="repair-title">
          <p className="guide-eyebrow">03 / Repair, reuse and recycling</p>
          <h2 id="repair-title">Keep devices useful and handle them safely.</h2>
          <ul className="guide-bullet-list">
            <li>Check repair options and get an estimate before deciding to replace a device.</li>
            <li>If passing a phone on, back it up, transfer what you need, then follow the manufacturer’s steps to remove personal information.</li>
            <li>Use an official or locally authorized reuse and recycling option; do not put electronics in ordinary household waste.</li>
          </ul>
          <div className="guide-inline-links">
            <a href="https://support.apple.com/en-in/iphone/repair" target="_blank" rel="noopener noreferrer">
              Check repair and service options
            </a>
            <a href="https://www.apple.com/in/reuse-recycle/" target="_blank" rel="noopener noreferrer">
              Check reuse and recycling options
            </a>
            <a href="https://support.apple.com/en-in/109511" target="_blank" rel="noopener noreferrer">
              Prepare a phone before handing it over
            </a>
          </div>
        </section>

        <section className="guide-section guide-section--trust" aria-labelledby="trust-title">
          <p className="guide-eyebrow">04 / Trust and transparency</p>
          <h2 id="trust-title">Check the source, not just the showcase.</h2>
          <p>
            Specifications on the product page are linked to Apple’s published
            technical information. Illustrations are not photographs or proof
            of a device’s actual appearance. Check the source for the latest
            details before making a purchase.
          </p>
        </section>

        <section className="guide-section" id="privacy" aria-labelledby="privacy-title">
          <p className="guide-eyebrow">05 / Privacy</p>
          <h2 id="privacy-title">Your choices stay yours.</h2>
          <p>
            This guide does not require an account or ask for personal details.
            The optional feedback form opens Google Forms; responses go to the
            form owner through Google and are not stored by this website. The
            form currently has no email question. Avoid including personal or
            sensitive information. Google’s privacy practices apply to form
            responses.
          </p>
        </section>

        <section
          className="guide-section guide-section--feedback"
          id="feedback"
          aria-labelledby="feedback-title"
        >
          <p className="guide-eyebrow">06 / Help improve the guide</p>
          <h2 id="feedback-title">Try it with a few people.</h2>
          <p>After someone tries the guide, you can discuss:</p>
          <ul className="guide-bullet-list">
            <li>What helped you make a decision?</li>
            <li>What was hard to understand or use?</li>
            <li>What information or accessibility support was missing?</li>
          </ul>
          <p className="guide-feedback-note">
            Want to send feedback? The form is optional; this site does not
            collect or store your answers.
          </p>
          <a
            className="guide-source-link"
            href={feedbackFormUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open the feedback form (Google Forms)
          </a>
        </section>

        <section className="guide-section guide-sources" id="sources" aria-labelledby="sources-title">
          <p className="guide-eyebrow">References</p>
          <h2 id="sources-title">Sources to check.</h2>
          <ul>
            {officialSources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="guide-checked-date">
            Apple reference pages checked <time dateTime={productReference.checkedOn}>
              {productReference.checkedLabel}
            </time>. Specifications and support options may change.
          </p>
        </section>
      </div>

      <footer className="guide-footer">
        <span>Independent educational guide · No device sales or payment collection here</span>
        <Link to="/">Back to home</Link>
      </footer>
    </main>
  )
}

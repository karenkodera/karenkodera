import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import CaseStudySection from '../components/CaseStudySection';
import { get_case_study_for_path } from '../data/caseStudies';
import { useCaseStudyScrollSpy } from '../hooks/useCaseStudyScrollSpy';
import './Thesis.css';

function IphoneMock({ src, alt, caption }) {
  return (
    <div className="thesis-iphone-gray-box one-ad-phone-box">
      <figure className="thesis-figure thesis-iphone-figure">
        <div className="thesis-iphone-device-wrap">
          <div className="thesis-iphone-screen">
            <img src={src} alt={alt} className="one-ad-phone-screen" />
          </div>
          <img className="thesis-iphone-frame" src="/hsafsa/iphone-16-pro-frame.png" alt="" role="presentation" />
        </div>
        {caption ? (
          <div className="thesis-iphone-video-bottom">
            <figcaption className="thesis-iphone-video-subtitle">{caption}</figcaption>
          </div>
        ) : null}
      </figure>
    </div>
  );
}

const ONE_AD_NAV = [
  { label: 'Context', id: 'weekly-ad' },
  { label: 'Shoppable Ad', id: 'shoppable' },
  { label: 'Problem', id: 'friction' },
  { label: 'Research', id: 'research' },
  { label: 'One Ad', id: 'one-ad' },
  { label: 'Rewards Ryan', id: 'ryan' },
  { label: 'Devices', id: 'devices' },
  { label: 'Future', id: 'future' },
  { label: 'Why it matters', id: 'impact' },
];

const OneAd = ({ setCursorVariant }) => {
  const { activeSectionId, scrollToSection } = useCaseStudyScrollSpy(
    ONE_AD_NAV.map((s) => s.id)
  );

  const handleMouseEnter = () => setCursorVariant?.('hover');
  const handleMouseLeave = () => setCursorVariant?.('default');

  return (
    <div className="thesis-page">
      <div className="thesis-nav-wrap">
        <nav className="thesis-nav" aria-label="Case study sections">
          <ul className="thesis-nav-list">
            {ONE_AD_NAV.map(({ label, id }) => (
              <li key={id} className="thesis-nav-item">
                <button
                  type="button"
                  className={`thesis-nav-link${activeSectionId === id ? ' thesis-nav-link-active' : ''}`}
                  onClick={() => scrollToSection(id)}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="thesis-main">
        <article className="thesis-article thesis-article-one-ad">
          <motion.section
            className="thesis-hero"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="thesis-section-label thesis-hero-title">Kroger</h1>
            <p className="thesis-tagline">
              One Ad brings the print weekly circular and the shoppable ad into a single savings experience.
            </p>
            <div className="thesis-hero-image-wrap">
              <figure className="thesis-figure thesis-figure-gray-box one-ad-hero-figure">
                <img
                  src="/one-ad/web.jpg"
                  alt="Kroger Weekly Ad on web, with the circular on the left and shoppable offers on the right"
                  className="thesis-image"
                />
              </figure>
            </div>
            <div className="thesis-hero-meta-row">
              <div className="thesis-background-col">
                <span className="thesis-section-label">SUMMARY</span>
                <p className="thesis-summary">
                  On Kroger&apos;s Weekly Ad team, we designed One Ad so customers can discover deals the way they always have, then act on them in the same place. It is one destination, one source of truth, and one journey from the circular to the cart.
                </p>
              </div>
              <div className="thesis-meta-box">
                <dl className="thesis-meta">
                  <div>
                    <dt>Team</dt>
                    <dd>Jessica Wheeler, Tiff Dupler, Karen Kodera</dd>
                  </div>
                  <div>
                    <dt>Timing</dt>
                    <dd>Q3 2026</dd>
                  </div>
                </dl>
              </div>
            </div>
          </motion.section>

          <CaseStudySection
            id="weekly-ad"
            label="CONTEXT"
            heading="The Weekly Ad has long been how customers find Kroger’s best deals."
            body="It communicates value, helps people plan meals and budgets, and is a savings destination they come back to every week. It is one of Kroger’s most recognizable touchpoints because it lives both on paper and online."
            body2="As shopping moved online, customers started expecting the ad to do more than show the deals. They wanted to go from discovering a savings to acting on it."
            images={[
              {
                src: '/one-ad/print-ad.jpg',
                alt: 'A page of the Kroger print weekly ad, with featured deals, a 3-day sale, and weekly digital deals',
                caption: 'The print weekly circular',
                grayBox: true,
              },
            ]}
          />

          <CaseStudySection
            id="shoppable"
            label="THE DIGITAL SHOPPABLE"
            heading="Five years ago, Kroger added a shoppable ad for digital shopping."
            body="Customers could browse promotions, add items to their cart, and connect the week’s deals directly to a purchase. The print ad stayed, because people were used to its browsing experience and visual style. Each one served a different need."
            images={[
              {
                src: '/one-ad/shoppable.jpg',
                alt: 'Shoppable weekly ad on a phone, with a featured steak deal and a Shop Deal button',
                caption: 'The shoppable ad',
                grayBox: true,
              },
            ]}
          />

          <CaseStudySection
            id="friction"
            label="PROBLEM"
            heading="Two ads, with the same promotions, created a fragmented savings journey."
            body="Customers had to move between a print-style circular and a separate digital deal list. That split made the savings experience harder to trust, especially when what they saw online was not what they found in the store."
            quote="When you go to the store, sometimes they don't have something that's online. Like it might be a manager special or something."
            quoteAttribution="Kroger Weekly Ad research"
            images={[
              {
                src: '/one-ad/two-experiences.jpg',
                alt: 'Two phone screens: the print-style weekly circular and the weekly digital deals list',
                caption: 'The print-style circular and the digital deals list',
                grayBox: true,
              },
            ]}
          />

          <CaseStudySection
            id="research"
            label="RESEARCH"
            heading="Competitors were already connecting discovery and action."
            body="Across grocery and retail, weekly ads were moving toward one shopping experience instead of a circular in one place and a list of deals in another."
            images={[
              {
                src: '/one-ad/competitive.jpg',
                alt: 'Weekly ad screens from Target, Walgreens, Albertsons, Aldi, Hy-Vee, Food Lion, and Publix',
                caption: 'How other retailers present the weekly ad',
                grayBox: true,
              },
            ]}
          />

          <CaseStudySection
            label="WHAT CUSTOMERS STILL WANT"
            heading="People still love the feeling of the print ad."
            body="Research showed that customers want to see many deals at once, in a visually rich layout, with the familiar sense of flipping through a weekly circular."
            quote="Growing up with my grandma, I was looking at the weekly ad for groceries. Looking at the online version of the print is still nostalgia for me without looking at the whole paper thing."
            quoteAttribution="Kroger Weekly Ad research"
          />

          <CaseStudySection
            id="one-ad"
            label="ONE AD"
            heading="Combine the richness of print with the convenience of shoppable."
            body="One Ad is one place for savings, one source of truth, and one customer journey. For Kroger, it also cuts the time and operational effort of creating and maintaining two ad experiences."
            list={[
              'Fast. Customers move quickly from discovering a deal to adding it to cart.',
              'For you. People can engage with savings their way, including the ads for their store.',
              'Friendly. It feels familiar, approachable, and easy to flip through.',
              'Affordable. Deals, coupons, and promotions sit together so the value is obvious.',
              'Fresh. The imagery inspires seasonal products, meal ideas, and new items.',
            ]}
            afterBody={
              <IphoneMock
                src="/one-ad/screens/weekly.jpg"
                alt="One Ad on iPhone: the weekly circular above a shoppable list of offers with Shop Deal buttons"
                caption="The circular and the shoppable offers in one screen"
              />
            }
          />

          <motion.section
            id="ryan"
            className="thesis-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
          >
            <span className="thesis-section-label">REWARDS RYAN</span>
            <h2 className="thesis-section-heading">A home cook planning the week around the best deals.</h2>
            <p className="thesis-section-body">
              Ryan wants to save as much as he can while planning the household shop. He looks for rewards points, the best weekly deals, and new savings, and he wants to feel confident he is getting the value without spending the evening building a list.
            </p>
            <p className="thesis-section-body">
              On Sunday night he opens the Kroger app, goes to Save, and taps into the Weekly Ad. The local store&apos;s deals are already highlighted. If that store has more than one ad, he opens the ad selector and switches.
            </p>
            <div className="one-ad-phones">
              <IphoneMock
                src="/one-ad/screens/save.jpg"
                alt="Save tab in the Kroger app, with a Weekly Ad card and this week's deals"
                caption="He starts from Save."
              />
              <IphoneMock
                src="/one-ad/screens/weekly.jpg"
                alt="Weekly Ad open on a phone, showing the circular and shoppable offers"
                caption="The ad feels like the circular he knows."
              />
              <IphoneMock
                src="/one-ad/screens/selector.jpg"
                alt="Ad selector open over the weekly ad, listing Weekly Ad, Adult Beverage, and Weekly Ad Preview"
                caption="He can switch ads for his store."
              />
            </div>
            <p className="thesis-section-body">
              He scrolls the pages, sees a seasonal deal on pork half loin, and decides on a pork roast. He also clips a cherry coupon from Weekly Digital Deals to buy later. Because the deals, coupons, and the circular are together, he can plan the trip and then move through the store quickly.
            </p>
          </motion.section>

          <motion.section
            id="devices"
            className="thesis-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
          >
            <span className="thesis-section-label">ACROSS DEVICES</span>
            <h2 className="thesis-section-heading">The same ad, whether he is on the couch or in the store.</h2>
            <p className="thesis-section-body">
              If Ryan plans next week from his laptop, he gets the same circular, the same offers, and the same actions. The experience also holds on Android and iPad.
            </p>
            <figure className="thesis-figure thesis-figure-gray-box one-ad-web">
              <img
                src="/one-ad/web.jpg"
                alt="Weekly Ad on kroger.com, circular on the left and a shoppable offer list on the right"
                className="thesis-image"
              />
              <figcaption className="thesis-figcaption">Web</figcaption>
            </figure>
            <div className="one-ad-device-pair">
              <figure className="thesis-figure thesis-figure-gray-box one-ad-android-figure">
                <img
                  src="/one-ad/android.jpg"
                  alt="One Ad on an Android phone, with the weekly circular and Shop Deal offers"
                  className="thesis-image"
                />
                <figcaption className="thesis-figcaption">Android</figcaption>
              </figure>
              <figure className="thesis-figure thesis-figure-gray-box">
                <img
                  src="/one-ad/ipad.jpg"
                  alt="One Ad on iPad, with the circular beside the shoppable offer list"
                  className="thesis-image"
                />
                <figcaption className="thesis-figcaption">iPad</figcaption>
              </figure>
            </div>
          </motion.section>

          <CaseStudySection
            id="future"
            label="FUTURE STATE"
            heading="An ad grid that keeps the circular and lets people scan every page."
            body="The next step keeps the phone experience and lays the rest of the circular out beside it, so customers can see the pages of the ad at a glance and still shop the deals."
            images={[
              {
                src: '/one-ad/future-grid.jpg',
                alt: 'Future ad grid: a phone showing the weekly ad beside a row of circular pages',
                grayBox: true,
              },
            ]}
          />

          <CaseStudySection
            id="impact"
            label="WHY IT MATTERS"
            heading="One familiar place to find the deals and shop them."
            twoColumns={[
              {
                title: 'For customers',
                items: [
                  'Less complexity',
                  'More confidence in the deals',
                  'One destination for discovering and shopping savings',
                ],
              },
              {
                title: 'For the business',
                items: [
                  'Less operational complexity',
                  'The engagement of the current ads, kept in one experience',
                  'A simpler way to maintain the weekly ad',
                ],
              },
            ]}
            body="One Ad keeps the familiarity customers love, the functionality they expect, and the simplicity they deserve."
          />
        </article>

        <footer className="thesis-case-nav" aria-label="Other case studies">
          <div className="footer-content thesis-case-nav-inner">
            <Link
              to="/dsg"
              className="thesis-case-nav-link thesis-case-nav-prev"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div className="thesis-case-nav-content">
                <span className="thesis-case-nav-arrow" aria-hidden>←</span>
                <span className="thesis-case-nav-label">Previous case study</span>
              </div>
              {get_case_study_for_path('/dsg') && (
                <span className="thesis-case-nav-meta-subtitle">{get_case_study_for_path('/dsg').subtitle}</span>
              )}
            </Link>
            <Link
              to="/hsa-fsa"
              className="thesis-case-nav-link thesis-case-nav-next"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div className="thesis-case-nav-content">
                <span className="thesis-case-nav-label">Next case study</span>
                <span className="thesis-case-nav-arrow" aria-hidden>→</span>
              </div>
              {get_case_study_for_path('/hsa-fsa') && (
                <span className="thesis-case-nav-meta-subtitle">{get_case_study_for_path('/hsa-fsa').subtitle}</span>
              )}
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default OneAd;

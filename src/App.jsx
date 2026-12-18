import { useState } from 'react'
import AppStyle from './App.module.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faLocationDot,
  faPhone,
  faEnvelope,
  faClock,
} from '@fortawesome/free-solid-svg-icons'
import { faFacebook, faTelegram } from '@fortawesome/free-brands-svg-icons'

function App() {
  const [toggled, setToggled] = useState(false)
  const [language, setLanguage] = useState('EN')

  const isEnglish = language === 'EN'

  const handleLanguageToggle = () => {
    setToggled((current) => !current)
    setLanguage((current) => (current === 'EN' ? 'አማ' : 'EN'))
  }

  const navItems = [
    { label: isEnglish ? 'Home' : 'መነሻ', href: '#home' },
    { label: isEnglish ? 'About Us' : 'ስለ እኛ', href: '#about' },
    { label: isEnglish ? 'What We Do' : 'ሥራዎቻችን', href: '#whatWeDo' },
    { label: isEnglish ? 'Services' : 'አገልግሎቶች', href: '#services' },
    { label: isEnglish ? 'Resources' : 'መርጃዎች', href: '#resources' },
    { label: isEnglish ? 'Get Involved' : 'ይሳተፉ', href: '#getInvolved' },
    { label: isEnglish ? 'Contact' : 'አግኙን', href: '#contacts' },
  ]

  const workItems = [
    {
      id: 'biblicalPeacebuilding',
      title: isEnglish
        ? 'Biblical Peace-building and Reconciliation'
        : 'መጽሐፍ ቅዱሳዊ የሰላም ግንባታ እና እርቀ-ሰላም',
    },
    {
      id: 'leadershipDevelopment',
      title: isEnglish ? 'Leadership Development' : 'የመሪነት እድገት',
    },
    {
      id: 'conflictTransformation',
      title: isEnglish
        ? 'Conflict Transformation Training'
        : 'የግጭት ለውጥ ሥልጠና',
    },
    {
      id: 'communityDialogue',
      title: isEnglish
        ? 'Interfaith & Community Dialogue'
        : 'የሃይማኖት እና የማኅበረሰብ ውይይት',
    },
    {
      id: 'traumaHealing',
      title: isEnglish
        ? 'Trauma Healing & Restorative Support'
        : 'የአሰቃቂ ሁኔታ ፈውስ እና መልሶ ማቋቋም ድጋፍ',
    },
    {
      id: 'peaceEducation',
      title: isEnglish
        ? 'Peace Education (churches, schools, communities)'
        : 'የሰላም ትምህርት (ቤተ ክርስቲያናት፣ ትምህርት ቤቶች፣ ማኅበረሰቦች)',
    },
  ]

  const serviceItems = [
    { id: 'training', title: isEnglish ? 'Training' : 'ሥልጠና' },
    { id: 'workshops', title: isEnglish ? 'Workshops' : 'ወርክሾፖች' },
    { id: 'research', title: isEnglish ? 'Research' : 'ምርምር' },
  ]

  const resourceItems = [
    {
      id: 'bibleStudies',
      title: isEnglish
        ? 'Bible Studies on Peace & Shalom'
        : 'በሰላም እና በሻሎም ላይ የመጽሐፍ ቅዱስ ጥናቶች',
    },
    {
      id: 'sermons',
      title: isEnglish ? 'Sermon Series / Teachings' : 'የስብከት ተከታታይ / ትምህርቶች',
    },
    {
      id: 'publications',
      title: isEnglish ? 'Research & Publications' : 'ምርምር እና ሕትመቶች',
    },
    {
      id: 'testimonies',
      title: isEnglish
        ? 'Stories & Testimonies of Reconciliation'
        : 'የእርቀ-ሰላም ታሪኮች እና ምስክርነቶች',
    },
  ]

  const involvementItems = [
    { id: 'prayerSupport', title: isEnglish ? 'Prayer Support' : 'የጸሎት ድጋፍ' },
    { id: 'volunteer', title: isEnglish ? 'Volunteer / Serve' : 'በፈቃደኝነት አገልግሉ' },
    {
      id: 'partner',
      title: isEnglish
        ? 'Partner with Us (Churches, NGOs, institutions)'
        : 'ከእኛ ጋር ይተባበሩ (ቤተ ክርስቲያናት፣ መንግሥታዊ ያልሆኑ ድርጅቶች፣ ተቋማት)',
    },
    {
      id: 'donate',
      title: isEnglish ? 'Donate / Support the Mission' : 'ይለግሱ / ተልእኮውን ይደግፉ',
    },
    {
      id: 'requestWorkshop',
      title: isEnglish
        ? 'Request a Workshop or Mediation'
        : 'ወርክሾፕ ወይም ሽምግልና ይጠይቁ',
    },
  ]

  return (
    <div className={AppStyle.root}>
      <header className={AppStyle.header}>
        <div className={AppStyle.title}>
          <h1>New Vision</h1>
          <h1>Ministry Ethiopia</h1>
        </div>

        <nav className={AppStyle.headerNav} aria-label="Main navigation">
          {navItems.map((item) => (
            <div className={AppStyle.navItem} key={item.href}>
              <a className={AppStyle.navLink} href={item.href}>
                {item.label}
              </a>
            </div>
          ))}
        </nav>

        <div className={AppStyle.languageToggle}>
          <button
            type="button"
            className={`${AppStyle.toggleButton} ${toggled ? AppStyle.toggled : ''}`}
            onClick={handleLanguageToggle}
            aria-label={isEnglish ? 'Switch language to Amharic' : 'Switch language to English'}
          >
            <span className={AppStyle.thumb}>{language}</span>
          </button>
        </div>
      </header>

      <main>
        <section id="home" className={AppStyle.hero}>
          <div className={AppStyle.heroContent}>
            <p>{isEnglish ? 'Ethiopia shall soon' : 'ኢትዮጵያ እጆችዋን'}</p>
            <p>{isEnglish ? 'stretch out her hands' : 'ወደ እግዚአብሔር'}</p>
            <p className={AppStyle.heroLastLine}>{isEnglish ? 'to God.' : 'ትዘረጋለች።'}</p>
            <p className={AppStyle.scripture}>{isEnglish ? 'Psalms 68:31' : 'መዝሙር 68:31'}</p>
          </div>
        </section>

        <section className={AppStyle.homeIntro}>
          <h2>{isEnglish ? 'Biblical Peace-building' : 'መጽሐፍ ቅዱሳዊ የሰላም ግንባታ'}</h2>
          <p>
            {isEnglish
              ? 'Biblical Peace-building is the process of promoting peace with God, restoring relationships among people, addressing conflicts through biblical principles, and building peaceful and reconciled communities through the teachings and love of Jesus Christ.'
              : 'መጽሐፍ ቅዱሳዊ የሰላም ግንባታ ከእግዚአብሔር ጋር ሰላምን ማስፋፋት፣ በሰዎች መካከል ግንኙነቶችን መመለስ፣ ግጭቶችን በመጽሐፍ ቅዱሳዊ መርሆች መፍታት እና በኢየሱስ ክርስቶስ ትምህርትና ፍቅር ሰላማዊ እና የተስተካከሉ ማኅበረሰቦችን የመገንባት ሂደት ነው።'}
          </p>
          <h3>{isEnglish ? 'Reconciliation' : 'እርቅ'}</h3>
          <p>
            {isEnglish
              ? 'Reconciliation is the process of restoring peaceful relationships between individuals, groups, or communities after conflict, disagreement, or separation.'
              : 'እርቅ ከግጭት፣ ከአለመግባባት ወይም ከመለያየት በኋላ በግለሰቦች፣ በቡድኖች ወይም በማኅበረሰቦች መካከል ሰላማዊ ግንኙነቶችን የመመለስ ሂደት ነው።'}
          </p>
          <div className={AppStyle.ctaGroup}>
            <a className={AppStyle.ctaButton} href="#biblicalPeacebuilding">
              {isEnglish ? 'Peace with God' : 'ሰላም ከእግዚአብሔር ጋር'}
            </a>
            <a className={AppStyle.ctaButton} href="#communityDialogue">
              {isEnglish ? 'Peace with Others' : 'ሰላም ከሰዎች ጋር'}
            </a>
            <a className={AppStyle.ctaButton} href="#leadershipDevelopment">
              {isEnglish
                ? 'Peace for Community & Leadership Development'
                : 'ሰላም ለማኅበረሰብ እና ለመሪነት እድገት'}
            </a>
          </div>
        </section>

        <section id="about" className={AppStyle.aboutIntro}>
          <h2>{isEnglish ? 'About Us' : 'ስለ እኛ'}</h2>
          <p>
            {isEnglish
              ? 'New Vision Ministry Ethiopia is committed to biblical peace-building, Christlike love, and leadership development in Northern Ethiopia.'
              : 'ኒው ቪዥን ሚኒስትሪ ኢትዮጵያ በሰሜን ኢትዮጵያ ለመጽሐፍ ቅዱሳዊ የሰላም ግንባታ፣ ክርስቶስን የመሰለ ፍቅር እና የመሪነት እድገት ቁርጠኛ ነው።'}
          </p>
        </section>

        <section id="mission" className={AppStyle.mission}>
          <div className={AppStyle.missionHeader}>
            <img className={AppStyle.logo} src="/missionLogo.png" alt="" />
            <h2 id={AppStyle.missionHeaderTitle}>{isEnglish ? 'Our Mission' : 'ተልእኮአችን'}</h2>
          </div>
          <p>
            {isEnglish
              ? 'To transform Northern Ethiopia community through biblical peace building and demonstrating Christlike love by developing leaders.'
              : 'የሰሜን ኢትዮጵያን ማህበረሰብ በመጽሐፍ ቅዱሳዊ የሰላም ግንባታ እና ክርስቶስን የመሰለ ፍቅርን በማሳየት መሪዎችን በማፍራት መለወጥ።'}
          </p>
        </section>

        <section id="vision" className={AppStyle.vision}>
          <div className={AppStyle.visionHeader}>
            <img className={AppStyle.logo} src="/visionLogo.png" alt="" />
            <h2 id={AppStyle.visionHeaderTitle}>{isEnglish ? 'Our Vision' : 'ራእያችን'}</h2>
          </div>
          <p>
            {isEnglish
              ? 'To see transformed community in Northern Ethiopia through biblical peace building, love, and leadership development.'
              : 'በሰሜን ኢትዮጵያ የተለወጠ ማህበረሰብን በመጽሐፍ ቅዱሳዊ የሰላም ግንባታ፣ በፍቅር እና በመሪነት እድገት ማየት።'}
          </p>
        </section>

        <section id="objectives" className={AppStyle.objectives}>
          <div className={AppStyle.objectivesHeader}>
            <img className={AppStyle.logo} src="/objectivesTitleLogo.png" alt="" />
            <h2 id={AppStyle.objectivesHeaderTitle}>
              {isEnglish ? 'Our Objectives' : 'ዓላማዎቻችን'}
            </h2>
          </div>

          {[
            {
              en: 'To lead people in Northern Ethiopia to reconciliation with God through Jesus Christ by promoting Gospel outreach, evangelism, and discipleship.',
              am: 'በሰሜን ኢትዮጵያ ያሉ ሰዎችን ወንጌልን በማስፋፋት፣ በወንጌላዊነት እና በደቀ መዝሙርነት በኢየሱስ ክርስቶስ ከእግዚአብሔር ጋር ወደ እርቀ-ሰላም መምራት።',
            },
            {
              en: 'To promote biblical peacebuilding, forgiveness, dialogue, and reconciliation among individuals, churches, and communities in Northern Ethiopia.',
              am: 'በሰሜን ኢትዮጵያ በግለሰቦች፣ በአብያተ ክርስቲያናት እና በማኅበረሰቦች መካከል መጽሐፍ ቅዱሳዊ የሰላም ግንባታን፣ ይቅርታን፣ ውይይትን እና እርቀ-ሰላምን ማስፋፋት።',
            },
            {
              en: 'To demonstrate Christlike love through compassionate service, mutual respect, and collaborative initiatives that strengthen relationships and community well-being.',
              am: 'ክርስቶስን የመሰለ ፍቅርን በርኅራኄ አገልግሎት፣ በጋራ መከባበር እና ግንኙነቶችን እና የማኅበረሰብን ደህንነት በሚያጠናክሩ የትብብር ተነሳሽነቶች ማሳየት።',
            },
            {
              en: 'To equip and mentor emerging church and community leaders in biblical peacebuilding, servant leadership, and reconciliation to foster lasting transformation in Northern Ethiopia.',
              am: 'በሰሜን ኢትዮጵያ ዘላቂ ለውጥን ለማምጣት በመጽሐፍ ቅዱሳዊ የሰላም ግንባታ፣ በአገልጋይነት አመራር እና በእርቀ-ሰላም የሚያድጉ የቤተ ክርስቲያን እና የማኅበረሰብ መሪዎችን ማሠልጠን እና ማማከር።',
            },
          ].map((objective, index) => (
            <div className={AppStyle.objective} key={index}>
              <img className={AppStyle.logo} src="/blackCheckMark.png" alt="" />
              <p>{isEnglish ? objective.en : objective.am}</p>
            </div>
          ))}
        </section>

        <section id="coreValues" className={AppStyle.coreValues}>
          <h2 id={AppStyle.coreValuesHeader}>
            {isEnglish ? 'Our Core Values' : 'እሴቶቻችን'}
          </h2>
          <div className={AppStyle.upperGridCoreValues}>
            <div className={AppStyle.value}>
              <img className={AppStyle.valueIcon} src="/peaceWithGod.png" alt="" />
              <h3 className={AppStyle.valueTitle}>
                {isEnglish ? 'Peace with God' : 'ሰላም ከእግዚአብሔር ጋር'}
              </h3>
              <p className={AppStyle.valueBody}>
                {isEnglish
                  ? 'We believe reconciliation with God through Jesus Christ is the foundation of true and lasting peace.'
                  : 'በኢየሱስ ክርስቶስ ከእግዚአብሔር ጋር የሚደረግ እርቀ-ሰላም የእውነተኛና ዘላቂ ሰላም መሠረት ነው ብለን እናምናለን።'}
              </p>
            </div>
            <div className={AppStyle.value}>
              <img className={AppStyle.valueIcon} src="/peaceWithAll.png" alt="" />
              <h3 className={AppStyle.valueTitle}>
                {isEnglish ? 'Peace with Others' : 'ሰላም ከሰዎች ጋር'}
              </h3>
              <p className={AppStyle.valueBody}>
                {isEnglish
                  ? 'We promote forgiveness, reconciliation, and peaceful relationships among individuals and communities.'
                  : 'በግለሰቦች እና በማኅበረሰቦች መካከል ይቅርታን፣ እርቀ-ሰላምን እና ሰላማዊ ግንኙነቶችን እናበረታታለን።'}
              </p>
            </div>
            <div className={AppStyle.value}>
              <img className={AppStyle.valueIcon} src="/love.png" alt="" />
              <h3 className={AppStyle.valueTitle}>{isEnglish ? 'Love' : 'ፍቅር'}</h3>
              <p className={AppStyle.valueBody}>
                {isEnglish
                  ? 'We demonstrate the love of Jesus through compassion, humility, service, and respect for others.'
                  : 'የኢየሱስን ፍቅር በርኅራኄ፣ በትህትና፣ በአገልግሎት እና ሌሎችን በማክበር እናሳያለን።'}
              </p>
            </div>
            <div className={AppStyle.value}>
              <img className={AppStyle.valueIcon} src="/leadership.png" alt="" />
              <h3 className={AppStyle.valueTitle}>
                {isEnglish ? 'Leadership Development' : 'የመሪነት እድገት'}
              </h3>
              <p className={AppStyle.valueBody}>
                {isEnglish
                  ? 'We equip and mentor emerging leaders to serve faithfully and transform churches and communities.'
                  : 'በታማኝነት እንዲያገለግሉ እና አብያተ ክርስቲያናትንና ማኅበረሰቦችን እንዲለውጡ የሚያድጉ መሪዎችን እናሠለጥናለን፣ እናማክራለን።'}
              </p>
            </div>
          </div>
        </section>

        <section id="whatWeDo" className={AppStyle.contentSection}>
          <h2>{isEnglish ? 'What We Do / Our Work' : 'ሥራዎቻችን'}</h2>
          <div className={AppStyle.contentGrid}>
            {workItems.map((item) => (
              <article className={AppStyle.contentCard} id={item.id} key={item.id}>
                <h3>{item.title}</h3>
              </article>
            ))}
          </div>
        </section>

        <section id="services" className={`${AppStyle.contentSection} ${AppStyle.blueSection}`}>
          <h2>{isEnglish ? 'Services' : 'አገልግሎቶች'}</h2>
          <div className={AppStyle.contentGrid}>
            {serviceItems.map((item) => (
              <article className={AppStyle.contentCard} id={item.id} key={item.id}>
                <h3>{item.title}</h3>
              </article>
            ))}
          </div>
        </section>

        <section id="resources" className={AppStyle.contentSection}>
          <h2>{isEnglish ? 'Resources' : 'መርጃዎች'}</h2>
          <div className={AppStyle.contentGrid}>
            {resourceItems.map((item) => (
              <article className={AppStyle.contentCard} id={item.id} key={item.id}>
                <h3>{item.title}</h3>
              </article>
            ))}
          </div>
        </section>

        <section id="getInvolved" className={`${AppStyle.contentSection} ${AppStyle.blueSection}`}>
          <h2>{isEnglish ? 'Get Involved' : 'ይሳተፉ'}</h2>
          <div className={AppStyle.contentGrid}>
            {involvementItems.map((item) => (
              <article className={AppStyle.contentCard} id={item.id} key={item.id}>
                <h3>{item.title}</h3>
              </article>
            ))}
          </div>
        </section>

        <section id="contacts" className={AppStyle.contactContainer}>
          <div className={AppStyle.contact}>
            <h2>{isEnglish ? 'Contact Us' : 'አግኙን'}</h2>
            <div className={AppStyle.contactBody}>
              <div className={AppStyle.left}>
                <div className={AppStyle.contactInfo}>
                  <FontAwesomeIcon icon={faClock} className={AppStyle.invisibleIcon} />
                  <p>Abebe Mokyalew — {isEnglish ? 'Director' : 'ዳይሬክተር'}</p>
                </div>
                <div className={AppStyle.contactInfo}>
                  <FontAwesomeIcon icon={faPhone} />
                  <p>+251 982 691 992 (Bahir Dar)</p>
                </div>
                <div className={AppStyle.contactInfo}>
                  <FontAwesomeIcon icon={faPhone} />
                  <p>+251 920 345 655 (Addis Ababa)</p>
                </div>
                <div className={AppStyle.contactInfo}>
                  <FontAwesomeIcon icon={faEnvelope} />
                  <a href="mailto:newvisionem2026@gmail.com">newvisionem2026@gmail.com</a>
                </div>
              </div>

              <div className={AppStyle.right}>
                <div className={AppStyle.contactInfo}>
                  <FontAwesomeIcon icon={faTelegram} />
                  <a href="https://t.me/+nI0zDekvRvE5MjE0" target="_blank" rel="noreferrer">
                    Telegram
                  </a>
                </div>
                <div className={AppStyle.contactInfo}>
                  <FontAwesomeIcon icon={faFacebook} />
                  <a href="https://www.facebook.com/share/1Dj8QFPQJv/" target="_blank" rel="noreferrer">
                    Facebook
                  </a>
                </div>
                <div className={AppStyle.contactInfo}>
                  <FontAwesomeIcon icon={faLocationDot} />
                  <p>
                    {isEnglish
                      ? 'Bahir Dar and Addis Ababa, Ethiopia'
                      : 'ባሕር ዳር እና አዲስ አበባ፣ ኢትዮጵያ'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
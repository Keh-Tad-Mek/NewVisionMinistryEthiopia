import { useState } from 'react'
import AppStyle from './App.module.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faLocationDot,
  faPhone,
  faEnvelope,
  faClock,
} from '@fortawesome/free-solid-svg-icons'
import { faFacebook, faTelegram, faWhatsapp } from '@fortawesome/free-brands-svg-icons'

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
    { label: isEnglish ? 'News & Events' : 'ዜና እና ክንውኖች', href: '#newsAndEvents' },
    { label: isEnglish ? 'Get Involved' : 'ይሳተፉ', href: '#getInvolved' },
    { label: isEnglish ? 'Contact' : 'አግኙን', href: '#contacts' },
  ]

  const workItems = [
    {
      id: 'biblicalPeacebuilding',
      image: '/peaceWithAll.png',
      title: isEnglish ? 'Biblical Peacebuilding' : 'መጽሐፍ ቅዱሳዊ የሰላም ግንባታ',
    },
    {
      id: 'reconciliation',
      image: '/peacefulCommunication.png',
      title: isEnglish ? 'Reconciliation' : 'እርቀ-ሰላም',
    },
    {
      id: 'leadershipDevelopment',
      image: '/leadership.png',
      title: isEnglish ? 'Emerging Leadership Development' : 'የሚያድጉ መሪዎችን ማፍራት',
    },
    {
      id: 'gospelTransformation',
      image: '/love.png',
      title: isEnglish ? 'Gospel Transformation' : 'የወንጌል ለውጥ',
    },
    {
      id: 'peaceMovements',
      image: '/permanentPeace.png',
      title: isEnglish ? 'Peace Movements' : 'የሰላም እንቅስቃሴዎች',
    },
  ]

  const serviceItems = [
    { id: 'training', image: '', title: isEnglish ? 'Trainings' : 'ሥልጠናዎች' },
    { id: 'workshops', image: '', title: isEnglish ? 'Workshops' : 'ወርክሾፖች' },
    {
      id: 'researchSeminars',
      image: '',
      title: isEnglish ? 'Researches & Seminars' : 'ምርምር እና ሴሚናሮች',
    },
  ]

  const resourceItems = [
    {
      id: 'researchesPublications',
      image: '',
      title: isEnglish ? 'Researches & Publications' : 'ምርምር እና ሕትመቶች',
    },
    {
      id: 'booksMagazines',
      image: '',
      title: isEnglish
        ? 'Books, Magazines & Impact Stories'
        : 'መጻሕፍት፣ መጽሔቶች እና የተጽዕኖ ታሪኮች',
    },
    {
      id: 'goodPractices',
      image: '',
      title: isEnglish ? 'Good Practices & Experiences' : 'ጥሩ ልምዶች እና ልምዶች',
    },
  ]

  const newsItems = [
    { id: 'news', image: '', title: isEnglish ? 'News' : 'ዜናዎች' },
    { id: 'events', image: '', title: isEnglish ? 'Events' : 'ክንውኖች' },
    { id: 'stories', image: '', title: isEnglish ? 'Stories' : 'ታሪኮች' },
    {
      id: 'ministryNews',
      image: '',
      title: isEnglish ? 'Ministry News' : 'የሚኒስትሪው ዜና',
    },
  ]

  const involvementItems = [
    { id: 'prayer', image: '', title: isEnglish ? 'Prayer' : 'ጸሎት' },
    {
      id: 'voluntaryServices',
      image: '',
      title: isEnglish ? 'Voluntary Services' : 'በፈቃደኝነት አገልግሎት',
    },
    { id: 'partnership', image: '', title: isEnglish ? 'Partnership' : 'ትብብር' },
    { id: 'donations', image: '', title: isEnglish ? 'Donations' : 'ልግስናዎች' },
  ]

  return (
    <div className={AppStyle.root}>
      <header className={AppStyle.header}>
        <div className={AppStyle.title}>
          <div className={AppStyle.logoContainer}>
            <img className={AppStyle.logo} src="/newvisionlogo.png" alt="" />
          </div>
          <h1>New Vision</h1>
          <h1>Ethiopia Ministry</h1>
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

        <section id="welcome" className={AppStyle.homeIntro}>
          <h2>{isEnglish ? 'Welcome' : 'እንኳን ደህና መጡ'}</h2>
          <p>
            {isEnglish
              ? 'Welcome to New Vision Ethiopia Ministry, a Christ-centered ministry committed to promoting biblical peacebuilding, reconciliation, emerging leadership development, gospel transformation, and sustainable peace movements in Northern Ethiopia.'
              : 'ወደ ኒው ቪዥን ኢትዮጵያ ሚኒስትሪ እንኳን በደህና መጡ። ይህ በክርስቶስ የተመሠረተ ሚኒስትሪ በሰሜን ኢትዮጵያ መጽሐፍ ቅዱሳዊ የሰላም ግንባታን፣ እርቀ-ሰላምን፣ የሚያድጉ መሪዎችን ማፍራትን፣ የወንጌል ለውጥን እና ዘላቂ የሰላም እንቅስቃሴዎችን ለማስፋፋት ቁርጠኛ ነው።'}
          </p>
          <p>
            {isEnglish
              ? 'We believe that lasting peace begins with peace with God, grows through peace with everyone, and becomes visible in peaceful, reconciled, empowered, and holistically transformed communities. Through biblical teachings, leadership development, research, community engagement, and practical peacebuilding initiatives, we seek to equip churches and communities to become agents of peace and transformation. Together, let us build a future that will be characterized by love, reconciliation, justice, hope, and peaceful communities.'
              : 'ዘላቂ ሰላም ከእግዚአብሔር ጋር በሰላም ይጀምራል፣ በሁሉም ሰዎች ጋር በሰላም ያድጋል፣ እና በሰላማዊ፣ በተስተካከሉ፣ በተቻኮሉ እና በሁለንተናዊ በተለወጡ ማኅበረሰቦች ይታያል ብለን እናምናለን። በመጽሐፍ ቅዱስ ትምህርቶች፣ በመሪነት እድገት፣ በምርምር፣ በማኅበረሰብ ተሳትፎ እና በተግባራዊ የሰላም ግንባታ ተነሳሽነቶች አብያተ ክርስቲያናትንና ማኅበረሰቦችን የሰላምና የለውጥ ወኪሎች ለማድረግ እንጥራለን። አብረን በፍቅር፣ በእርቀ-ሰላም፣ በፍትሕ፣ በተስፋ እና በሰላማዊ ማኅበረሰቦች የሚታወቅ የወደፊት ዕድል እንገንባ።'}
          </p>
          <p>
            {isEnglish
              ? 'Welcome and join us in building peaceful communities in Northern Ethiopia and beyond!'
              : 'በሰሜን ኢትዮጵያ እና ከዚያም በላይ ሰላማዊ ማኅበረሰቦችን በመገንባት እንኳን ደህና መጡ እና ይተባበሩን!'}
          </p>
        </section>

        <section className={AppStyle.sloganSection}>
          <p className={AppStyle.slogan}>
            {isEnglish
              ? 'Peace with God | Peace with everyone | Peaceful communities!'
              : 'ሰላም ከእግዚአብሔር ጋር | ሰላም ከሁሉም ሰዎች ጋር | ሰላማዊ ማኅበረሰቦች!'}
          </p>
        </section>

        <section className={AppStyle.homeIntro}
          style={{
            backgroundColor: 'var(--deep-blue)',
          }}
        >
          <h2
            style={{
              color: 'var(--white)',
            }}
          >{isEnglish ? 'Biblical Peace-building' : 'መጽሐፍ ቅዱሳዊ የሰላም ግንባታ'}</h2>
          <p
            style={{
              color: 'var(--white)',
            }}>
            {isEnglish
              ? 'Biblical Peace-building is the process of promoting peace with God, restoring relationships among people, addressing conflicts through biblical principles, and building peaceful and reconciled communities through the teachings and love of Jesus Christ.'
              : 'መጽሐፍ ቅዱሳዊ የሰላም ግንባታ ከእግዚአብሔር ጋር ሰላምን ማስፋፋት፣ በሰዎች መካከል ግንኙነቶችን መመለስ፣ ግጭቶችን በመጽሐፍ ቅዱሳዊ መርሆች መፍታት እና በኢየሱስ ክርስቶስ ትምህርትና ፍቅር ሰላማዊ እና የተስተካከሉ ማኅበረሰቦችን የመገንባት ሂደት ነው።'}
          </p>
          <h2 style={{ marginTop: '2rem', marginBottom: '1rem', color: 'var(--white)' }}>
            {isEnglish ? 'Reconciliation' : 'እርቅ'}
          </h2>
          <p
            style={{
              color: 'var(--white)',
            }}
          >
            {isEnglish
              ? 'Reconciliation is the process of restoring peaceful relationships between individuals, groups, or communities after conflict, disagreement, or separation.'
              : 'እርቅ ከግጭት፣ ከአለመግባባት ወይም ከመለያየት በኋላ በግለሰቦች፣ በቡድኖች ወይም በማኅበረሰቦች መካከል ሰላማዊ ግንኙነቶችን የመመለስ ሂደት ነው።'}
          </p>
        </section>

        <section id="about" className={AppStyle.aboutIntro}>
          <h2>{isEnglish ? 'About Us' : 'ስለ እኛ'}</h2>
          <p>
            {isEnglish
              ? 'New Vision Ethiopia Ministry is committed to biblical peace-building, Christlike love, and leadership development in Northern Ethiopia.'
              : 'ኒው ቪዥን ኢትዮጵያ ሚኒስትሪ በሰሜን ኢትዮጵያ ለመጽሐፍ ቅዱሳዊ የሰላም ግንባታ፣ ክርስቶስን የመሰለ ፍቅር እና የመሪነት እድገት ቁርጠኛ ነው።'}
          </p>

          <h3 className={AppStyle.subHeading}
            style={{color: 'var(--deep-blue)'}}
          >{isEnglish ? 'History' : 'ታሪክ'}</h3>
          <p>
            {isEnglish
              ? "New Vision Ethiopia Ministry was established in 2026 in Bahir Dar, Ethiopia, and officially registered under the Council of Ethiopian Gospel Believers' Churches (CEGBC), Registration No. 05764. The Ministry exists to promote biblical peacebuilding, reconciliation, gospel transformation, peace movements and Christian leadership development in Northern Ethiopia."
              : 'ኒው ቪዥን ኢትዮጵያ ሚኒስትሪ በ2026 በባሕር ዳር፣ ኢትዮጵያ ተመሠረተ እና በኢትዮጵያ ወንጌላዊ አማኞች አብያተ ክርስቲያናት ምክር ቤት (CEGBC) በምዝገባ ቁጥር 05764 በይፋ ተመዝግቧል። ሚኒስትሪው በሰሜን ኢትዮጵያ መጽሐፍ ቅዱሳዊ የሰላም ግንባታን፣ እርቀ-ሰላምን፣ የወንጌል ለውጥን፣ የሰላም እንቅስቃሴዎችን እና የክርስቲያን መሪነት እድገትን ለማስፋፋት ይገኛል።'}
          </p>
          <p>
            {isEnglish
              ? 'The Ministry seeks to equip emerging leaders, and faith-based organizations to become agents of peace and transformation. Building on its initial experience of 50 trained church leaders at Bahir Dar, the Ministry is committed to expanding its work across Amhara, Tigray, and Afar Regions through biblical peacebuilding, reconciliation, Gospel transformation, leadership development, and peace movements.'
              : 'ሚኒስትሪው የሚያድጉ መሪዎችን እና በእምነት ላይ የተመሠረቱ ድርጅቶችን የሰላምና የለውጥ ወኪሎች ለማድረግ ይጥራል። በባሕር ዳር 50 የቤተ ክርስቲያን መሪዎችን በማሠልጠን ባገኘው የመጀመሪያ ልምድ ላይ ተመሥርቶ ሚኒስትሪው በአማራ፣ በትግራይ እና በአፋር ክልሎች በመጽሐፍ ቅዱሳዊ የሰላም ግንባታ፣ በእርቀ-ሰላም፣ በወንጌል ለውጥ፣ በመሪነት እድገት እና በሰላም እንቅስቃሴዎች ሥራውን ለማስፋፋት ቁርጠኛ ነው።'}
          </p>
          <p>
            {isEnglish
              ? "Guided by Christ's teachings and the vision of transformed, peaceful, reconciled, empowered, and holistically developed communities, New Vision Ethiopia Ministry works toward a future where peace with God leads to peace with everyone and peaceful communities."
              : 'በክርስቶስ ትምህርቶች እና በተለወጡ፣ በሰላማዊ፣ በተስተካከሉ፣ በተቻኮሉ እና በሁለንተናዊ በተለወጡ ማኅበረሰቦች ራእይ የሚመራው ኒው ቪዥን ኢትዮጵያ ሚኒስትሪ ከእግዚአብሔር ጋር ያለው ሰላም ወደ ሁሉም ሰዎች ሰላም እና ወደ ሰላማዊ ማኅበረሰቦች የሚመራበትን የወደፊት ዕድል ይጥራል።'}
          </p>

          <h3 className={AppStyle.subHeading}
            style={{color: 'var(--deep-blue)'}}
          >{isEnglish ? 'Leadership' : 'መሪነት'}</h3>
          <p>
            {isEnglish
              ? "New Vision Ethiopia Ministry is governed through a structured and accountable leadership system that promotes biblical principles, transparency, integrity, participation, and responsible stewardship. The Ministry's leadership structure consists of a General Assembly, a Board of Directors, Director, and an external auditor. The General Assembly provides the highest level of organizational oversight, while the Board of Directors provides strategic direction, policy guidance, and governance oversight to ensure that the Ministry remains faithful to its vision, mission, and core values."
              : 'ኒው ቪዥን ኢትዮጵያ ሚኒስትሪ መጽሐፍ ቅዱሳዊ መርሆችን፣ ግልጽነትን፣ ታማኝነትን፣ ተሳትፎን እና ኃላፊነት የተሞላበት አስተዳደርን በሚያበረታታ በተዋቀረ እና ተጠያቂ በሆነ የመሪነት ሥርዓት ይመራል። የሚኒስትሪው የመሪነት አወቃቀር ጠቅላላ ጉባኤን፣ የዳይሬክተሮች ቦርድን፣ ዳይሬክተርን እና የውጭ ኦዲተርን ያካትታል። ጠቅላላ ጉባኤው ከፍተኛውን የድርጅት ቁጥጥር ይሰጣል፣ የዳይሬክተሮች ቦርድ ግን ሚኒስትሪው ለራእዩ፣ ለተልእኮው እና ለእሴቶቹ ታማኝ ሆኖ እንዲቀጥል ስትራቴጂካዊ አቅጣጫ፣ የፖሊሲ መመሪያ እና የአስተዳደር ቁጥጥር ይሰጣል።'}
          </p>
          <p>
            {isEnglish
              ? 'The Director is responsible for the overall leadership and day-to-day management of the Ministry, including implementing approved strategies, coordinating programs, managing resources, developing partnerships, and representing the organization. The external auditor supports financial accountability and transparency through independent financial review. Through this framework, New Vision Ethiopia Ministry seeks to maintain effective leadership, sound management, institutional integrity, and sustainable development.'
              : 'ዳይሬክተሩ የሚኒስትሪውን አጠቃላይ መሪነት እና የዕለት ተዕለት አስተዳደር ኃላፊነት ይወጣል፤ ይህም የተፈቀዱ ስትራቴጂዎችን መተግበር፣ ፕሮግራሞችን ማስተባበር፣ ሀብቶችን ማስተዳደር፣ አጋርነቶችን ማዳበር እና ድርጅቱን መወከል ያካትታል። የውጭ ኦዲተሩ በገለልተኛ የፋይናንስ ግምገማ የፋይናንስ ተጠያቂነትንና ግልጽነትን ይደግፋል። በዚህ ማዕቀፍ ኒው ቪዥን ኢትዮጵያ ሚኒስትሪ ውጤታማ መሪነትን፣ ጤናማ አስተዳደርን፣ የተቋም ታማኝነትን እና ዘላቂ ልማትን ለመጠበቅ ይጥራል።'}
          </p>
        </section>

        <section id="mission" className={AppStyle.mission}>
          <div className={AppStyle.missionHeader}>
            <img className={AppStyle.logo} src="/missionLogo.png" alt="" />
            <h2 id={AppStyle.missionHeaderTitle}>{isEnglish ? 'Our Mission' : 'ተልእኮአችን'}</h2>
          </div>
          <p>
            {isEnglish
              ? 'Transforming communities through biblical peacebuilding, reconciliation, leadership development, and gospel transformation, and peace movements.'
              : 'ማኅበረሰቦችን በመጽሐፍ ቅዱሳዊ የሰላም ግንባታ፣ በእርቀ-ሰላም፣ በመሪነት እድገት፣ በወንጌል ለውጥ እና በሰላም እንቅስቃሴዎች መለወጥ።'}
          </p>
        </section>

        <section id="vision" className={AppStyle.vision}>
          <div className={AppStyle.visionHeader}>
            <img className={AppStyle.logo} src="/visionLogo.png" alt="" />
            <h2 id={AppStyle.visionHeaderTitle}>{isEnglish ? 'Our Vision' : 'ራእያችን'}</h2>
          </div>
          <p>
            {isEnglish
              ? 'To see peaceful, reconciled, empowered, and holistically transformed communities in Northern Ethiopia.'
              : 'በሰሜን ኢትዮጵያ ሰላማዊ፣ የተስተካከሉ፣ የተቻኮሉ እና ሁለንተናዊ በተለወጡ ማኅበረሰቦችን ማየት።'}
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
              en: 'To lead people in Northern Ethiopia to be reconciled with God through Jesus Christ by promoting Gospel outreach, evangelism, and discipleship.',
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
                  ? 'We believe that genuine and lasting peace begins with reconciliation through Jesus Christ.'
                  : 'እውነተኛና ዘላቂ ሰላም በኢየሱስ ክርስቶስ በኩል በሚደረግ እርቀ-ሰላም ይጀምራል ብለን እናምናለን።'}
              </p>
            </div>
            <div className={AppStyle.value}>
              <img className={AppStyle.valueIcon} src="/peaceWithAll.png" alt="" />
              <h3 className={AppStyle.valueTitle}>
                {isEnglish ? 'Peace with Everyone' : 'ሰላም ከሁሉም ሰዎች ጋር'}
              </h3>
              <p className={AppStyle.valueBody}>
                {isEnglish
                  ? 'We promote love, forgiveness, mutual respect, reconciliation, and peaceful relationships among all people.'
                  : 'በሁሉም ሰዎች መካከል ፍቅርን፣ ይቅርታን፣ የጋራ መከባበርን፣ እርቀ-ሰላምን እና ሰላማዊ ግንኙነቶችን እናበረታታለን።'}
              </p>
            </div>
            <div className={AppStyle.value}>
              <img className={AppStyle.valueIcon} src="/love.png" alt="" />
              <h3 className={AppStyle.valueTitle}>{isEnglish ? 'Love' : 'ፍቅር'}</h3>
              <p className={AppStyle.valueBody}>
                {isEnglish
                  ? 'We demonstrate the unconditional love of Jesus Christ through our relationships and actions.'
                  : 'የኢየሱስ ክርስቶስን ቅድመ ሁኔታ የሌለውን ፍቅር በግንኙነቶቻችንና በተግባሮቻችን እናሳያለን።'}
              </p>
            </div>
            <div className={AppStyle.value}>
              <img className={AppStyle.valueIcon} src="/leadership.png" alt="" />
              <h3 className={AppStyle.valueTitle}>{isEnglish ? 'Service' : 'አገልግሎት'}</h3>
              <p className={AppStyle.valueBody}>
                {isEnglish
                  ? 'We serve God and humanity with compassion, integrity, and commitment to the common good.'
                  : 'እግዚአብሔርንና ሰውን በርኅራኄ፣ በታማኝነት እና ለጋራ ጥቅም በመወሰን እናገለግላለን።'}
              </p>
            </div>
          </div>
        </section>

        <section id="whatWeDo" className={AppStyle.contentSection}>
          <h2>{isEnglish ? 'What We Do / Our Work' : 'ሥራዎቻችን'}</h2>
          <div className={AppStyle.contentGrid}>
            {workItems.map((item) => (
              <article className={AppStyle.contentCard} id={item.id} key={item.id}>
                {item.image && (
                  <img className={AppStyle.cardIcon} src={item.image} alt="" />
                )}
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
                {item.image && (
                  <img className={AppStyle.cardIcon} src={item.image} alt="" />
                )}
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
                {item.image && (
                  <img className={AppStyle.cardIcon} src={item.image} alt="" />
                )}
                <h3>{item.title}</h3>
              </article>
            ))}
          </div>
        </section>

        <section id="newsAndEvents" className={`${AppStyle.contentSection} ${AppStyle.blueSection}`}>
          <h2>{isEnglish ? 'News & Events' : 'ዜና እና ክንውኖች'}</h2>
          <div className={AppStyle.contentGrid}>
            {newsItems.map((item) => (
              <article className={AppStyle.contentCard} id={item.id} key={item.id}>
                {item.image && (
                  <img className={AppStyle.cardIcon} src={item.image} alt="" />
                )}
                <h3>{item.title}</h3>
              </article>
            ))}
          </div>
        </section>

        <section id="getInvolved" className={`${AppStyle.contentSection} ${AppStyle.whiteSection}`}>
          <h2>{isEnglish ? 'Get Involved' : 'ይሳተፉ'}</h2>
          <div className={AppStyle.contentGrid}>
            {involvementItems.map((item) => (
              <article className={AppStyle.contentCard} id={item.id} key={item.id}>
                {item.image && (
                  <img className={AppStyle.cardIcon} src={item.image} alt="" />
                )}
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
                  <p>+251 996 811 996 (Bahir Dar)</p>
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
                  <FontAwesomeIcon icon={faFacebook} />
                  <a href="https://www.facebook.com/share/1Dj8QFPQJv/" target="_blank" rel="noreferrer">
                    New Vision Ethiopia Ministry
                  </a>
                </div>
                <div className={AppStyle.contactInfo}>
                  <FontAwesomeIcon icon={faTelegram} />
                  <a href="https://t.me/+nI0zDekvRvE5MjE0" target="_blank" rel="noreferrer">
                    New Vision Ethiopia Ministry
                  </a>
                </div>
                <div className={AppStyle.contactInfo}>
                  <FontAwesomeIcon icon={faWhatsapp} />
                  <p>New Vision Ethiopia Ministry</p>
                </div>
                <div className={AppStyle.contactInfo}>
                  <FontAwesomeIcon icon={faLocationDot} />
                  <p>
                    {isEnglish
                      ? 'Bahir Dar & Addis Ababa, Ethiopia'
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
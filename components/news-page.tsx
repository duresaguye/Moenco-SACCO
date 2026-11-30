'use client'

import Link from 'next/link'
import { ArrowRight, BookOpen, Download, Smartphone } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { useLanguage } from '@/components/language-context'
import { SAVINGS_RULES } from '@/lib/sacco-config'

const content = {
  en: {
    eyebrow: 'NEWS & UPDATES', title: 'News from your cooperative.', intro: 'Official updates, useful member resources and answers to common questions—all in one place.',
    newsEyebrow: 'LATEST FROM MOENCO SACCO', newsTitle: 'Updates will appear here.', newsText: 'There are no official announcements published on this site yet. Check back for confirmed news from Moenco SACCO.',
    resourcesEyebrow: 'MEMBER RESOURCES', resourcesTitle: 'Useful information, as it becomes available.', resourcesText: 'Official forms, downloads and mobile app information will be added once Moenco SACCO confirms the right materials and links.', resourceCards: [
      ['Membership guidelines', 'Review eligibility and the current membership request process.', 'guide'],
      ['Downloads', 'Official forms and documents will be listed here after confirmation.', 'download'],
      ['Mobile app', 'An Android member app is confirmed and in development. It is not yet available to download; an iOS app and USSD balance checks are planned for later phases.', 'mobile'],
    ], faqTitle: 'Common questions', faq: [
      ['Who is Moenco SACCO for?', 'The cooperative is established to serve eligible Moenco employees, according to its membership rules.'],
      ['How do payroll savings work?', `Non-management employees save ${SAVINGS_RULES.nonManagement.minPercent}–${SAVINGS_RULES.nonManagement.maxPercent}% of salary; management employees set an initial amount that increases ${SAVINGS_RULES.management.annualIncreasePercent}% every January. Interest accrues monthly as simple interest on the principal.`],
      ['Where can I find current loan terms?', 'Normal, Material and Holiday loan amounts, interest and service charges are confirmed on the Savings & Loans page, along with each product’s eligibility and request window.'],
    ], pending: 'Official details to be confirmed', legalPrivacy: 'The official privacy policy will be published here when approved by Moenco SACCO.', legalTerms: 'The official terms and conditions will be published here when approved by Moenco SACCO.'
  },
  am: {
    eyebrow: 'ዜናና ወቅታዊ መረጃ', title: 'ከማኅበርዎ የሚመጡ ዜናዎች።', intro: 'ይፋዊ ማሳሰቢያዎች፣ ጠቃሚ የአባላት መረጃዎችና ለተደጋጋሚ ጥያቄዎች መልሶች።',
    newsEyebrow: 'የቅርብ ጊዜ ከሞኤንኮ ሳኮ', newsTitle: 'ወቅታዊ መረጃዎች እዚህ ይቀርባሉ።', newsText: 'በዚህ ድረ-ገጽ ላይ እስካሁን ይፋዊ ማሳሰቢያ አልታተመም። ከሞኤንኮ ሳኮ የተረጋገጡ ዜናዎችን ለማየት ተመልሰው ይጎብኙ።',
    resourcesEyebrow: 'ለአባላት መረጃ', resourcesTitle: 'ጠቃሚ መረጃ፣ ሲገኝ።', resourcesText: 'ይፋዊ ቅጾች፣ ማውረጃዎችና የሞባይል መተግበሪያ መረጃ ሞኤንኮ ሳኮ ትክክለኛ ማጣቀሻዎቹን ካረጋገጠ በኋላ ይቀርባሉ።', resourceCards: [
      ['የአባልነት መመሪያ', 'ብቁነትንና የአሁኑን የአባልነት ጥያቄ ሂደት ይመልከቱ።', 'guide'],
      ['ማውረጃዎች', 'ይፋዊ ቅጾችና ሰነዶች ከተረጋገጡ በኋላ እዚህ ይቀርባሉ።', 'download'],
      ['የሞባይል መተግበሪያ', 'የአንድሮይድ የአባላት መተግበሪያ ተረጋግጦ በመሠራት ላይ ነው። ለማውረድ ገና አልተጠናቀቀም፤ የiOS መተግበሪያና በUSSD የቀሪ ሂሳብ መጠየቅ በቀጣይ ምዕራፍ ይታቀዳሉ።', 'mobile'],
    ], faqTitle: 'ተደጋጋሚ ጥያቄዎች', faq: [
      ['ሞኤንኮ ሳኮ ለማን ነው?', 'ማኅበሩ በአባልነት ደንቡ መሠረት ብቁ የሞኤንኮ ሠራተኞችን ለማገልገል ተቋቁሟል።'],
      ['የደመወዝ ቁጠባ እንዴት ይሠራል?', `የአመራር ያልሆኑ ሠራተኞች ከደመወዝ ${SAVINGS_RULES.nonManagement.minPercent}–${SAVINGS_RULES.nonManagement.maxPercent}% ይቆጣባሉ፤ የአመራር ሠራተኞች በየጥር ${SAVINGS_RULES.management.annualIncreasePercent}% የሚጨምር የመጀመሪያ መጠን ያስቀምጣሉ። ወለድ በየወሩ በመነሻ መዋጮው ላይ እንደ ቀላል ወለድ ይታሰባል።`],
      ['የአሁኑን የብድር ውሎች የት እገኛለሁ?', 'የመደበኛ፣ የቁሳቁስና የበዓል ብድር መጠኖች፣ ወለድና የአገልግሎት ክፍያዎች በቁጠባና ብድር ገጽ ላይ ተረጋግጠው ከብቁነትና ከማመልከቻ ጊዜያቸው ጋር ቀርበዋል።'],
    ], pending: 'ይፋዊ መረጃ ይጠበቃል', legalPrivacy: 'ይፋዊ የግላዊነት መመሪያ በሞኤንኮ ሳኮ ከጸደቀ በኋላ እዚህ ይቀርባል።', legalTerms: 'ይፋዊ ውሎችና ሁኔታዎች በሞኤንኮ ሳኮ ከጸደቁ በኋላ እዚህ ይቀርባሉ።'
  }
}

export function NewsPage() {
  const { language } = useLanguage()
  const c = content[language]
  const icons = [<BookOpen key="guide" />, <Download key="download" />, <Smartphone key="mobile" />]
  return <main lang={language}>
    <PageHero eyebrow={c.eyebrow} title={c.title} description={c.intro} image="/moenco-workplace.jpg" alt="Ethiopian colleagues sharing ideas at work" />
    <section className="news-empty section-pad"><div className="news-empty-mark"><BookOpen size={24} /></div><div><p className="eyebrow">{c.newsEyebrow}</p><h2>{c.newsTitle}</h2><p>{c.newsText}</p></div><span className="news-pending">{c.pending}</span></section>
    <section className="news-resources section-pad" id="resources"><div className="section-heading"><div><p className="eyebrow">{c.resourcesEyebrow}</p><h2>{c.resourcesTitle}</h2></div><p>{c.resourcesText}</p></div><div className="news-resource-grid">{c.resourceCards.map(([title, text, icon], i) => <article className="news-resource" id={icon === 'download' ? 'downloads' : icon === 'mobile' ? 'mobile-app' : 'guidelines'} key={title}><span className="news-resource-icon">{icons[i]}</span><h3>{title}</h3><p>{text}</p>{icon === 'guide' && <Link href="/membership#eligibility" className="card-link">{language === 'en' ? 'Membership request' : 'የአባልነት ጥያቄ'}<ArrowRight size={16} /></Link>}</article>)}</div></section>
    <section className="news-faq section-pad" id="faq"><div className="section-heading"><div><p className="eyebrow">MOENCO SACCO</p><h2>{c.faqTitle}</h2></div></div><div className="faq-list">{c.faq.map(([question, answer]) => <article className="faq-item" key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div></section>
    <section className="legal-placeholders section-pad"><article id="privacy"><p className="eyebrow">{language === 'en' ? 'PRIVACY' : 'ግላዊነት'}</p><p>{c.legalPrivacy}</p></article><article id="terms"><p className="eyebrow">{language === 'en' ? 'TERMS' : 'ውሎች'}</p><p>{c.legalTerms}</p></article></section>
  </main>
}

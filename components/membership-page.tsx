'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Check, FileText, ShieldCheck } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { useLanguage } from '@/components/language-context'
import { MembershipInterestForm } from '@/components/preview-forms'
import { BANKING, MEMBERSHIP_FEES, SAVINGS_RULES } from '@/lib/sacco-config'

const content = {
  en: {
    eyebrow: 'MEMBERSHIP REQUEST', title: 'Take the first step toward membership.', intro: 'A clear guide for Moenco employees interested in joining the cooperative. The fees and terms below are confirmed; the official member app for submitting applications is still in development.',
    stepsEyebrow: 'HOW TO GET STARTED', stepsTitle: 'Prepare your membership request.', steps: [
      ['Confirm eligibility', 'Membership is intended for eligible Moenco employees. Confirm the current requirements with the cooperative.'],
      ['Pay the fees and deposit at Zemen Bank', `Pay the ${MEMBERSHIP_FEES.registration.value.toLocaleString()} ETB registration fee, ${MEMBERSHIP_FEES.application.value.toLocaleString()} ETB application fee and at least ${MEMBERSHIP_FEES.minimumShares.value} shares at ${MEMBERSHIP_FEES.pricePerShare.value.toLocaleString()} ETB each to the cooperative’s Zemen Bank account, and keep the deposit slip or transfer receipt.`],
      ['Choose your saving type', `Non-management employees choose ${SAVINGS_RULES.nonManagement.minPercent}%–${SAVINGS_RULES.nonManagement.maxPercent}% of gross salary; management employees set an initial amount of at least ${SAVINGS_RULES.management.minimumInitialAmount.toLocaleString()} ETB. Saving is mandatory for every member.`],
      ['Submit through the official app', 'Once Moenco SACCO’s member app is live, submit your registration and deposit slip there for approval. Until then, use the submission process the cooperative currently provides.'],
    ],
    noticeEyebrow: 'APPLICATION CHANNEL', noticeTitle: 'This page previews the future membership app.', noticeText: 'The form below is a preview of the registration flow planned for Moenco SACCO’s official member app, which is still being built. It is not a live application: it does not send or save personal information.', noticeSub: 'Please do not enter real personal information — submit your registration through the cooperative’s current process until the app is live.',
    checklistTitle: 'Before you apply', checklist: ['Confirm you are eligible as a Moenco employee', 'Choose your branch and saving type in advance', 'Deposit the fees and shares at Zemen Bank and keep the receipt'], savingsTitle: 'Understand savings and loans', savingsText: 'Review the cooperative’s savings approach and loan categories before preparing your request.', savingsLink: 'Savings & loan information', faqTitle: 'Common questions', faq: [
      ['Who can apply?', 'Membership is intended for eligible Moenco employees. The cooperative’s current membership rules determine final eligibility.'],
      ['How much should I contribute?', `Non-management employees choose a fixed percentage of their salary, between ${SAVINGS_RULES.nonManagement.minPercent}% and ${SAVINGS_RULES.nonManagement.maxPercent}%, deducted through payroll. Management employees set an initial amount of at least ${SAVINGS_RULES.management.minimumInitialAmount.toLocaleString()} ETB, increasing by ${SAVINGS_RULES.management.annualIncreasePercent}% every January. Savings earn ${SAVINGS_RULES.monthlyInterestRatePercent}% simple interest every month.`],
      ['What fees apply?', `The registration fee (${MEMBERSHIP_FEES.registration.value.toLocaleString()} ETB), application fee (${MEMBERSHIP_FEES.application.value.toLocaleString()} ETB) and minimum share purchase (${MEMBERSHIP_FEES.minimumShareCapital.value.toLocaleString()} ETB) are confirmed. Annual charity and retirement contributions are ${MEMBERSHIP_FEES.annualCharity.value.toLocaleString()} ETB and ${MEMBERSHIP_FEES.annualRetirement.value.toLocaleString()} ETB, paid at registration.`],
      ['Where do I pay the fees?', `To the cooperative’s Zemen Bank account (${BANKING.accountNumber} – ${BANKING.accountNameEn}). Upload the deposit slip or transfer receipt with your application.`],
    ]
  },
  am: {
    eyebrow: 'የአባልነት ጥያቄ', title: 'ወደ አባልነት የመጀመሪያ እርምጃዎን ይውሰዱ።', intro: 'ማኅበሩን መቀላቀል ለሚፈልጉ የሞኤንኮ ሠራተኞች ግልጽ መመሪያ። ከታች ያሉት ክፍያዎችና ውሎች ተረጋግጠዋል፤ ማመልከቻ የሚቀርብበት ይፋዊ የአባላት መተግበሪያ ግን በሥራ ላይ ነው።',
    stepsEyebrow: 'እንዴት ይጀምሩ?', stepsTitle: 'የአባልነት ጥያቄዎን ያዘጋጁ።', steps: [
      ['ብቁነትዎን ያረጋግጡ', 'አባልነት ለብቁ የሞኤንኮ ሠራተኞች የተዘጋጀ ነው። የአሁኑን መስፈርቶች ከማኅበሩ ያረጋግጡ።'],
      ['ክፍያውን በዘመን ባንክ ያስገቡ', `${MEMBERSHIP_FEES.registration.value.toLocaleString()} ብር የምዝገባ ክፍያ፣ ${MEMBERSHIP_FEES.application.value.toLocaleString()} ብር የማመልከቻ ክፍያና ቢያንስ ${MEMBERSHIP_FEES.minimumShares.value} ድርሻ በ${MEMBERSHIP_FEES.pricePerShare.value.toLocaleString()} ብር ወደ ማኅበሩ የዘመን ባንክ ሂሳብ ያስገቡ፤ የተቀማጭ ደረሰኙን ያስቀምጡ።`],
      ['የቁጠባ አይነትዎን ይምረጡ', `አስተዳደር ያልሆኑ ሠራተኞች ከጠቅላላ ደመወዝ ${SAVINGS_RULES.nonManagement.minPercent}%–${SAVINGS_RULES.nonManagement.maxPercent}% ይመርጣሉ፤ የአስተዳደር ሠራተኞች ቢያንስ ${SAVINGS_RULES.management.minimumInitialAmount.toLocaleString()} ብር የመጀመሪያ መጠን ይወስናሉ። ቁጠባ ለሁሉም አባል ግዴታ ነው።`],
      ['በይፋዊው መተግበሪያ ያስገቡ', 'የሞኤንኮ ሳኮ ይፋዊ የአባላት መተግበሪያ ሲጀመር ምዝገባዎንና የደረሰኝ ፎቶ እዚያ ላይ ያስገቡ። እስከዚያው ማኅበሩ በአሁኑ ጊዜ የሚያቀርበውን መንገድ ይጠቀሙ።'],
    ],
    noticeEyebrow: 'የማመልከቻ መንገድ', noticeTitle: 'ይህ ገጽ የወደፊቱን የአባልነት መተግበሪያ ቅድመ እይታ ያሳያል።', noticeText: 'ከታች ያለው ቅጽ ገና በሥራ ላይ ላለው የሞኤንኮ ሳኮ ይፋዊ የአባላት መተግበሪያ ለታቀደው የምዝገባ ሂደት ቅድመ እይታ ነው። ገና ንቁ ማመልከቻ አይደለም፤ የግል መረጃን አይልክም ወይም አያስቀምጥም።', noticeSub: 'መተግበሪያው ተግባራዊ እስኪሆን ድረስ እውነተኛ የግል መረጃ አያስገቡ፤ ምዝገባዎን በማኅበሩ በአሁኑ ሂደት ያስገቡ።',
    checklistTitle: 'ከማመልከትዎ በፊት', checklist: ['እንደ ሞኤንኮ ሠራተኛ ብቁነትዎን ያረጋግጡ', 'ቅርንጫፍዎንና የቁጠባ አይነትዎን አስቀድመው ይምረጡ', 'ክፍያውንና ድርሻውን በዘመን ባንክ አስገብተው ደረሰኙን ያስቀምጡ'], savingsTitle: 'ቁጠባና ብድርን ይረዱ', savingsText: 'ጥያቄዎን ከማዘጋጀትዎ በፊት የማኅበሩን የቁጠባ አሠራርና የብድር አይነቶች ይመልከቱ።', savingsLink: 'የቁጠባና ብድር መረጃ', faqTitle: 'ተደጋጋሚ ጥያቄዎች', faq: [
      ['ማን ማመልከት ይችላል?', 'አባልነት ለብቁ የሞኤንኮ ሠራተኞች የተዘጋጀ ነው። የአሁኑ የማኅበሩ ደንብ ብቁነትን ይወስናል።'],
      ['ምን ያህል መዋጮ ያስፈልጋል?', `የአመራር ያልሆኑ ሠራተኞች ከ${SAVINGS_RULES.nonManagement.minPercent}% እስከ ${SAVINGS_RULES.nonManagement.maxPercent}% ከጠቅላላ ደመወዛቸው በደመወዝ ቅናሽ ይቆጥባሉ። የአመራር ሠራተኞች ቢያንስ ${SAVINGS_RULES.management.minimumInitialAmount.toLocaleString()} ብር የመጀመሪያ መጠን ይመርጣሉ፤ በየዓመቱ ጥር ወርም በ${SAVINGS_RULES.management.annualIncreasePercent}% ይጨምራል። ቁጠባ በወር ${SAVINGS_RULES.monthlyInterestRatePercent}% ቀላል ወለድ ያገኛል።`],
      ['ምን ክፍያዎች አሉ?', `የምዝገባ ክፍያ (${MEMBERSHIP_FEES.registration.value.toLocaleString()} ብር)፣ የማመልከቻ ክፍያ (${MEMBERSHIP_FEES.application.value.toLocaleString()} ብር) እና ዝቅተኛው የድርሻ ግዢ (${MEMBERSHIP_FEES.minimumShareCapital.value.toLocaleString()} ብር) ተረጋግጠዋል። ዓመታዊ የበጎ አድራጎትና የጡረታ መዋጮዎች ${MEMBERSHIP_FEES.annualCharity.value.toLocaleString()} ብር እና ${MEMBERSHIP_FEES.annualRetirement.value.toLocaleString()} ብር ናቸው፤ በምዝገባ ጊዜ ይከፈላሉ።`],
      ['ክፍያውን የት ነው የምከፍለው?', `ወደ ማኅበሩ የዘመን ባንክ ሂሳብ (${BANKING.accountNumber} – ${BANKING.accountNameAm})። የተቀማጭ ደረሰኙን ከማመልከቻዎ ጋር ያያይዙ።`],
    ]
  }
}

export function MembershipPage() {
  const { language } = useLanguage()
  const reducedMotion = useReducedMotion()
  const c = content[language]
  return <main lang={language}>
    <PageHero eyebrow={c.eyebrow} title={c.title} description={c.intro} image="/moenco-workplace.jpg" alt="Moenco colleagues working together in an Ethiopian office" />
    <section className="membership-request section-pad" id="eligibility"><div className="membership-request-heading"><p className="eyebrow">{c.stepsEyebrow}</p><h2>{c.stepsTitle}</h2></div><div className="request-steps">{c.steps.map(([title, text], i) => <motion.article className="request-step" key={title} initial={reducedMotion ? false : { opacity: 0, y: 10 }} whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={reducedMotion ? { duration: 0 } : { duration: 0.4, delay: i * 0.08, ease: 'easeOut' }}><span className="request-count">0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div><motion.span className="request-check" initial={reducedMotion ? false : { scale: 0.7, opacity: 0.5 }} whileInView={reducedMotion ? undefined : { scale: 1, opacity: 1 }} viewport={{ once: true }} transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 250, damping: 20, delay: i * 0.08 + 0.1 }}><Check size={18} /></motion.span></motion.article>)}</div><MembershipInterestForm language={language} /><div className="request-callout" id="request-channel"><div className="request-callout-icon"><ShieldCheck size={22} /></div><div><p className="eyebrow">{c.noticeEyebrow}</p><h3>{c.noticeTitle}</h3><p>{c.noticeText}</p><p className="request-subnote"><FileText size={15} />{c.noticeSub}</p></div></div></section>
    <section className="membership-checklist section-pad"><div className="checklist-card"><p className="eyebrow">{c.checklistTitle}</p>{c.checklist.map((item) => <p className="checklist-item" key={item}><Check size={16} />{item}</p>)}<div className="membership-costs"><p className="costs-heading">{language === 'en' ? 'Known membership costs' : 'የታወቁ የአባልነት ወጪዎች'}</p><div><span>{language === 'en' ? 'Registration fee' : 'የምዝገባ ክፍያ'}</span><b>{MEMBERSHIP_FEES.registration.value.toLocaleString()} ETB</b></div><div><span>{language === 'en' ? `Minimum share purchase (${MEMBERSHIP_FEES.minimumShares.value} shares)` : `ዝቅተኛ የድርሻ ግዢ (${MEMBERSHIP_FEES.minimumShares.value} ድርሻ)`}</span><b>{MEMBERSHIP_FEES.minimumShareCapital.value.toLocaleString()} ETB</b></div><div><span>{language === 'en' ? 'Application fee' : 'የማመልከቻ ክፍያ'}</span><b>{MEMBERSHIP_FEES.application.value.toLocaleString()} ETB</b></div><div><span>{language === 'en' ? 'Annual charity contribution' : 'ዓመታዊ የበጎ አድራጎት መዋጮ'}</span><b>{MEMBERSHIP_FEES.annualCharity.value.toLocaleString()} ETB</b></div><div><span>{language === 'en' ? 'Annual retirement contribution' : 'ዓመታዊ የጡረታ መዋጮ'}</span><b>{MEMBERSHIP_FEES.annualRetirement.value.toLocaleString()} ETB</b></div><p className="costs-note">{language === 'en' ? `Paid to the cooperative’s Zemen Bank account ${BANKING.accountNumber} (${BANKING.accountNameEn}); keep the deposit slip or transfer receipt.` : `ወደ ማኅበሩ የዘመን ባንክ ሂሳብ ${BANKING.accountNumber} (${BANKING.accountNameAm}) ይከፈላል፤ የተቀማጭ ደረሰኙን ያስቀምጡ።`}</p></div></div><div className="checklist-copy"><p className="eyebrow">{c.savingsTitle}</p><h2>{c.savingsTitle}</h2><p>{c.savingsText}</p><Link href="/savings-loans" className="text-link green-link">{c.savingsLink}<ArrowRight size={16} /></Link></div></section>
    <section className="membership-faq section-pad" id="faq"><div className="section-heading"><div><p className="eyebrow">MOENCO SACCO</p><h2>{c.faqTitle}</h2></div></div><div className="faq-list">{c.faq.map(([question, answer]) => <article className="faq-item" key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div></section>
  </main>
}

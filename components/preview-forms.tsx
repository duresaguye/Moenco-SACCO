'use client'

import { useRef, useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Check, Info } from 'lucide-react'
import { BANKING, BRANCHES, MEMBERSHIP_FEES, SALARY_RANGES, SAVINGS_RULES } from '@/lib/sacco-config'

type Language = 'en' | 'am'

type PreviewNoticeProps = {
  language: Language
  submitted: boolean
}

function PreviewNotice({ language, submitted }: PreviewNoticeProps) {
  const text = language === 'en'
    ? 'Preview only: this form does not send or save information. Please do not enter real personal details.'
    : 'የቅድመ እይታ ቅጽ ብቻ ነው፤ መረጃ አይላክም ወይም አይቀመጥም። እባክዎ እውነተኛ የግል መረጃ አያስገቡ።'
  const confirmation = language === 'en'
    ? 'Preview complete. Nothing was sent or saved.'
    : 'ቅድመ እይታው ተጠናቋል። ምንም መረጃ አልተላከም ወይም አልተቀመጠም።'

  return <>
    <p className="preview-form-note" role="note"><Info size={16} aria-hidden="true" />{text}</p>
    {submitted && <p className="preview-form-status" role="status" aria-live="polite">{confirmation}</p>}
  </>
}

export function MembershipInterestForm({ language }: { language: Language }) {
  const [submitted, setSubmitted] = useState(false)
  const [step, setStep] = useState(0)
  const [category, setCategory] = useState<'non-management' | 'management' | ''>('')
  const [branch, setBranch] = useState('')
  const formRef = useRef<HTMLFormElement>(null)
  const isEnglish = language === 'en'

  const salaryRangeLabel = (r: (typeof SALARY_RANGES)[number]) => {
    const min = r.minGross.toLocaleString('en-US')
    const suffix = isEnglish ? 'ETB gross monthly' : 'ብር ወርሃዊ ጥቅል ደመወዝ'
    const rangeWord = isEnglish ? 'Range' : 'ደረጀ'
    return r.maxGross
      ? `${rangeWord} ${r.range} (${min}–${r.maxGross.toLocaleString('en-US')} ${suffix})`
      : `${rangeWord} ${r.range} (${min}+ ${suffix})`
  }

  const stepLabels = isEnglish
    ? ['Employee details', 'Branch & salary range', 'Savings & fees', 'Declaration']
    : ['የሠራተኛ መረጃ', 'ቅርንጫፍና የደመወዝ ደረጀ', 'ቁጠባና ክፍያ', 'ማረጋገጫ']
  const lastStep = stepLabels.length - 1

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }
  const goNext = () => { if (formRef.current?.reportValidity()) setStep((s) => Math.min(s + 1, lastStep)) }
  const goBack = () => setStep((s) => Math.max(s - 1, 0))

  return <section className="preview-form member-preview-form" aria-labelledby="member-form-heading">
    <div className="preview-form-heading">
      <p className="eyebrow">{isEnglish ? 'MEMBERSHIP REQUEST PREVIEW' : 'የአባልነት ጥያቄ ቅድመ እይታ'}</p>
      <h3 id="member-form-heading">{isEnglish ? 'Start your membership request' : 'የአባልነት ጥያቄዎን ይጀምሩ'}</h3>
      <p>{isEnglish ? 'Share the employee, branch and savings details Moenco SACCO’s confirmed registration rules ask for. This is a preview of the official member app, not the app itself.' : 'ሞኤንኮ ሳኮ ባረጋገጣቸው የምዝገባ ህጎች የሚጠየቁ የሠራተኛ፣ የቅርንጫፍና የቁጠባ መረጃዎችን ያስገቡ። ይህ የይፋዊው የአባላት መተግበሪያ ቅድመ እይታ ነው፣ መተግበሪያው ራሱ አይደለም።'}</p>
    </div>
    <PreviewNotice language={language} submitted={submitted} />
    <ol className="form-steps-nav" aria-label={isEnglish ? 'Form steps' : 'የቅጹ ደረጀዎች'}>
      {stepLabels.map((label, i) => <li key={label} className={i === step ? 'form-step active' : i < step ? 'form-step done' : 'form-step'} aria-current={i === step ? 'step' : undefined}>
        <span className="form-step-dot">{i < step ? <Check size={13} /> : i + 1}</span><span className="form-step-label">{label}</span>
      </li>)}
    </ol>
    <form ref={formRef} className="preview-form-fields membership-form-fields" onSubmit={handleSubmit}>
      {step === 0 && <fieldset className="membership-form-group">
        <legend>{isEnglish ? 'Employee details' : 'የሠራተኛ መረጃ'}</legend>
        <div className="membership-form-grid">
          <label className="preview-field">{isEnglish ? 'Full name' : 'ሙሉ ስም'}<input name="name" type="text" autoComplete="name" required /></label>
          <label className="preview-field">{isEnglish ? 'Moenco employee ID' : 'የሞኤንኮ ሠራተኛ መለያ ቁጥር'}<input name="employeeId" type="text" autoComplete="off" required /></label>
          <label className="preview-field">{isEnglish ? 'Job title / position' : 'የሥራ መደብ'}<input name="jobTitle" type="text" autoComplete="organization-title" required /></label>
          <label className="preview-field">{isEnglish ? 'Phone number' : 'ስልክ ቁጥር'}<input name="phone" type="tel" autoComplete="tel" required /></label>
          <label className="preview-field">{isEnglish ? 'Email address (optional)' : 'ኢሜይል አድራሻ (አማራጭ)'}<input name="email" type="email" autoComplete="email" /></label>
        </div>
      </fieldset>}
      {step === 1 && <fieldset className="membership-form-group">
        <legend>{isEnglish ? 'Branch and salary range' : 'ቅርንጫፍና የደመወዝ ደረጀ'}</legend>
        <div className="membership-form-grid">
          <label className="preview-field">{isEnglish ? 'Branch' : 'ቅርንጫፍ'}
            <select name="branch" value={branch} onChange={(e) => setBranch(e.target.value)} required>
              <option value="" disabled>{isEnglish ? 'Select your branch' : 'ቅርንጫፍዎን ይምረጡ'}</option>
              {BRANCHES.map((b) => <option key={b} value={b}>{b}</option>)}
              <option value="other">{isEnglish ? 'Other (not listed)' : 'ሌላ (ካልተዘረዘሩት)'}</option>
            </select>
          </label>
          {branch === 'other' && <label className="preview-field">{isEnglish ? 'Please specify your branch' : 'ቅርንጫፍዎን ይጥቀሱ'}<input name="branchOther" type="text" autoComplete="off" required /></label>}
          <label className="preview-field">{isEnglish ? 'Salary range' : 'የደመወዝ ደረጀ'}
            <select name="salaryRange" defaultValue="" required>
              <option value="" disabled>{isEnglish ? 'Select your salary range' : 'የደመወዝ ደረጀዎን ይምረጡ'}</option>
              {SALARY_RANGES.map((r) => <option key={r.range} value={r.range}>{salaryRangeLabel(r)}</option>)}
            </select>
          </label>
        </div>
      </fieldset>}
      {step === 2 && <fieldset className="membership-form-group">
        <legend>{isEnglish ? 'Savings and fees' : 'ቁጠባና ክፍያ'}</legend>
        <div className="membership-form-grid">
          <label className="preview-field">{isEnglish ? 'Employee category' : 'የሠራተኛ ምድብ'}
            <select name="employeeCategory" value={category} onChange={(e) => setCategory(e.target.value as typeof category)} required>
              <option value="" disabled>{isEnglish ? 'Select your category' : 'ምድብዎን ይምረጡ'}</option>
              <option value="non-management">{isEnglish ? 'Non-management' : 'የአመራር ያልሆነ'}</option>
              <option value="management">{isEnglish ? 'Management' : 'የአመራር'}</option>
            </select>
          </label>
          {category === 'non-management' && <label className="preview-field">{isEnglish ? `Savings percentage (${SAVINGS_RULES.nonManagement.minPercent}–${SAVINGS_RULES.nonManagement.maxPercent}% of salary)` : `የቁጠባ መቶኛ (${SAVINGS_RULES.nonManagement.minPercent}–${SAVINGS_RULES.nonManagement.maxPercent}% ከደመወዝ)`}<input name="savingsPercent" type="number" min={SAVINGS_RULES.nonManagement.minPercent} max={SAVINGS_RULES.nonManagement.maxPercent} required /></label>}
          {category === 'management' && <label className="preview-field">{isEnglish ? `Initial saving amount (minimum ${SAVINGS_RULES.management.minimumInitialAmount.toLocaleString('en-US')} ETB)` : `የመጀመሪያ የቁጠባ መጠን (ዝቅተኛ ${SAVINGS_RULES.management.minimumInitialAmount.toLocaleString('en-US')} ብር)`}<input name="savingsAmount" type="number" min={SAVINGS_RULES.management.minimumInitialAmount} required /></label>}
          <p className="membership-form-help">{isEnglish
            ? `Registration requires a ${MEMBERSHIP_FEES.registration.value.toLocaleString('en-US')} ETB registration fee, a ${MEMBERSHIP_FEES.application.value.toLocaleString('en-US')} ETB application fee and at least ${MEMBERSHIP_FEES.minimumShares.value} shares at ${MEMBERSHIP_FEES.pricePerShare.value.toLocaleString('en-US')} ETB each (minimum ${MEMBERSHIP_FEES.minimumShareCapital.value.toLocaleString('en-US')} ETB share capital). Deposit these amounts at ${BANKING.bankNameEn}, account ${BANKING.accountNumber} (${BANKING.accountNameEn}).`
            : `ምዝገባ ${MEMBERSHIP_FEES.registration.value.toLocaleString('en-US')} ብር የምዝገባ ክፍያ፣ ${MEMBERSHIP_FEES.application.value.toLocaleString('en-US')} ብር የማመልከቻ ክፍያ እና ቢያንስ ${MEMBERSHIP_FEES.minimumShares.value} ድርሻዎች በ${MEMBERSHIP_FEES.pricePerShare.value.toLocaleString('en-US')} ብር (ዝቅተኛ የድርሻ ካፒታል ${MEMBERSHIP_FEES.minimumShareCapital.value.toLocaleString('en-US')} ብር) ያስፈልጋል። እነዚህን መጠኖች በ${BANKING.bankNameAm} ሂሳብ ${BANKING.accountNumber} (${BANKING.accountNameAm}) ያስገቡ።`}</p>
          <label className="preview-checkbox"><input name="depositMade" type="checkbox" required /><span>{isEnglish ? 'I have deposited the required fees and share capital at the account above.' : 'ከላይ በተገለጸው ሂሳብ የሚፈለገውን ክፍያና የድርሻ ካፒታል አስገብቼያለሁ።'}</span></label>
          <label className="preview-field">{isEnglish ? 'Deposit reference / transaction number (optional)' : 'የክፍያ ማጣቀሻ ቁጥር (አማራጭ)'}<input name="depositReference" type="text" autoComplete="off" /></label>
        </div>
      </fieldset>}
      {step === 3 && <>
        <fieldset className="membership-eligibility-group">
          <legend>{isEnglish ? 'Eligibility and declaration' : 'ብቁነትና ማረጋገጫ'}</legend>
          <label className="preview-checkbox"><input name="moencoEmployee" type="checkbox" required /><span>{isEnglish ? 'I am a current Moenco employee.' : 'አሁን የሞኤንኮ ሠራተኛ ነኝ።'}</span></label>
          <label className="preview-checkbox"><input name="agreeBylaws" type="checkbox" required /><span>{isEnglish ? 'I agree to abide by the cooperative’s bylaws and membership rules, and confirm the details above are accurate.' : 'የማኅበሩን መተዳደሪያ ደንብና የአባልነት መመሪያ የማከብር መሆኑን እና ከላይ የሰፈሩት መረጃዎች ትክክለኛ መሆናቸውን አረጋግጣለሁ።'}</span></label>
        </fieldset>
        <label className="preview-field preview-field-wide">{isEnglish ? 'Questions or additional notes (optional)' : 'ጥያቄ ወይም ተጨማሪ ማስታወሻ (አማራጭ)'}<textarea name="message" rows={3} /></label>
      </>}
      <div className="preview-form-actions form-step-actions">
        {step > 0 && <button type="button" className="button button-ghost form-step-back" onClick={goBack}><ArrowLeft size={16} />{isEnglish ? 'Back' : 'ተመለስ'}</button>}
        {step < lastStep && <button type="button" className="button button-primary" onClick={goNext}>{isEnglish ? 'Next' : 'ቀጣይ'}<ArrowRight size={16} /></button>}
        {step === lastStep && <button className="button button-primary" type="submit">{isEnglish ? 'Preview membership details' : 'የአባልነት መረጃውን ይመልከቱ'}<ArrowRight size={16} /></button>}
      </div>
    </form>
  </section>
}

export function ContactForm({ language }: { language: Language }) {
  const [submitted, setSubmitted] = useState(false)
  const isEnglish = language === 'en'
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return <section className="preview-form contact-page-form" aria-labelledby="contact-form-heading">
    <div className="preview-form-heading">
      <p className="eyebrow">{isEnglish ? 'CONTACT' : 'ያግኙን'}</p>
      <h3 id="contact-form-heading">{isEnglish ? 'How can we help?' : 'እንዴት ልንርዳዎት እንችላለን?'}</h3>
      <p>{isEnglish ? 'Use this preview to see how a message form will look.' : 'የመልዕክት ቅጹ እንዴት እንደሚታይ ለማየት ይህን ቅድመ እይታ ይጠቀሙ።'}</p>
    </div>
    <PreviewNotice language={language} submitted={submitted} />
    <form className="preview-form-fields" onSubmit={handleSubmit}>
      <label className="preview-field">{isEnglish ? 'Your name' : 'ስም'}<input name="name" type="text" autoComplete="name" required /></label>
      <label className="preview-field">{isEnglish ? 'Email address' : 'ኢሜይል አድራሻ'}<input name="email" type="email" autoComplete="email" required /></label>
      <label className="preview-field preview-field-wide">{isEnglish ? 'Message' : 'መልዕክት'}<textarea name="message" rows={3} required /></label>
      <div className="preview-form-actions"><button className="button button-accent" type="submit">{isEnglish ? 'Test form preview' : 'የቅድመ እይታ ቅጹን ይሞክሩ'}<ArrowRight size={16} /></button></div>
    </form>
  </section>
}

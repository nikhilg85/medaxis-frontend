import { useEffect, useMemo, useState } from 'react'

const initialJobs = [
  { id: 1, title: 'Junior Resident – General Medicine', org: 'Apollo MedCare Hospitals', city: 'Delhi', salary: '₹55k–70k/mo', tags: ['BLS', 'EMR charting', 'Ward rounds'], match: 82, type: 'Full time', posted: '2 days ago', status: 'Active' },
  { id: 2, title: 'Medical Officer – Emergency', org: 'Fortis Heart Institute', city: 'Gurugram', salary: '₹60k–80k/mo', tags: ['ACLS', 'Triage'], match: 74, type: 'Full time', posted: '1 day ago', status: 'Active' },
  { id: 3, title: 'Duty Doctor – Diagnostics Centre', org: 'Aster Nova Diagnostics', city: 'Noida', salary: '₹45k–55k/mo', tags: ['Report review', 'ECG'], match: 69, type: 'Part time', posted: '3 days ago', status: 'Active' },
  { id: 4, title: 'Senior Registrar – Internal Medicine', org: 'Max Super Speciality', city: 'Delhi', salary: '₹2.4L–3.2L/mo', tags: ['ACLS', 'ICU', 'Teaching'], match: 94, type: 'Full time', posted: 'Today', status: 'Active' },
  { id: 5, title: 'Consultant – General Medicine (OPD)', org: 'Medanta – The Medicity', city: 'Gurugram', salary: '₹3L–4.5L/mo', tags: ['OPD', 'Diabetes', 'EMR'], match: 89, type: 'Full time', posted: '4 days ago', status: 'Active' },
  { id: 6, title: 'Attending Physician – Critical Care', org: 'Fortis Heart Institute', city: 'Gurugram', salary: '₹2.8L–3.6L/mo', tags: ['Ventilator', 'Central line'], match: 85, type: 'Full time', posted: '1 week ago', status: 'Active' },
  { id: 7, title: 'Resident Medical Officer – Internal Medicine', org: 'Apollo MedCare Hospitals', city: 'Delhi', salary: '₹75k–95k/mo', tags: ['Patient assessment', 'Ward rounds', 'BLS'], match: 91, type: 'Full time', posted: 'Today', status: 'Active' },
  { id: 8, title: 'Clinical Fellow – Emergency Care', org: 'Apollo MedCare Hospitals', city: 'Gurugram', salary: '₹65k–85k/mo', tags: ['Emergency care', 'ACLS'], match: 87, type: 'Full time', posted: '2 days ago', status: 'Active' },
  { id: 9, title: 'Staff Nurse – OT', org: 'Apollo MedCare Hospitals', city: 'Delhi', salary: '₹35k–50k/mo', tags: ['Operation theatre', 'Patient care'], match: 83, type: 'Full time', posted: '3 days ago', status: 'Active' },
  { id: 10, title: 'ICU Nurse – Critical Care', org: 'Apollo MedCare Hospitals', city: 'Delhi', salary: '₹40k–58k/mo', tags: ['Critical care', 'ICU'], match: 85, type: 'Full time', posted: '1 day ago', status: 'Active' },
  { id: 11, title: 'Consultant Radiologist – Cross-Sectional', org: 'Apollo MedCare Hospitals', city: 'Noida', salary: '₹2.2L–3L/mo', tags: ['Radiology', 'CT', 'MRI'], match: 90, type: 'Full time', posted: '5 days ago', status: 'Active' },
  { id: 12, title: 'Anesthesia Registrar', org: 'Apollo MedCare Hospitals', city: 'Gurugram', salary: '₹90k–1.2L/mo', tags: ['Anesthesia', 'Critical care'], match: 88, type: 'Full time', posted: '2 weeks ago', status: 'Active' }
]

const candidateNav = [
  ['Overview', '/dashboard', '⌂'], ['Find jobs', '/jobs', '⌕'], ['My applications', '/applications', '▤'],
  ['My profile', '/profile', '◉'], ['Verification documents', '/verification', '✓'], ['AI Resume & ATS', '/resume', '✦'],
  ['MedCommunity', '/community', '◎'], ['Settings', '/settings', '⚙'], ['Support', '/support', '?']
]
const employerNav = [
  ['Overview', '/employer', '⌂'], ['Manage job posts', '/employer/jobs', '▤'], ['Applicants kanban', '/employer/applicants', '▥'],
  ['Offers & hiring', '/employer/offers', '✓'], ['Post a job', '/employer/post-job', '+'], ['Company profile', '/employer/company', '◉'],
  ['Hiring analytics', '/employer/analytics', '▥'], ['Settings', '/settings', '⚙'], ['Support', '/support', '?']
]
const adminNav = [
  ['Overview', '/admin', '⌂'], ['Document verification', '/admin/verification', '✓'], ['Users & roles', '/admin/users', '♙'],
  ['Employer approvals', '/admin/employers', '▣'], ['Platform reports', '/admin/reports', '▥'], ['Audit log', '/admin/audit', '≡'],
  ['Settings', '/settings', '⚙'], ['Support', '/support', '?']
]
const jobSpecialtiesByCategory = {
  Doctor: [
    'General Medicine / Internal Medicine', 'Cardiology', 'Neurology', 'Nephrology', 'Gastroenterology', 'Endocrinology', 'Pulmonology / Chest Medicine', 'Oncology / Medical Oncology', 'Hematology', 'Rheumatology', 'Dermatology', 'Psychiatry', 'Pediatrics / Neonatology', 'Emergency Medicine', 'Critical Care / ICU / Intensivist', 'Infectious Disease', 'Geriatric Medicine',
    'General Surgery', 'Orthopedics / Ortho Surgery', 'Neurosurgery', 'Cardiothoracic Surgery / CTVS', 'Plastic Surgery', 'Urology', 'Vascular Surgery', 'Surgical Oncology', 'Pediatric Surgery', 'ENT / Otorhinolaryngology', 'Ophthalmology / Eye', 'Obstetrics & Gynecology / OBG', 'Anesthesiology', 'Radiology / Interventional Radiology', 'Pathology', 'Microbiology', 'Biochemistry', 'Forensic Medicine', 'Community Medicine / Preventive Medicine'
  ],
  'Nursing & Allied Health': [
    'Staff Nurse / GNM / B.Sc Nursing', 'ICU Nurse / Critical Care Nurse', 'OT Nurse / Operation Theatre Nurse', 'Emergency Nurse', 'Pediatric Nurse', 'NICU Nurse', 'Dialysis Nurse', 'Home Care Nurse',
    'Physiotherapist', 'Occupational Therapist', 'Speech Therapist', 'Dietitian / Nutritionist', 'Lab Technician / Medical Lab Technologist', 'X-Ray Technician / Radiographer / CT / MRI Technician', 'OT Technician', 'Dialysis Technician', 'ECG / EEG Technician', 'Optometrist', 'Audiologist', 'Respiratory Therapist', 'Paramedic / EMT', 'Phlebotomist'
  ],
  'Pharmacy, Dental & AYUSH': [
    'Pharmacist / Retail Pharmacist / Clinical Pharmacist', 'Dentist / Dental Surgeon', 'Orthodontist', 'Implantologist', 'Ayurvedic Doctor / BAMS', 'Homeopathic Doctor / BHMS', 'Unani Doctor / BUMS', 'Chiropractor'
  ],
  'Hospital Management': [
    'Hospital Administrator', 'Medical Superintendent', 'Quality Manager / NABH Coordinator', 'Medical Records Officer', 'Billing Executive / TPA Executive', 'Front Desk / Receptionist - Hospital', 'Medical Representative / MR'
  ]
}
const jobCategories = Object.keys(jobSpecialtiesByCategory)
const screenNames = Object.fromEntries([...candidateNav, ...employerNav, ...adminNav].map(([label, path]) => [path, label]))
const demoCandidate = { name: 'Dr. Nikhil Gupta', email: 'nikhil@example.com', role: 'CANDIDATE', experience: 'Fresher', specialty: 'General Medicine', city: 'Noida, Delhi NCR', qualification: 'MBBS', phone: '+91 98765 43210', completion: 64 }
const demoExperienced = { ...demoCandidate, name: 'Dr. Ananya Sharma', email: 'ananya@example.com', experience: 'Experienced', qualification: 'MD', completion: 86 }
const demoEmployer = { name: 'Apollo MedCare Hospitals', email: 'hr@apollomedcare.com', role: 'EMPLOYER', city: 'New Delhi' }
const demoAdmin = { name: 'MedAxis Trust & Safety', email: 'admin@medaxis.com', role: 'ADMIN', city: 'New Delhi' }
const businessTypes = [
  ['Hospital', 'Small / multi / super-specialty'],
  ["Doctor's practice", 'Solo clinic, polyclinic, day-care'],
  ['Diagnostic lab', 'Pathology, biochem, microbiology'],
  ['Imaging centre', 'X-ray, CT, MRI, ultrasound'],
  ['IVF / fertility', 'ART clinic, IUI, IVF, andrology'],
  ['Medical store', 'Retail / wholesale chemist'],
  ['Pharma manufacturer', 'Formulations, API, Clip-a-type'],
  ['Device / equipment', 'Surgical, diagnostic, implants'],
  ['Distributor / stockist', 'Pharma & device supply chain'],
  ['MR / pharma marketing', 'Field force, product promotion'],
  ['Staffing / home-care', 'Locum, contract, attendants'],
  ['CRO / research', 'Clinical trials, BA/BE, data'],
  ['Medical college', 'Teaching hospital, institute']
]
const medicalStoreRoles = ['Registered pharmacist (B.Pharm)', 'Pharmacist – D.Pharm', 'Pharmacy assistant / salesman', 'Store / inventory manager', 'Billing / cashier', 'Delivery executive']
const businessCategoryConfig = {
  Hospital: {
    organizationLabel: 'Facility type',
    organizationOptions: ['General hospital', 'Multi-specialty hospital', 'Super-specialty hospital', 'Community hospital', 'Other'],
    fields: [{ key: 'bedCapacity', label: 'Bed capacity', placeholder: 'e.g. 250 beds' }],
    certifications: ['NABH', 'NABL', 'JCI', 'ISO 9001', 'Other'],
    roles: ['Doctors / consultants', 'Nurses / technicians', 'Medical officers', 'Pharmacists', 'Allied health professionals', 'Administration']
  },
  "Doctor's practice": {
    organizationLabel: 'Practice type',
    organizationOptions: ['Solo practice', 'Group practice', 'Polyclinic', 'Day-care clinic', 'Other'],
    fields: [{ key: 'practiceSpecialty', label: 'Practice specialty', placeholder: 'e.g. General medicine, cardiology' }, { key: 'medicalCouncil', label: 'Medical council registration', placeholder: 'Registration number (optional)' }],
    certifications: ['Clinic registration', 'Medical council registration', 'NABH', 'Other'],
    roles: ['Doctors / consultants', 'Nurses / technicians', 'Medical assistants', 'Reception / administration']
  },
  'Diagnostic lab': {
    organizationLabel: 'Laboratory type',
    organizationOptions: ['Pathology laboratory', 'Diagnostic laboratory', 'Reference laboratory', 'Hospital laboratory', 'Other'],
    fields: [{ key: 'labSpecialties', label: 'Testing specialties', placeholder: 'e.g. Pathology, biochemistry, microbiology' }, { key: 'labAccreditation', label: 'Lab accreditation', type: 'select', options: ['Not accredited', 'NABL', 'CAP', 'Other'] }],
    certifications: ['NABL', 'CAP', 'ISO 15189', 'Other'],
    roles: ['Pathologists', 'Lab technicians', 'Phlebotomists', 'Lab managers', 'Medical officers', 'Administration']
  },
  'Imaging centre': {
    organizationLabel: 'Imaging facility type',
    organizationOptions: ['Standalone imaging centre', 'Hospital imaging department', 'Diagnostic imaging clinic', 'Other'],
    fields: [{ key: 'imagingModalities', label: 'Imaging modalities', placeholder: 'e.g. X-ray, CT, MRI, ultrasound' }, { key: 'radiationLicense', label: 'Radiation / equipment authorization', placeholder: 'Authorization details (if applicable)' }],
    certifications: ['AERB authorization', 'NABH', 'NABL', 'Other'],
    roles: ['Radiologists', 'Radiographers', 'Imaging technicians', 'Medical physicists', 'Administration']
  },
  'IVF / fertility': {
    organizationLabel: 'Fertility service type',
    organizationOptions: ['Fertility clinic', 'IVF centre', 'Hospital fertility department', 'Other'],
    fields: [{ key: 'fertilityServices', label: 'Services offered', placeholder: 'e.g. IVF, IUI, andrology' }, { key: 'clinicRegistration', label: 'Clinic registration details', placeholder: 'Registration details (if applicable)' }],
    certifications: ['NABH', 'ISO 9001', 'Clinic registration', 'Other'],
    roles: ['Fertility specialists', 'Embryologists', 'Nurses', 'Counsellors', 'Lab technicians', 'Administration']
  },
  'Medical store': {
    organizationLabel: 'Store type',
    organizationOptions: ['Retail', 'Wholesale', 'Retail + wholesale', 'Hospital pharmacy', 'Other'],
    fields: [{ key: 'drugLicense', label: 'Drug licence no. (Form 20 / 21)', placeholder: 'Enter licence number' }, { key: 'pharmacistRegistration', label: 'Registered pharmacist details', placeholder: 'Name / registration number' }],
    certifications: ['Drug licence (Form 20 & 21)', 'GST', 'Pharmacist registration', 'Other'],
    roles: medicalStoreRoles,
    documentHelp: 'Drug licence · pharmacist registration · GST (as applicable)'
  },
  'Pharma manufacturer': {
    organizationLabel: 'Manufacturer type',
    organizationOptions: ['Formulations', 'Active pharmaceutical ingredients', 'Biologics / vaccines', 'Contract manufacturing', 'Other'],
    fields: [{ key: 'productCategories', label: 'Product categories', placeholder: 'e.g. APIs, formulations, biologics' }, { key: 'manufacturingLicense', label: 'Manufacturing licence details', placeholder: 'Licence details (as applicable)' }],
    certifications: ['GMP', 'WHO-GMP', 'ISO 9001', 'Other'],
    roles: ['Pharmacists', 'Quality assurance', 'Quality control', 'Production staff', 'Medical representatives', 'Regulatory affairs']
  },
  'Device / equipment': {
    organizationLabel: 'Business activity',
    organizationOptions: ['Manufacturer', 'Importer', 'Service provider', 'Equipment supplier', 'Other'],
    fields: [{ key: 'deviceCategories', label: 'Device / equipment categories', placeholder: 'e.g. Diagnostic, surgical, implants' }, { key: 'deviceAuthorization', label: 'Device authorization details', placeholder: 'Authorization details (if applicable)' }],
    certifications: ['ISO 13485', 'CDSCO registration', 'CE marking', 'Other'],
    roles: ['Biomedical engineers', 'Clinical application specialists', 'Service engineers', 'Sales representatives', 'Regulatory affairs']
  },
  'Distributor / stockist': {
    organizationLabel: 'Distribution type',
    organizationOptions: ['Pharmaceuticals', 'Medical devices', 'Pharmaceuticals + devices', 'Regional stockist', 'Other'],
    fields: [{ key: 'distributionTerritory', label: 'Distribution territory', placeholder: 'e.g. State / region served' }, { key: 'drugLicense', label: 'Drug licence details', placeholder: 'Licence details (if applicable)' }],
    certifications: ['Drug licence', 'GST', 'Good distribution practice', 'Other'],
    roles: ['Pharmacists', 'Warehouse / inventory staff', 'Sales representatives', 'Delivery staff', 'Administration']
  },
  'MR / pharma marketing': {
    organizationLabel: 'Marketing business type',
    organizationOptions: ['Pharmaceutical marketing', 'Medical representative agency', 'Contract sales organization', 'Other'],
    fields: [{ key: 'therapeuticAreas', label: 'Therapeutic areas', placeholder: 'e.g. Cardiology, oncology, primary care' }, { key: 'territories', label: 'Operating territories', placeholder: 'e.g. North India, Delhi NCR' }],
    certifications: ['Company registration', 'GST', 'Other'],
    roles: ['Medical representatives', 'Area sales managers', 'Product managers', 'Medical affairs', 'Sales operations']
  },
  'Staffing / home-care': {
    organizationLabel: 'Service type',
    organizationOptions: ['Clinical staffing', 'Home healthcare', 'Locum staffing', 'Caregiver services', 'Other'],
    fields: [{ key: 'staffingServices', label: 'Services provided', placeholder: 'e.g. Nursing, locum doctors, home care' }, { key: 'serviceAreas', label: 'Service areas', placeholder: 'Cities / regions served' }],
    certifications: ['Business registration', 'Healthcare provider registration', 'GST', 'Other'],
    roles: ['Doctors / consultants', 'Nurses / caregivers', 'Physiotherapists', 'Medical officers', 'Care coordinators', 'Recruiters']
  },
  'CRO / research': {
    organizationLabel: 'Research organization type',
    organizationOptions: ['Clinical research organization', 'Site management organization', 'Research site', 'Other'],
    fields: [{ key: 'researchServices', label: 'Research services', placeholder: 'e.g. Clinical trials, data management, BA/BE' }, { key: 'researchSpecialties', label: 'Research specialties', placeholder: 'Therapeutic areas / study phases' }],
    certifications: ['GCP', 'ISO 9001', 'IEC / IRB affiliation', 'Other'],
    roles: ['Clinical research associates', 'Study coordinators', 'Principal investigators', 'Data managers', 'Regulatory affairs', 'Biostatisticians']
  },
  'Medical college': {
    organizationLabel: 'Institution type',
    organizationOptions: ['Medical college', 'Teaching hospital', 'Nursing college', 'Allied health institute', 'Other'],
    fields: [{ key: 'universityAffiliation', label: 'University affiliation', placeholder: 'Affiliated university / board' }, { key: 'institutionRecognition', label: 'Institution recognition details', placeholder: 'Recognition details (if applicable)' }],
    certifications: ['NMC recognition', 'NAAC', 'University affiliation', 'Other'],
    roles: ['Faculty / professors', 'Doctors / consultants', 'Nurses / technicians', 'Researchers', 'Academic administration']
  }
}
const defaultBusinessCategoryConfig = {
  organizationLabel: 'Organization type',
  organizationOptions: ['Other'],
  fields: [],
  certifications: ['Business registration', 'GST', 'Other'],
  roles: ['Healthcare professionals', 'Administration']
}
const initialEmployerProfile = {
  businessCategory: 'Hospital',
  businessName: demoEmployer.name,
  organizationType: 'Multi-specialty hospital',
  staffCount: '1,000–5,000 employees',
  establishedYear: '2008',
  drugLicense: '',
  gstin: '',
  hiringContact: 'Apollo MedCare Hiring Team',
  contactPhone: '+91 98765 00000',
  contactEmail: demoEmployer.email,
  certifications: ['NABH accreditation'],
  hiringRoles: ['Consultant physician', 'Nurse', 'Medical officer'],
  supportingDocument: '',
  address: 'New Delhi, India',
  website: 'https://apollomedcare.example',
  description: 'A trusted team of clinicians working together to bring thoughtful, accessible, high-quality care to every patient.',
  culture: 'We value compassionate patient care, multidisciplinary collaboration and continuous learning.',
  businessDetails: { Hospital: { organizationType: 'Multi-specialty hospital', bedCapacity: '1,000+', certifications: ['NABH'], hiringRoles: ['Doctors / consultants', 'Nurses / technicians', 'Medical officers'] } }
}

function BusinessCategoryFields({ category, values, onChange }) {
  const config = businessCategoryConfig[category] || defaultBusinessCategoryConfig
  const details = values || {}
  return <>
    <label>{config.organizationLabel}<select value={details.organizationType || ''} onChange={event => onChange('organizationType', event.target.value)}><option value="">Select type</option>{config.organizationOptions.map(option => <option key={option}>{option}</option>)}</select></label>
    {config.fields.map(field => <label key={field.key}>{field.label}{field.type === 'select'
      ? <select value={details[field.key] || ''} onChange={event => onChange(field.key, event.target.value)}><option value="">Select an option</option>{field.options.map(option => <option key={option}>{option}</option>)}</select>
      : <input value={details[field.key] || ''} onChange={event => onChange(field.key, event.target.value)} placeholder={field.placeholder} />}</label>)}
  </>
}

const initialApplications = [
  { id: 'MA-2081', job: initialJobs[0].title, org: initialJobs[0].org, date: '12 Dec 2026', status: 'Interview', step: 3 },
  { id: 'MA-2074', job: initialJobs[1].title, org: initialJobs[1].org, date: '10 Dec 2026', status: 'Under review', step: 2 },
  { id: 'MA-2058', job: initialJobs[2].title, org: initialJobs[2].org, date: '08 Dec 2026', status: 'Submitted', step: 1 }
]
const candidates = [
  { name: 'Dr. Nikhil Gupta', title: 'MBBS (KGMU, 2025)', specialty: 'General Medicine', exp: '0 yrs · Fresher', location: 'Delhi', score: '82%', status: 'New', color: 'mint', verified: false, appliedFor: initialJobs[0].title, applied: '2h ago' },
  { name: 'Dr. Ananya Sharma', title: 'MD General Medicine', specialty: 'Internal Medicine', exp: '6 yrs', location: 'Gurugram', score: '94%', status: 'Screening', color: 'blue', verified: true, appliedFor: initialJobs[6].title, applied: 'Yesterday' },
  { name: 'Sr. Kavita Menon', title: 'B.Sc Nursing', specialty: 'Staff Nurse – OT', exp: '4 yrs', location: 'Delhi', score: '88%', status: 'Interview', color: 'peach', verified: true, appliedFor: initialJobs[8].title, applied: '3d ago' },
  { name: 'Dr. Rohit Verma', title: 'MD Emergency Medicine', specialty: 'Emergency Medicine', exp: '5 yrs', location: 'Noida', score: '91%', status: 'New', color: 'mint', verified: true, appliedFor: initialJobs[7].title, applied: '4h ago' },
  { name: 'Dr. Meera Iyer', title: 'MD Radiology', specialty: 'Radiology', exp: '7 yrs', location: 'Noida', score: '95%', status: 'Offer', color: 'blue', verified: true, appliedFor: initialJobs[10].title, applied: '5d ago' },
  { name: 'Sr. Priya Nair', title: 'B.Sc Nursing', specialty: 'ICU Nurse – Critical Care', exp: '3 yrs', location: 'Delhi', score: '84%', status: 'Screening', color: 'violet', verified: true, appliedFor: initialJobs[9].title, applied: '1d ago' },
  { name: 'Dr. Arjun Rao', title: 'MBBS', specialty: 'General Medicine', exp: '1 yr', location: 'Noida', score: '79%', status: 'Interview', color: 'peach', verified: true, appliedFor: initialJobs[0].title, applied: '6d ago' },
  { name: 'Dr. Sneha Kapoor', title: 'MD Anesthesia', specialty: 'Anesthesiology', exp: '4 yrs', location: 'Gurugram', score: '92%', status: 'Hired', color: 'mint', verified: true, appliedFor: initialJobs[11].title, applied: '2w ago' },
  { name: 'Dr. Imran Sheikh', title: 'MD Critical Care', specialty: 'Critical Care', exp: '5 yrs', location: 'Gurugram', score: '86%', status: 'Screening', color: 'blue', verified: false, appliedFor: initialJobs[7].title, applied: '2d ago' },
  { name: 'Sr. Neha Bansal', title: 'GNM Nursing', specialty: 'ICU Nurse – Critical Care', exp: '2 yrs', location: 'Delhi', score: '71%', status: 'New', color: 'violet', verified: true, appliedFor: initialJobs[9].title, applied: '5h ago' }
]
const applicantStages = ['New', 'Screening', 'Interview', 'Offer', 'Hired', 'Rejected']
const adminUsers = [
  { name: 'Dr. Nikhil Gupta', email: 'nikhil@example.com', role: 'Candidate', status: 'Active' },
  { name: 'Apollo MedCare Hospitals', email: 'hr@apollomedcare.com', role: 'Employer', status: 'Active' },
  { name: 'Dr. Sana Iqbal', email: 'sana@example.com', role: 'Candidate', status: 'Active' },
  { name: 'Fortis Heart Institute', email: 'talent@fortis.example', role: 'Employer', status: 'Review' }
]

function goTo(path) {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

function App() {
  const [path, setPath] = useState(window.location.pathname)
  const [user, setUser] = useState(null)
  const [jobs, setJobs] = useState(initialJobs)
  const [applications, setApplications] = useState(initialApplications)
  const [toast, setToast] = useState('')
  const [posts, setPosts] = useState([
    { author: 'Dr. Meera Rao', role: 'Cardiologist · Apollo Hospitals', time: '2 hours ago', text: 'A thoughtful discussion on ECG interpretation in young patients with atypical chest pain. What protocols are your teams using?', tags: ['Cardiology', 'Clinical discussion'], likes: 24, comments: 8 },
    { author: 'Nursing Leaders India', role: 'Verified organization', time: '5 hours ago', text: 'Sharing our updated checklist for a safer ICU handover. Small habits make a meaningful difference for every patient.', tags: ['Nursing', 'Patient safety'], likes: 41, comments: 12 }
  ])
  const [users, setUsers] = useState(adminUsers)
  const [docs, setDocs] = useState([
    { name: 'MBBS degree certificate.pdf', kind: 'Degree certificate', status: 'Verified', date: '02 Dec 2026' },
    { name: 'State medical council registration.pdf', kind: 'Medical registration', status: 'Under review', date: '12 Dec 2026' },
    { name: 'Internship completion letter.pdf', kind: 'Experience letter', status: 'Action required', date: '10 Dec 2026' }
  ])
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selectedCandidate, setSelectedCandidate] = useState(null)
  const [registerStep, setRegisterStep] = useState(1)
  const [registerData, setRegisterData] = useState({ fullName: '', email: '', phone: '', city: '', role: 'DOCTOR', qualification: 'MBBS', specialty: 'General Medicine', experience: 'FRESHER', password: '', businessCategory: 'Hospital', businessName: '', organizationType: 'Multi-specialty hospital', staffCount: '4 – 10 staff', establishedYear: '', gstin: '', hiringContact: '', contactPhone: '', certifications: [], hiringRoles: [], businessDetails: { Hospital: { organizationType: 'Multi-specialty hospital', bedCapacity: '', certifications: ['NABH'], hiringRoles: ['Doctors / consultants', 'Nurses / technicians'] } }, supportingDocument: '', businessConfirmed: false, businessDescription: '', businessAddress: '' })
  const [employerProfile, setEmployerProfile] = useState(initialEmployerProfile)
  const [postDraft, setPostDraft] = useState({ title: '', body: '' })
  const [newJob, setNewJob] = useState({ title: '', category: '', specialty: '', city: '', employmentType: 'Full time', shift: '', salary: '', description: '' })
  const [jobFilters, setJobFilters] = useState({ query: '', location: 'Any location', specialty: 'All specialties', type: 'Any type' })
  const [settingsTab, setSettingsTab] = useState('Account')
  const [authRole, setAuthRole] = useState('candidate')
  const [mfaCode, setMfaCode] = useState('')

  useEffect(() => {
    const update = () => setPath(window.location.pathname)
    window.addEventListener('popstate', update)
    return () => window.removeEventListener('popstate', update)
  }, [])
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 2600)
    return () => clearTimeout(timer)
  }, [toast])

  const role = user?.role || (path.startsWith('/employer') ? 'EMPLOYER' : path.startsWith('/admin') ? 'ADMIN' : 'CANDIDATE')
  const label = screenNames[path] || 'Overview'
  const filteredJobs = useMemo(() => jobs.filter(job => {
    const text = `${job.title} ${job.org} ${job.city} ${job.tags.join(' ')}`.toLowerCase()
    const queryMatch = !jobFilters.query || text.includes(jobFilters.query.toLowerCase())
    const cityMatch = jobFilters.location === 'Any location' || job.city === jobFilters.location
    const specialtyMatch = jobFilters.specialty === 'All specialties' || text.includes(jobFilters.specialty.toLowerCase())
    const typeMatch = jobFilters.type === 'Any type' || job.type === jobFilters.type
    return queryMatch && cityMatch && specialtyMatch && typeMatch
  }), [jobs, jobFilters])

  const notify = message => setToast(message)
  const login = (selectedRole = authRole, customUser = null) => {
    const nextUser = customUser || (selectedRole === 'admin' ? demoAdmin : selectedRole === 'employer' ? demoEmployer : selectedRole === 'experienced' ? demoExperienced : demoCandidate)
    setUser(nextUser)
    setAuthRole(selectedRole === 'experienced' ? 'candidate' : selectedRole)
    goTo(nextUser.role === 'EMPLOYER' ? '/employer' : nextUser.role === 'ADMIN' ? '/admin' : '/dashboard')
    notify(`Welcome, ${nextUser.name}`)
  }
  const logout = () => { setUser(null); goTo('/'); notify('You have signed out') }
  const apply = job => {
    if (applications.some(item => item.job === job.title)) return notify('You have already applied for this role')
    setApplications(current => [{ id: `MA-${2100 + current.length}`, job: job.title, org: job.org, date: 'Just now', status: 'Submitted', step: 1 }, ...current])
    notify('Application submitted successfully')
  }
  const updateApplication = (id, status) => setApplications(current => current.map(item => item.id === id ? { ...item, status } : item))
  const submitRegister = () => {
    const employer = registerData.role === 'EMPLOYER'
    if (employer && registerStep === 2) { setRegisterStep(3); return }
    if (registerStep < (employer ? 4 : 3)) { setRegisterStep(step => step + 1); return }
    if (employer) {
      const businessDetails = registerData.businessDetails || {}
      const activeBusinessDetails = businessDetails[registerData.businessCategory] || {}
      const profile = {
        ...initialEmployerProfile,
        businessCategory: registerData.businessCategory,
        businessName: registerData.businessName || registerData.fullName || demoEmployer.name,
        organizationType: activeBusinessDetails.organizationType || '',
        staffCount: registerData.staffCount,
        establishedYear: registerData.establishedYear,
        drugLicense: activeBusinessDetails.drugLicense || '',
        gstin: registerData.gstin,
        hiringContact: registerData.hiringContact || registerData.fullName,
        contactPhone: registerData.contactPhone || registerData.phone,
        contactEmail: registerData.email,
        certifications: activeBusinessDetails.certifications || [],
        hiringRoles: activeBusinessDetails.hiringRoles || [],
        businessDetails,
        supportingDocument: registerData.supportingDocument,
        address: registerData.businessAddress || registerData.city,
        description: registerData.businessDescription || initialEmployerProfile.description
      }
      setEmployerProfile(profile)
      setUser({ ...demoEmployer, name: profile.businessName, email: profile.contactEmail || demoEmployer.email, city: profile.address })
      goTo('/employer')
    } else {
      const newUser = { ...demoCandidate, name: registerData.fullName || 'Dr. Nikhil Gupta', email: registerData.email || 'nikhil@example.com', experience: registerData.experience === 'EXPERIENCED' ? 'Experienced' : 'Fresher', specialty: registerData.specialty, city: registerData.city || 'Delhi NCR', qualification: registerData.qualification }
      setUser(newUser)
      goTo('/dashboard')
    }
    notify('Demo profile created — OTP verified')
  }
  const createJob = event => {
    event.preventDefault()
    if (!newJob.title.trim()) return notify('Add a job title to continue')
    setJobs(current => [{ ...newJob, id: Date.now(), org: demoEmployer.name, city: newJob.city || 'Delhi', tags: [newJob.category, newJob.specialty].filter(Boolean), match: 78, type: 'Full time', posted: 'Just now', status: 'Active' }, ...current])
    setNewJob({ title: '', category: '', specialty: '', city: '', employmentType: 'Full time', shift: '', salary: '', description: '' })
    goTo('/employer/jobs')
    notify('Job post published in demo')
  }
  const content = path === '/' ? <Landing onNavigate={goTo} />
    : path === '/login' ? <LoginScreen onLogin={login} onNavigate={goTo} authRole={authRole} setAuthRole={setAuthRole} mfaCode={mfaCode} setMfaCode={setMfaCode} />
      : path === '/register' ? <RegisterScreen step={registerStep} setStep={setRegisterStep} data={registerData} setData={setRegisterData} onContinue={submitRegister} onNavigate={goTo} />
        : <Workspace user={user || (role === 'EMPLOYER' ? demoEmployer : role === 'ADMIN' ? demoAdmin : demoCandidate)} path={path} role={role} label={label} onNavigate={goTo} onLogout={logout} toast={notify}>
          <Screen path={path} user={user || (role === 'EMPLOYER' ? demoEmployer : role === 'ADMIN' ? demoAdmin : demoCandidate)} jobs={jobs} setJobs={setJobs} filteredJobs={filteredJobs} jobFilters={jobFilters} setJobFilters={setJobFilters} applications={applications} apply={apply} updateApplication={updateApplication} posts={posts} setPosts={setPosts} postDraft={postDraft} setPostDraft={setPostDraft} notify={notify} docs={docs} setDocs={setDocs} users={users} setUsers={setUsers} filter={filter} setFilter={setFilter} search={search} setSearch={setSearch} selectedCandidate={selectedCandidate} setSelectedCandidate={setSelectedCandidate} newJob={newJob} setNewJob={setNewJob} createJob={createJob} settingsTab={settingsTab} setSettingsTab={setSettingsTab} employerProfile={employerProfile} setEmployerProfile={setEmployerProfile} onNavigate={goTo} />
        </Workspace>
  return <>{content}{toast && <div className="toast"><span className="toast-check">✓</span>{toast}</div>}</>
}

function Brand({ inverse = false }) {
  return <div className={`brand ${inverse ? 'brand-inverse' : ''}`}><span className="brand-mark">✦</span><span className="brand-copy"><b>MedAxis</b><small>HEALTHCARE TALENT & COMMUNITY</small></span></div>
}

function Landing({ onNavigate }) {
  return <div className="landing-page">
    <header className="landing-nav"><Brand /><nav><a href="#jobs">Healthcare Jobs</a><a href="#community">MedCommunity</a><a href="#how">How it works</a><a href="#hospitals">For hospitals</a></nav><div className="nav-actions"><button className="button button-quiet" onClick={() => onNavigate('/login')}>Sign in</button><button className="button button-primary" onClick={() => onNavigate('/register')}>Create account <span>↗</span></button></div></header>
    <main>
      <section className="landing-hero">
        <div className="hero-copy"><span className="eyebrow"><i /> TRUSTED HEALTHCARE CAREERS</span><h1>Where clinical talent<br />meets <em>better care.</em></h1><p>Find meaningful healthcare work, build your clinical profile, and connect with verified hospitals and a community that understands your work.</p><div className="hero-actions"><button className="button button-primary button-large" onClick={() => onNavigate('/jobs')}>Explore clinical jobs <span>→</span></button><button className="button button-outline button-large" onClick={() => onNavigate('/register')}>Build your profile</button></div><div className="hero-proof"><div className="avatar-stack"><b>NK</b><b>AS</b><b>MR</b><b>+</b></div><span><strong>1,240+</strong> clinicians growing with MedAxis</span></div></div>
        <div className="hero-visual"><div className="hero-orbit orbit-a" /><div className="hero-orbit orbit-b" /><div className="hero-card job-preview"><div className="mini-label">YOUR NEXT OPPORTUNITY</div><div className="preview-head"><div className="hospital-logo">A</div><div><b>Apollo MedCare</b><small>Verified hospital · Delhi</small></div><span className="save-icon">♡</span></div><h3>Junior Resident<br />General Medicine</h3><div className="preview-tags"><span>Full-time</span><span>₹55k–70k / mo</span></div><div className="match-row"><div><small>PROFILE MATCH</small><strong>82%</strong></div><div className="match-line"><i style={{ width: '82%' }} /></div></div><button className="button button-primary button-block" onClick={() => onNavigate('/jobs')}>View opportunity <span>→</span></button></div><div className="floating-note note-top"><span className="note-icon mint">✓</span><span><b>Profile verified</b><small>Stand out to employers</small></span></div><div className="floating-note note-bottom"><span className="note-icon purple">✦</span><span><b>Great match, Nikhil</b><small>12 new roles for you</small></span></div><div className="hero-decoration">✳</div></div>
      </section>
      <section className="trust-strip" id="hospitals"><span>BUILT FOR CARE TEAMS</span><b>Apollo MedCare</b><b>FORTIS</b><b>Max Healthcare</b><b>medanta</b><b>ASTER</b></section>
      <section className="landing-stats"><Stat value="1,240+" label="Clinicians in our community" /><Stat value="86" label="Verified healthcare employers" /><Stat value="4.8 / 5" label="Candidate experience rating" /><Stat value="27" label="Specialties represented" /></section>
      <section className="landing-section" id="jobs"><div><span className="eyebrow"><i /> A CAREER PLATFORM THAT GETS IT</span><h2>Your next chapter<br />starts <em>right here.</em></h2></div><div className="feature-grid"><Feature icon="⌕" title="Find the right role" text="Clinical opportunities matched to your skills, specialty and experience." /><Feature icon="◉" title="Show your best work" text="Build a trusted profile with credentials that employers can verify." /><Feature icon="✦" title="Grow together" text="Connect with peers and share knowledge in a community made for care." /></div></section>
      <section className="landing-cta" id="community"><div><span className="eyebrow">YOUR NEXT OPPORTUNITY IS OUT THERE</span><h2>Make your work<br />matter even more.</h2><p>Join clinicians finding better work and building better care, together.</p></div><button className="button button-primary button-large" onClick={() => onNavigate('/register')}>Create your free profile <span>→</span></button></section>
    </main><footer className="landing-footer"><Brand /><span>© 2026 MedAxis · Made for people who care.</span><button onClick={() => onNavigate('/support')}>Contact support</button></footer>
  </div>
}

function Feature({ icon, title, text }) {
  return <article className="feature-card"><span className="feature-icon">{icon}</span><h3>{title}</h3><p>{text}</p><a href="#how">Learn more <b>→</b></a></article>
}

function LoginScreen({ onLogin, onNavigate, authRole, setAuthRole, mfaCode, setMfaCode }) {
  const [email, setEmail] = useState(''), [password, setPassword] = useState(''), [showPass, setShowPass] = useState(false), [error, setError] = useState('')
  const submit = event => {
    event.preventDefault()
    if (!email || !password) return setError('Enter your email and password to continue.')
    if (authRole === 'admin' && mfaCode.length !== 6) return setError('Enter the six-digit demo MFA code. Try 123456.')
    setError('')
    onLogin(authRole)
  }
  return <div className="auth-page"><div className="auth-aside"><Brand inverse /><div className="auth-aside-copy"><span className="eyebrow"><i /> WELCOME BACK</span><h1>Your work in care<br />deserves a <em>great next step.</em></h1><p>One place for meaningful roles, professional growth, verified credentials and the people who make healthcare better.</p><ul><li><b>✓</b> Opportunities from trusted healthcare employers</li><li><b>✓</b> A professional profile for your clinical work</li><li><b>✓</b> A community built around better care</li></ul></div><div className="auth-aside-foot">A thoughtful career platform for healthcare people.</div></div>
    <div className="auth-main"><button className="back-link" onClick={() => onNavigate('/')}>← Back to MedAxis</button><div className="auth-card"><span className="eyebrow"><i /> YOUR CAREER DESK</span><h2>Welcome back</h2><p className="muted">Sign in to pick up where you left off.</p><div className="role-tabs">{['candidate', 'employer', 'admin'].map(item => <button key={item} className={authRole === item ? 'active' : ''} onClick={() => setAuthRole(item)}>{item[0].toUpperCase() + item.slice(1)}</button>)}</div>{error && <div className="inline-alert">{error}</div>}<form onSubmit={submit}><label>Email address<input type="email" placeholder="you@example.com" value={email} onChange={event => setEmail(event.target.value)} required /></label><label>Password<span className="password-field"><input type={showPass ? 'text' : 'password'} placeholder="Enter your password" value={password} onChange={event => setPassword(event.target.value)} required /><button type="button" onClick={() => setShowPass(value => !value)}>{showPass ? 'Hide' : 'Show'}</button></span></label>{authRole === 'admin' && <label>Six-digit demo MFA code<input inputMode="numeric" maxLength="6" placeholder="123456" value={mfaCode} onChange={event => setMfaCode(event.target.value.replace(/\D/g, ''))} /></label>}<div className="auth-form-row"><label className="check-label"><input type="checkbox" defaultChecked /> Keep me signed in</label><button type="button" className="text-button" onClick={() => setError('Demo mode: password recovery screens are UI-only.')}>Forgot password?</button></div><button className="button button-primary button-block button-large" type="submit">Sign in <span>→</span></button></form><div className="demo-login"><div className="divider"><span>QUICK DEMO ACCESS</span></div><div className="demo-buttons"><button onClick={() => onLogin('candidate')}>Fresher demo <span>↗</span></button><button onClick={() => onLogin('experienced')}>Experienced demo <span>↗</span></button><button onClick={() => onLogin('employer')}>Employer demo <span>↗</span></button><button onClick={() => { setAuthRole('admin'); setMfaCode('123456'); setEmail('admin@medaxis.com'); setPassword('demo1234') }}>Fill admin demo <span>↗</span></button></div><p>Any email and password works for the interactive demo. Admin code: <b>123456</b>.</p></div><div className="auth-bottom">New to MedAxis? <button className="text-button" onClick={() => onNavigate('/register')}>Create your account</button></div></div></div></div>
}

function RegisterScreen({ step, setStep, data, setData, onContinue, onNavigate }) {
  const [otp, setOtp] = useState('482913')
  const [otpError, setOtpError] = useState('')
  const employer = data.role === 'EMPLOYER'
  const steps = employer ? ['Account', 'Business details', 'Verify OTP', 'Done'] : ['Your details', 'Clinical background', 'Email verification']
  const total = steps.length
  const change = key => event => setData(current => ({ ...current, [key]: event.target.value }))
  const activeBusinessDetails = data.businessDetails?.[data.businessCategory] || {}
  const updateBusinessDetail = (key, value) => setData(current => ({
    ...current,
    businessDetails: { ...current.businessDetails, [current.businessCategory]: { ...(current.businessDetails?.[current.businessCategory] || {}), [key]: value } }
  }))
  const toggleBusinessDetail = key => value => {
    const selected = activeBusinessDetails[key] || []
    updateBusinessDetail(key, selected.includes(value) ? selected.filter(item => item !== value) : [...selected, value])
  }
  const categoryConfig = businessCategoryConfig[data.businessCategory] || defaultBusinessCategoryConfig
  const submit = event => {
    event.preventDefault()
    if (step === 3 && otp !== '482913') {
      setOtpError('That code does not match. Please try 482913.')
      return
    }
    setOtpError('')
    onContinue()
  }
  const isEmployerDetails = employer && step === 2
  const heading = isEmployerDetails ? 'Register your medical business to hire' : step === 1 ? 'Let’s get to know you.' : employer && step === 4 ? 'Your employer profile is ready.' : step === total ? 'Verify your email.' : 'Build your clinical profile.'

  if (isEmployerDetails) {
    return <div className="employer-register-page">
      <header className="employer-register-header"><button onClick={() => onNavigate('/')}><Brand inverse /></button><span>Already registered? <button onClick={() => onNavigate('/login')}>Sign in</button></span></header>
      <div className="employer-register-title"><h1>{heading}</h1><p>Share the details relevant to your organization and the healthcare roles you hire for.</p></div>
      <form className="employer-register-card" onSubmit={submit}>
        <div className="employer-steps">{steps.map((label, index) => <div className={`employer-step ${step === index + 1 ? 'active' : ''} ${step > index + 1 ? 'complete' : ''}`} key={label}><span>{step > index + 1 ? '✓' : index + 1}</span><b>{label}</b></div>)}</div>
        <div className="employer-account-confirm"><b>✓</b><div><strong>Step 1 — Account created · role: Employer</strong><small>{data.email || 'owner@yourbusiness.example'} · {data.phone || '+91 98765 00000'} · {data.city || 'Your city'}</small></div></div>
        <div className="business-step-heading"><h2>Step 2 — Business details</h2><p>Choose your business type and share the details employers use to verify your organization.</p></div>
        <fieldset className="business-category-field"><legend>What kind of medical business do you run? <i>*</i> <small>hospital / lab / pharmacy · pharma / device / distribution · staffing / CRO</small></legend><div className="business-category-grid">{businessTypes.map(([name, description], index) => <button type="button" className={`business-category ${data.businessCategory === name ? 'selected' : ''}`} key={name} onClick={() => setData(current => ({ ...current, businessCategory: name }))}><span>{['♙', '⚕', '♟', '▧', '◉', '▣', '▱', '✚', '▰', '▥', '♧', '♜', '⌂'][index]}</span><span><b>{name}</b><small>{description}</small></span></button>)}</div></fieldset>
        <div className="business-form-grid">
          <label>{data.businessCategory === 'Medical store' ? 'Medical store name' : 'Business / organization name'} <i>*</i><input required value={data.businessName} onChange={change('businessName')} placeholder="e.g. Sharma Medical Store" /></label>
          <BusinessCategoryFields category={data.businessCategory} values={activeBusinessDetails} onChange={updateBusinessDetail} />
          <label>Organization size<select value={data.staffCount} onChange={change('staffCount')}>{['1 – 3 staff', '4 – 10 staff', '11 – 25 staff', '26 – 50 staff', '51 – 200 staff', '201 – 1,000 staff', '1,000+ staff', '1,000–5,000 employees', '5,000+ employees'].map(option => <option key={option}>{option}</option>)}</select></label>
          <label>Year established<input inputMode="numeric" maxLength="4" value={data.establishedYear} onChange={change('establishedYear')} placeholder="e.g. 2011" /></label>
          <label>GSTIN<input value={data.gstin} onChange={change('gstin')} placeholder="15-character GSTIN (optional)" /></label>
          <label>Hiring contact person <i>*</i><input required value={data.hiringContact} onChange={change('hiringContact')} placeholder="Name · designation" /></label>
          <label>Contact phone<input value={data.contactPhone || data.phone} onChange={change('contactPhone')} placeholder="+91 98765 00000" /></label>
          <label className="business-wide">Business address <i>*</i><input required value={data.businessAddress || data.city} onChange={change('businessAddress')} placeholder="City, state, postal code" /></label>
          <label className="business-wide">About your organization<textarea rows="2" value={data.businessDescription} onChange={change('businessDescription')} placeholder="A short introduction to your organization and the care you provide" /></label>
        </div>
        <div className="business-chip-section"><b>Certifications / accreditation</b><small>Select any that apply to your organization.</small><div className="business-chip-list">{categoryConfig.certifications.map(item => <button type="button" key={item} className={`business-chip ${(activeBusinessDetails.certifications || []).includes(item) ? 'selected' : ''}`} onClick={toggleBusinessDetail('certifications')}>{item}</button>)}</div></div>
        <div className="business-chip-section"><b>Roles you hire for <small>(select all that apply)</small></b><div className="business-chip-list">{categoryConfig.roles.map(item => <button type="button" key={item} className={`business-chip ${(activeBusinessDetails.hiringRoles || []).includes(item) ? 'selected' : ''}`} onClick={toggleBusinessDetail('hiringRoles')}>{item}</button>)}</div></div>
        <label className="business-upload"><span>⇧</span><span><b>Supporting document</b><small>{categoryConfig.documentHelp || 'Business registration · relevant licences · accreditation (if applicable)'}</small></span><strong>{data.supportingDocument ? 'ADDED' : 'OPTIONAL'}</strong><input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={event => setData(current => ({ ...current, supportingDocument: event.target.files?.[0]?.name || '' }))} />{data.supportingDocument && <small className="business-file-name">{data.supportingDocument}</small>}</label>
        <label className="business-confirm"><input type="checkbox" required checked={data.businessConfirmed} onChange={event => setData(current => ({ ...current, businessConfirmed: event.target.checked }))} /><span>I confirm the details I provided are accurate and apply to this organization.</span></label>
        <div className="business-form-actions"><button type="button" className="button button-outline" onClick={() => setStep(1)}>Back</button><button type="submit" className="button button-primary">➜ &nbsp; Send OTP</button></div>
      </form>
    </div>
  }

  return <div className="register-page"><header className="register-top"><button onClick={() => onNavigate('/')}><Brand /></button><span>Already a member? <button className="text-button" onClick={() => onNavigate('/login')}>Sign in</button></span></header><main className="register-main"><div className="register-intro"><span className="eyebrow"><i /> YOUR MEDAXIS PROFILE</span><h1>A good next step<br />starts with <em>you.</em></h1><p>Tell us a little about your work. We’ll help you find opportunities that fit.</p><div className="step-list">{steps.map((item, index) => <div className={`step-item ${step === index + 1 ? 'current' : ''} ${step > index + 1 ? 'complete' : ''}`} key={item}><span>{step > index + 1 ? '✓' : `0${index + 1}`}</span><b>{item}</b></div>)}</div></div><form className="register-card" onSubmit={submit}><div className="register-card-head"><span className="eyebrow">STEP 0{step} OF 0{total}</span><h2>{heading}</h2><p className="muted">{step === 1 ? 'Your account starts with a few basics.' : step === total ? 'Enter the demo code shown below to finish setup.' : 'Help us personalize your opportunities.'}</p></div>{step === 1 && <div className="form-grid"><label>Full name<input required value={data.fullName} onChange={change('fullName')} placeholder="Dr. Nikhil Gupta / contact name" /></label><label>Email address<input required type="email" value={data.email} onChange={change('email')} placeholder="you@example.com" /></label><label>Mobile number<input required value={data.phone} onChange={change('phone')} placeholder="+91 98765 43210" /></label><label>City<input required value={data.city} onChange={change('city')} placeholder="Delhi NCR" /></label><label className="wide">I am a<select value={data.role} onChange={event => { setData(current => ({ ...current, role: event.target.value })); setStep(1) }}><option value="DOCTOR">Doctor</option><option value="NURSE">Nurse / technician</option><option value="EMPLOYER">Hospital / medical business</option><option value="STUDENT">Student / intern</option></select></label><label className="wide">Create password<input required minLength="12" type="password" value={data.password} onChange={change('password')} placeholder="At least 12 characters" /></label></div>}{step === 2 && !employer && <div className="form-grid"><label>Highest qualification<select value={data.qualification} onChange={change('qualification')}>{['MBBS', 'MBBS (Intern)', 'MD / MS', 'DM / MCh', 'B.Sc Nursing', 'GNM', 'B.Pharm', 'BPT / MPT'].map(x => <option key={x}>{x}</option>)}</select></label><label>Specialty<select value={data.specialty} onChange={change('specialty')}>{['General Medicine', 'Emergency Medicine', 'Cardiology', 'Critical Care', 'Orthopedics', 'Anesthesiology', 'Radiology', 'Pediatrics'].map(x => <option key={x}>{x}</option>)}</select></label><label className="wide">Experience level<select value={data.experience} onChange={change('experience')}><option value="FRESHER">Fresher / early career</option><option value="EXPERIENCED">Experienced professional</option></select></label><div className="wide checklist"><b>Skills you can add later</b><span>BLS</span><span>EMR charting</span><span>Ward rounds</span><span>Patient counselling</span></div></div>}{step === 3 && <div className="otp-box"><span className="otp-icon">✉</span><h3>Check your inbox</h3><p>We sent a 6-digit demo verification code to <b>{data.email || 'your email address'}</b>.</p><div className="otp-inputs">{otp.split('').map((digit, index) => <input key={index} aria-label={`Demo code digit ${index + 1}`} inputMode="numeric" maxLength="1" value={digit} onChange={event => setOtp(current => current.split('').map((value, i) => i === index ? event.target.value.replace(/\D/g, '') : value).join(''))} />)}</div><p className="demo-note">Demo verification code: <b>482913</b></p>{otpError && <p className="inline-alert">{otpError}</p>}<button className="text-button" type="button" onClick={() => { setOtp('482913'); setOtpError('') }}>Resend code</button></div>}{employer && step === 4 && <div className="otp-box"><span className="otp-icon">✓</span><h3>Your business is ready to hire</h3><p><b>{data.businessName || data.fullName}</b> can now set up a company profile and publish roles.</p></div>}{step === 1 && <p className="legal-note">By continuing, you agree to our Terms of Service and Privacy Policy.</p>}<div className="register-actions">{step > 1 && <button type="button" className="button button-outline" onClick={() => setStep(value => value - 1)}>← Back</button>}<button className="button button-primary" type="submit">{step === total ? (employer ? 'Finish registration' : 'Verify & create profile') : employer && step === 2 ? 'Continue to verification' : 'Continue'} <span>→</span></button></div></form></main></div>
}

function Workspace({ user, path, role, label, onNavigate, onLogout, toast, children }) {
  const nav = role === 'EMPLOYER' ? employerNav : role === 'ADMIN' ? adminNav : candidateNav
  const [mobileNav, setMobileNav] = useState(false)
  return <div className="workspace"><aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}><div className="sidebar-brand"><Brand inverse /></div><div className="side-account"><div className="side-avatar">{user.name.split(' ').map(part => part[0]).slice(0, 2).join('')}</div><div><b>{user.name}</b><small>{role === 'CANDIDATE' ? user.experience + ' clinician' : role === 'EMPLOYER' ? 'Verified employer' : 'Trust & safety'}</small></div><span className="side-caret">⌄</span></div><div className="side-nav-label">WORKSPACE</div><nav className="side-nav">{nav.map(([title, route, icon]) => <button key={route} className={path === route ? 'active' : ''} onClick={() => { onNavigate(route); setMobileNav(false) }}><span className="side-icon">{icon}</span>{title}{title === 'Verification documents' && <i className="nav-dot" />}</button>)}</nav><div className="sidebar-bottom"><div className="help-card"><span>✦</span><b>Here for your next step.</b><small>Our team is here when you need us.</small><button onClick={() => onNavigate('/support')}>Visit support →</button></div><button className="side-signout" onClick={onLogout}><span>↪</span> Sign out</button></div></aside><div className="work-main"><header className="topbar"><button className="mobile-menu" onClick={() => setMobileNav(value => !value)}>☰</button><div className="breadcrumbs"><span>Workspace</span><b>/</b><strong>{label}</strong></div><div className="topbar-actions"><label className="global-search"><span>⌕</span><input placeholder="Search anything..." onKeyDown={event => event.key === 'Enter' && toast(`Search for “${event.currentTarget.value}”`)} /></label><button className="top-icon" onClick={() => toast('You are all caught up')} aria-label="Notifications">♧<i /></button><button className="top-user" onClick={() => toast(`${user.name} · ${user.email}`)}><span className="top-avatar">{user.name.split(' ').map(part => part[0]).slice(0, 2).join('')}</span><span><b>{user.name}</b><small>{role === 'CANDIDATE' ? user.experience + ' clinician' : role === 'EMPLOYER' ? 'Employer account' : 'Administrator'}</small></span><i>⌄</i></button></div></header><main className="screen-content">{children}</main></div></div>
}

function Screen({ path, user, jobs, setJobs, filteredJobs, jobFilters, setJobFilters, applications, apply, updateApplication, posts, setPosts, postDraft, setPostDraft, notify, docs, setDocs, users, setUsers, filter, setFilter, search, setSearch, selectedCandidate, setSelectedCandidate, newJob, setNewJob, createJob, settingsTab, setSettingsTab, employerProfile, setEmployerProfile, onNavigate }) {
  const [tab, setTab] = useState('All jobs')
  const [fileName, setFileName] = useState('')
  const [generated, setGenerated] = useState(false)
  const [postFilter, setPostFilter] = useState('All posts')
  const [activeSettings, setActiveSettings] = useState({})
  const [supportSent, setSupportSent] = useState(false)

  if (path === '/dashboard') return <CandidateDashboard user={user} jobs={jobs} applications={applications} onNavigate={onNavigate} />
  if (path === '/jobs') return <FindJobs jobs={filteredJobs} filters={jobFilters} setFilters={setJobFilters} onApply={apply} applications={applications} />
  if (path === '/applications') return <ApplicationsScreen applications={applications} setTab={setTab} tab={tab} onCancel={id => updateApplication(id, 'Withdrawn')} />
  if (path === '/profile') return <ProfileScreen user={user} notify={notify} />
  if (path === '/verification') return <VerificationScreen docs={docs} setDocs={setDocs} fileName={fileName} setFileName={setFileName} notify={notify} />
  if (path === '/resume') return <ResumeScreen user={user} generated={generated} setGenerated={setGenerated} notify={notify} />
  if (path === '/community') return <CommunityScreen posts={posts} setPosts={setPosts} postDraft={postDraft} setPostDraft={setPostDraft} postFilter={postFilter} setPostFilter={setPostFilter} notify={notify} />
  if (path === '/settings') return <SettingsScreen tab={settingsTab} setTab={setSettingsTab} activeSettings={activeSettings} setActiveSettings={setActiveSettings} user={user} notify={notify} />
  if (path === '/support') return <SupportScreen sent={supportSent} setSent={setSupportSent} />
  if (path === '/employer') return <EmployerDashboard jobs={jobs.filter(job => job.org === demoEmployer.name)} applicants={candidates.length} onNavigate={onNavigate} />
  if (path === '/employer/jobs') return <ManageJobs jobs={jobs.filter(job => job.org === demoEmployer.name)} onNavigate={onNavigate} setJobs={setJobs} notify={notify} />
  if (path === '/employer/applicants') return <ApplicantsScreen jobs={jobs.filter(job => job.org === demoEmployer.name)} selected={selectedCandidate} setSelected={setSelectedCandidate} notify={notify} />
  if (path === '/employer/offers') return <OffersScreen notify={notify} />
  if (path === '/employer/post-job') return <PostJobScreen data={newJob} setData={setNewJob} onSubmit={createJob} />
  if (path === '/employer/company') return <CompanyScreen profile={employerProfile} setProfile={setEmployerProfile} notify={notify} />
  if (path === '/employer/analytics') return <AnalyticsScreen />
  if (path === '/admin') return <AdminDashboard users={users} docs={docs} onNavigate={onNavigate} />
  if (path === '/admin/verification') return <AdminVerification docs={docs} setDocs={setDocs} notify={notify} />
  if (path === '/admin/users') return <AdminUsers users={users} setUsers={setUsers} search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} notify={notify} />
  if (path === '/admin/employers') return <EmployerApprovals notify={notify} />
  if (path === '/admin/reports') return <AdminReports />
  if (path === '/admin/audit') return <AuditScreen search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} notify={notify} />
  return <DesignSystem />
}

function PageHeading({ eyebrow, title, description, action }) {
  return <div className="page-heading"><div><span className="eyebrow">{eyebrow || 'YOUR MEDAXIS WORKSPACE'}</span><h1>{title}</h1>{description && <p>{description}</p>}</div>{action}</div>
}
function Button({ children, kind = 'primary', onClick, type = 'button', disabled }) { return <button type={type} disabled={disabled} className={`button button-${kind}`} onClick={onClick}>{children}</button> }
function Panel({ title, action, children, className = '' }) { return <section className={`panel ${className}`}><div className="panel-heading"><h2>{title}</h2>{action}</div>{children}</section> }
function Stat({ value, label, change, tone = 'mint' }) { return <div className="stat-card"><div className={`stat-icon ${tone}`}>✦</div><span>{label}</span><strong>{value}</strong>{change && <small className="positive">↗ {change}</small>}</div> }
function Badge({ children, tone = 'mint' }) { return <span className={`badge badge-${tone}`}>{children}</span> }
function Avatar({ name, color = 'mint', size = '' }) { return <span className={`avatar avatar-${color} ${size}`}>{name.split(' ').map(part => part[0]).slice(0, 2).join('')}</span> }
function Progress({ value }) { return <div className="progress"><i style={{ width: `${value}%` }} /></div> }
function DemoJobsTable({ jobs, onApply, applied = [] }) { return <div className="table-wrap"><table><thead><tr><th>ROLE & ORGANIZATION</th><th>LOCATION</th><th>COMPENSATION</th><th>MATCH</th><th /></tr></thead><tbody>{jobs.map(job => <tr key={job.id}><td><div className="job-cell"><span className="hospital-logo">{job.org[0]}</span><div><b>{job.title}</b><small>{job.org}</small></div></div></td><td>{job.city}</td><td>{job.salary}</td><td><span className="match-badge">{job.match}%</span></td><td><button className="table-action" onClick={() => onApply ? onApply(job) : null}>{applied.some(item => item.job === job.title) ? 'Applied ✓' : 'View role →'}</button></td></tr>)}</tbody></table></div> }

function CandidateDashboard({ user, jobs, applications, onNavigate }) {
  const recommended = [...jobs].sort((a, b) => b.match - a.match).slice(0, 3)
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'GOOD MORNING' : hour < 17 ? 'GOOD AFTERNOON' : 'GOOD EVENING'
  return <><PageHeading eyebrow={`${greeting}, ${user.name.split(' ')[1]?.toUpperCase() || 'CLINICIAN'} ✦`} title="Your next chapter is taking shape." description="A quick look at your career journey and what could come next." action={<Button kind="outline" onClick={() => onNavigate('/profile')}>Edit my profile ↗</Button>} /><div className="stats-grid four"><Stat label="Profile strength" value={`${user.completion || 64}%`} change="12% this month" /><Stat label="Applications" value={applications.length} change="2 this week" tone="blue" /><Stat label="Shortlisted" value="4" change="1 new" tone="purple" /><Stat label="Profile views" value={user.experience === 'Experienced' ? '148' : '36'} change="18% this week" tone="peach" /></div><div className="dashboard-columns"><div className="main-column"><Panel title="Recommended for you" action={<button className="text-button" onClick={() => onNavigate('/jobs')}>See all roles →</button>}><div className="recommended-list">{recommended.map(job => <article className="recommended-job" key={job.id}><div className="job-card-top"><span className="hospital-logo">{job.org[0]}</span><Badge>{job.match}% match</Badge></div><h3>{job.title}</h3><p>{job.org} · {job.city}</p><div className="tag-row">{job.tags.map(tag => <span className="skill-tag" key={tag}>{tag}</span>)}</div><div className="recommended-foot"><b>{job.salary}</b><button onClick={() => onNavigate('/jobs')}>View role →</button></div></article>)}</div></Panel><Panel title="Your recent applications" action={<button className="text-button" onClick={() => onNavigate('/applications')}>View all →</button>}><div className="application-mini-list">{applications.slice(0, 3).map(item => <div className="application-mini" key={item.id}><span className="hospital-logo">{item.org[0]}</span><div><b>{item.job}</b><small>{item.org} · Applied {item.date}</small></div><Badge tone={item.status === 'Interview' ? 'blue' : 'mint'}>{item.status}</Badge></div>)}</div></Panel></div><aside className="right-column"><Panel title="Profile strength"><div className="profile-strength"><div className="strength-ring"><b>{user.completion || 64}%</b></div><div><b>Your profile is looking good</b><p>A few details can help you stand out to employers.</p></div></div><Progress value={user.completion || 64} /><button className="button button-soft button-block" onClick={() => onNavigate('/profile')}>Complete my profile →</button></Panel><Panel title="Your next steps"><div className="next-step"><span>01</span><div><b>Add your medical registration</b><small>Help employers verify your credentials</small></div><button onClick={() => onNavigate('/verification')}>→</button></div><div className="next-step"><span>02</span><div><b>Build your clinical resume</b><small>Create a tailored ATS-ready CV</small></div><button onClick={() => onNavigate('/resume')}>→</button></div></Panel><div className="dark-promo"><span>✦ CAREER TOOLKIT</span><h3>Your experience,<br />beautifully told.</h3><p>Turn your clinical profile into a resume that feels like you.</p><button onClick={() => onNavigate('/resume')}>Open resume builder →</button></div></aside></div></>
}

function FindJobs({ jobs, filters, setFilters, onApply, applications }) {
  const change = key => event => setFilters(current => ({ ...current, [key]: event.target.value }))
  return <><PageHeading eyebrow="OPPORTUNITIES FOR YOU" title="Find your next role." description="Good work starts with finding the right place to do it." action={<Button kind="outline">⌕ Saved searches</Button>} /><div className="job-search-bar"><span>⌕</span><input placeholder="Role, specialty, hospital or skill" value={filters.query} onChange={change('query')} /><select value={filters.location} onChange={change('location')}><option>Any location</option>{['Delhi', 'Gurugram', 'Noida'].map(city => <option key={city}>{city}</option>)}</select><select value={filters.specialty} onChange={change('specialty')}><option>All specialties</option>{['Medicine', 'Emergency', 'Cardiology', 'Critical Care'].map(value => <option key={value}>{value}</option>)}</select><select value={filters.type} onChange={change('type')}><option>Any type</option><option>Full time</option><option>Part time</option></select><button className="button button-primary">Search roles</button></div><div className="filter-row"><span><b>{jobs.length}</b> opportunities worth exploring</span><div>{['Recommended', 'Newest', 'Best match'].map(item => <button key={item} className={`filter-pill ${item === 'Recommended' ? 'selected' : ''}`}>{item}</button>)}</div></div><div className="job-results">{jobs.map(job => <article className="job-result" key={job.id}><div className="job-result-head"><span className="hospital-logo">{job.org[0]}</span><div><h3>{job.title}</h3><p>{job.org} <Badge>Verified</Badge></p></div><button className="save-job" onClick={event => { event.currentTarget.classList.toggle('saved'); event.currentTarget.textContent = event.currentTarget.classList.contains('saved') ? '♥' : '♡' }}>♡</button></div><div className="job-result-meta"><span>⌖ {job.city}</span><span>◷ {job.type}</span><span>₹ {job.salary}</span><span>◷ {job.posted}</span></div><div className="job-result-bottom"><div className="tag-row">{job.tags.map(tag => <span className="skill-tag" key={tag}>{tag}</span>)}</div><div className="job-actions"><span className="match-badge">{job.match}% profile match</span><Button onClick={() => onApply(job)}>{applications.some(item => item.job === job.title) ? 'Applied ✓' : 'Quick apply →'}</Button></div></div></article>)}</div>{jobs.length === 0 && <Empty title="No roles match those filters." action="Clear your search" onClick={() => setFilters({ query: '', location: 'Any location', specialty: 'All specialties', type: 'Any type' })} />}</>
}

function ApplicationsScreen({ applications, tab, setTab, onCancel }) {
  const views = ['All jobs', 'In progress', 'Interviews', 'Closed']
  const visible = applications.filter(item => tab === 'All jobs' || (tab === 'In progress' && ['Submitted', 'Under review', 'Shortlisted'].includes(item.status)) || (tab === 'Interviews' && item.status === 'Interview') || (tab === 'Closed' && ['Rejected', 'Withdrawn', 'Offer'].includes(item.status)))
  return <><PageHeading eyebrow="YOUR CAREER JOURNEY" title="My applications." description="Every opportunity you’ve pursued, all in one place." action={<Button kind="outline">Download report ↓</Button>} /><div className="stats-grid four compact-stats"><Stat label="Total applications" value={applications.length} /><Stat label="In review" value={applications.filter(x => x.status === 'Under review').length + 1} tone="blue" /><Stat label="Interviews" value={applications.filter(x => x.status === 'Interview').length} tone="purple" /><Stat label="Response rate" value="68%" tone="peach" /></div><div className="screen-tabs">{views.map(view => <button className={tab === view ? 'active' : ''} key={view} onClick={() => setTab(view)}>{view}<small>{view === 'All jobs' ? applications.length : view === 'Interviews' ? applications.filter(x => x.status === 'Interview').length : ''}</small></button>)}</div><div className="applications-layout"><div className="application-table-list">{visible.map((item, index) => <article className={`application-card ${index === 0 ? 'selected' : ''}`} key={item.id}><div className="application-card-head"><span className="hospital-logo">{item.org[0]}</span><div><h3>{item.job}</h3><p>{item.org} · {item.id}</p></div><Badge tone={item.status === 'Interview' ? 'blue' : item.status === 'Withdrawn' ? 'peach' : 'mint'}>{item.status}</Badge></div><div className="application-timeline">{['Applied', 'Review', 'Shortlisted', 'Interview'].map((step, index) => <span className={item.step >= index + 1 ? 'done' : ''} key={step}><i />{step}</span>)}</div><div className="application-card-foot"><span>Applied {item.date}</span><button className="text-button" onClick={() => onCancel(item.id)}>More options⌄</button></div></article>)}</div><aside className="panel application-detail"><span className="eyebrow">APPLICATION DETAILS</span><h3>{visible[0]?.job || 'Select an application'}</h3><p>{visible[0]?.org || 'Your application list is empty.'}</p>{visible[0] && <><div className="detail-item"><span>Current status</span><Badge tone="blue">{visible[0].status}</Badge></div><div className="detail-item"><span>Application ID</span><b>{visible[0].id}</b></div><div className="detail-item"><span>Last updated</span><b>Today, 10:42 AM</b></div><div className="detail-message"><b>Good progress!</b><p>Your application is moving forward. We’ll let you know when the employer shares an update.</p></div><Button kind="outline" onClick={() => onCancel(visible[0].id)}>Withdraw application</Button></>}</aside></div></>
}

function ProfileScreen({ user, notify }) {
  const [values, setValues] = useState({ name: user.name, specialty: user.specialty || 'General Medicine', qualification: user.qualification || 'MBBS', city: user.city || 'Delhi NCR', registration: 'UPMC/2019/4821', summary: 'Compassionate clinician focused on thoughtful, evidence-based care. Experienced in patient assessment, ward rounds and multidisciplinary collaboration.' })
  const [experiences, setExperiences] = useState([{
    id: 'initial-training',
    role: `${user.qualification || 'MBBS'} · ${user.specialty || 'General Medicine'}`,
    organization: 'Clinical training',
    location: user.city || 'Delhi NCR',
    startDate: '2022',
    endDate: '',
    current: true,
    description: 'Patient assessment, care coordination, clinical documentation and ward rounds.'
  }])
  const [experienceFormOpen, setExperienceFormOpen] = useState(false)
  const [experienceDraft, setExperienceDraft] = useState({ role: '', organization: '', location: '', startDate: '', endDate: '', current: false, description: '' })
  const [skills, setSkills] = useState(['Patient assessment', 'BLS', 'EMR charting', 'Ward rounds', 'Care coordination'])
  const [skillDraft, setSkillDraft] = useState('')
  const [skillFormOpen, setSkillFormOpen] = useState(false)
  const change = key => event => setValues(current => ({ ...current, [key]: event.target.value }))
  const updateExperience = key => event => setExperienceDraft(current => ({ ...current, [key]: event.target.type === 'checkbox' ? event.target.checked : event.target.value }))
  const saveExperience = event => {
    event.preventDefault()
    setExperiences(current => [{ ...experienceDraft, id: `${Date.now()}` }, ...current])
    setExperienceDraft({ role: '', organization: '', location: '', startDate: '', endDate: '', current: false, description: '' })
    setExperienceFormOpen(false)
    notify('Experience added to your profile')
  }
  const addSkill = event => {
    event?.preventDefault()
    const skill = skillDraft.trim()
    if (!skill) return
    if (skills.some(item => item.toLowerCase() === skill.toLowerCase())) {
      notify('That skill is already on your profile')
      return
    }
    setSkills(current => [...current, skill])
    setSkillDraft('')
    setSkillFormOpen(false)
  }
  return <>
    <PageHeading eyebrow="YOUR PROFESSIONAL IDENTITY" title="My profile." description="A living profile of your clinical experience, credentials and goals." action={<Button onClick={() => notify('Profile changes saved')}>Save changes ✓</Button>} />
    <div className="profile-layout"><div className="profile-main">
      <section className="profile-cover"><div className="cover-pattern">✳</div><Avatar name={values.name} size="avatar-large" /><div><Badge>● Profile visible to verified employers</Badge><h2>{values.name}</h2><p>{user.qualification || 'MBBS'} · {values.specialty} · {user.experience || 'Fresher'}</p><span>⌖ {values.city}</span></div><Button kind="outline" onClick={() => notify('Profile link copied')}>↗ Share profile</Button></section>
      <Panel title="About me" action={<button type="button" className="text-button" onClick={() => notify('Edit mode enabled')}>Edit</button>}><label className="field-label">Professional summary<textarea rows="4" value={values.summary} onChange={change('summary')} /></label></Panel>
      <Panel title="Clinical background" action={<button type="button" className="text-button" onClick={() => setExperienceFormOpen(open => !open)}>{experienceFormOpen ? 'Cancel' : '＋ Add experience'}</button>}>
        {experienceFormOpen && <form className="profile-entry-form" onSubmit={saveExperience}>
          <div className="form-grid">
            <label>Job title / clinical role<input required value={experienceDraft.role} onChange={updateExperience('role')} placeholder="e.g. Resident Medical Officer" /></label>
            <label>Hospital / organization<input required value={experienceDraft.organization} onChange={updateExperience('organization')} placeholder="e.g. City Care Hospital" /></label>
            <label>Location<input value={experienceDraft.location} onChange={updateExperience('location')} placeholder="City, state" /></label>
            <label>Start date<input required type="month" value={experienceDraft.startDate} onChange={updateExperience('startDate')} /></label>
            {!experienceDraft.current && <label>End date<input required type="month" value={experienceDraft.endDate} onChange={updateExperience('endDate')} /></label>}
            <label className="experience-current"><input type="checkbox" checked={experienceDraft.current} onChange={updateExperience('current')} /> I currently work here</label>
            <label className="wide">Description<textarea rows="3" value={experienceDraft.description} onChange={updateExperience('description')} placeholder="Describe your responsibilities, specialties and achievements" /></label>
          </div>
          <div className="profile-form-actions"><button type="button" className="button button-outline" onClick={() => setExperienceFormOpen(false)}>Cancel</button><button type="submit" className="button button-primary">Save experience</button></div>
        </form>}
        <div className="profile-experience-list">{experiences.map(item => <article className="profile-entry" key={item.id}><span className="hospital-logo">✚</span><div><b>{item.role}</b><small>{item.organization}{item.location ? ` · ${item.location}` : ''}</small><small>{item.startDate}{item.current ? ' – Present' : item.endDate ? ` – ${item.endDate}` : ''}</small>{item.description && <p>{item.description}</p>}</div></article>)}</div>
      </Panel>
      <Panel title="Skills & expertise"><div className="tag-row">{skills.map(tag => <span className="skill-tag" key={tag}>{tag} <button type="button" aria-label={`Remove ${tag}`} onClick={() => setSkills(current => current.filter(item => item !== tag))}>×</button></span>)}<button type="button" className="add-skill" onClick={() => setSkillFormOpen(open => !open)}>{skillFormOpen ? 'Cancel' : '＋ Add skill'}</button></div>
        {skillFormOpen && <form className="profile-skill-form" onSubmit={addSkill}><label htmlFor="profile-skill-input">Add a clinical skill</label><div><input id="profile-skill-input" autoFocus value={skillDraft} onChange={event => setSkillDraft(event.target.value)} placeholder="e.g. ECG interpretation" /><button className="button button-primary" type="submit" disabled={!skillDraft.trim()}>Add skill</button></div></form>}
      </Panel>
    </div><aside className="profile-side"><Panel title="Profile strength"><div className="strength-ring"><b>{user.completion || 64}%</b></div><p className="muted">You’re off to a good start. A few more details will help you stand out.</p><Progress value={user.completion || 64} /><div className="checklist-item done">✓ Add a professional photo</div><div className="checklist-item done">✓ Add your education</div><div className="checklist-item">○ Add your medical registration</div></Panel><Panel title="Credentials"><div className="credential-mini"><b>{values.registration}</b><small>Medical council registration</small><Badge tone="gold">Under review</Badge></div><button type="button" className="text-button" onClick={() => notify('Opening verification documents')}>Manage credentials →</button></Panel></aside></div>
  </>
}

function VerificationScreen({ docs, setDocs, fileName, setFileName, notify }) {
  const upload = event => { const name = event.target.files?.[0]?.name; if (!name) return; setFileName(name); setDocs(current => [...current, { name, kind: 'Additional document', status: 'Under review', date: 'Just now' }]); notify(`${name} added to demo documents`) }
  return <><PageHeading eyebrow="TRUSTED CREDENTIALS" title="Verification documents." description="Verified credentials help employers understand the care you’re ready to provide." action={<label className="button button-primary upload-button">＋ Upload document<input type="file" onChange={upload} hidden /></label>} /><div className="verification-banner"><span className="verification-symbol">✓</span><div><b>Your credentials help build trust.</b><p>Documents are reviewed by the MedAxis verification team. Your details stay private and are only shared with verified employers.</p></div><Badge tone="gold">2 of 3 verified</Badge></div><div className="verification-grid"><Panel title="Your documents" action={<span className="muted">{docs.length} files</span>}><div className="document-list">{docs.map((doc, index) => <div className="document-row" key={`${doc.name}-${index}`}><div className="file-icon">PDF</div><div className="document-info"><b>{doc.kind}</b><small>{doc.name} · Added {doc.date}</small></div><Badge tone={doc.status === 'Verified' ? 'mint' : doc.status === 'Action required' ? 'peach' : 'gold'}>{doc.status}</Badge><button className="icon-button" onClick={() => notify(`Previewing ${doc.name}`)}>↗</button></div>)}</div></Panel><aside className="panel upload-panel"><span className="upload-illustration">↑</span><h3>Add a credential</h3><p>Upload a clear scan or photo. PDF, JPG or PNG up to 10 MB.</p><select><option>Choose document type</option><option>Medical registration</option><option>Degree certificate</option><option>Experience letter</option></select><label className="button button-outline button-block upload-button">Choose file<input type="file" onChange={upload} hidden /></label><small>Documents are stored securely and never shared publicly.</small>{fileName && <b className="muted">{fileName}</b>}</aside></div><Panel title="Verification guide"><div className="guide-grid"><Feature icon="01" title="Upload" text="Add a clear copy of your degree or professional credential." /><Feature icon="02" title="We review" text="Our team checks the document and its issuing authority." /><Feature icon="03" title="Get recognized" text="Verified credentials appear on your professional profile." /></div></Panel></>
}

function ResumeScreen({ user, generated, setGenerated, notify }) {
  return <><PageHeading eyebrow="YOUR CLINICAL STORY, BEAUTIFULLY TOLD" title="AI Resume & ATS." description="Create a clear, professional resume that puts your care experience first." action={<Button kind="outline" onClick={() => notify('Your resume preview is ready')}>Preview resume ↗</Button>} /><div className="resume-banner"><div><Badge>✦ MEDAXIS CAREER TOOLKIT</Badge><h2>Your experience deserves<br />a <em>thoughtful introduction.</em></h2><p>Build an ATS-friendly clinical resume from your profile. Tailor it to a role, then export when you’re ready.</p><Button onClick={() => setGenerated(true)}>{generated ? 'Resume refreshed ✓' : 'Generate my resume →'}</Button></div><div className="resume-score"><div className="strength-ring"><b>82</b></div><b>ATS readiness</b><small>Strong foundation</small><Progress value={82} /></div></div><div className="resume-columns"><Panel title="Resume preview" action={<Badge>ATS-friendly</Badge>}><div className="resume-paper"><div className="resume-paper-head"><div><h2>{user.name}</h2><p>{user.qualification} · {user.specialty}</p></div><span>MEDAXIS<br />CLINICAL CV</span></div><p className="resume-contact">{user.city} · {user.email} · +91 98765 43210</p><h4>PROFESSIONAL SUMMARY</h4><p>Compassionate healthcare professional with a commitment to evidence-based care and positive patient outcomes. Experienced in clinical assessment, multidisciplinary collaboration and clear documentation.</p><h4>CLINICAL EXPERIENCE</h4><b>Resident Medical Officer</b><small>City General Hospital · 2022 – Present</small><p>Supported patient care across inpatient services, contributed to ward rounds and coordinated with multidisciplinary care teams.</p><h4>EDUCATION</h4><b>{user.qualification} · General Medicine</b><small>University of Health Sciences · 2022</small><h4>CORE SKILLS</h4><div className="tag-row">{['Patient assessment', 'BLS', 'EMR charting', 'Care coordination'].map(x => <span className="skill-tag" key={x}>{x}</span>)}</div></div></Panel><aside className="stack"><Panel title="Tailor for a role"><p className="muted">Choose a target role and we’ll highlight the most relevant experience.</p><label className="field-label">Target opportunity<select><option>Junior Resident – General Medicine</option><option>Medical Officer – Emergency</option><option>Senior Registrar – Internal Medicine</option></select></label><label className="field-label">Tone<select><option>Professional & warm</option><option>Concise and direct</option></select></label><Button kind="soft" onClick={() => { setGenerated(true); notify('Resume tailored for this role') }}>Tailor my resume ✦</Button></Panel><Panel title="ATS checklist"><div className="checklist-item done">✓ Clear section headings</div><div className="checklist-item done">✓ Relevant clinical keywords</div><div className="checklist-item done">✓ Contact details included</div><div className="checklist-item">○ Add one more clinical achievement</div></Panel></aside></div></>
}

function CommunityScreen({ posts, setPosts, postDraft, setPostDraft, postFilter, setPostFilter, notify }) {
  const publish = () => { if (!postDraft.body.trim()) return notify('Write a few words before sharing'); setPosts(current => [{ author: demoCandidate.name, role: `${demoCandidate.specialty} · Clinician`, time: 'Just now', text: postDraft.body, tags: ['Community'], likes: 0, comments: 0 }, ...current]); setPostDraft({ title: '', body: '' }); notify('Your post has been shared') }
  const visiblePosts = posts.filter(post => postFilter === 'All posts' || (postFilter === 'Clinical discussions' && post.tags.some(tag => /clinical|cardiology/i.test(tag))) || (postFilter === 'Career & learning' && /learning|career/i.test(`${post.text} ${post.tags.join(' ')}`)) || (postFilter === 'Nursing' && /nursing/i.test(`${post.role} ${post.text} ${post.tags.join(' ')}`)))
  return <><PageHeading eyebrow="A COMMUNITY THAT UNDERSTANDS YOUR WORK" title="MedCommunity." description="Good care grows when we learn from each other." action={<Button kind="outline" onClick={() => notify('Community guidelines opened')}>Community guidelines</Button>} /><div className="community-layout"><div className="community-main"><Panel title="Start a conversation"><div className="composer"><Avatar name={demoCandidate.name} /><div className="composer-body"><textarea rows="3" placeholder="Share a clinical insight, ask a question or celebrate a win..." value={postDraft.body} onChange={event => setPostDraft(current => ({ ...current, body: event.target.value }))} /><div className="composer-foot"><div><button onClick={() => notify('Image attachment is demo-only')}>▧ Photo</button><button onClick={() => notify('Add a topic to your post')}># Topic</button></div><Button onClick={publish}>Share post →</Button></div></div></div></Panel><div className="community-filters">{['All posts', 'Clinical discussions', 'Career & learning', 'Nursing'].map(item => <button className={postFilter === item ? 'active' : ''} key={item} onClick={() => setPostFilter(item)}>{item}</button>)}</div>{visiblePosts.map((post, index) => <article className="panel community-post" key={`${post.author}-${index}`}><div className="post-header"><Avatar name={post.author} color={index % 2 ? 'blue' : 'mint'} /><div><b>{post.author}</b><small>{post.role} · {post.time}</small></div><button className="icon-button" onClick={() => notify('Post options')}>•••</button></div><p>{post.text}</p><div className="tag-row">{post.tags.map(tag => <Badge key={tag}>{tag}</Badge>)}</div><div className="post-actions"><button onClick={event => { event.currentTarget.classList.toggle('liked'); notify('Appreciation added') }}>♡ {post.likes} Appreciate</button><button onClick={() => notify('Comments opened')}>☷ {post.comments} Comments</button><button onClick={() => notify('Post link copied')}>↗ Share</button></div></article>)}</div><aside className="community-side"><Panel title="Your community"><div className="community-number">1,240 <small>clinicians sharing ideas</small></div><Progress value={68} /><p className="muted">Your profile is helping you connect with peers in your specialty.</p><Button kind="soft" onClick={() => notify('Finding clinicians in your specialty')}>Explore your network →</Button></Panel><Panel title="Popular this week"><div className="topic-item"><Badge>Cardiology</Badge><span>128 conversations</span></div><div className="topic-item"><Badge tone="blue">Nursing</Badge><span>94 conversations</span></div><div className="topic-item"><Badge tone="purple">Career growth</Badge><span>72 conversations</span></div></Panel><div className="dark-promo"><span>COMMUNITY NOTE</span><p>Share knowledge, protect patient privacy. Keep all patient-identifying details out of posts.</p></div></aside></div></>
}

function SettingsScreen({ tab, setTab, activeSettings, setActiveSettings, user, notify }) {
  const sections = ['Account', 'Notifications', 'Privacy & visibility', 'Security', 'Appearance', 'Danger zone']
  const toggle = key => setActiveSettings(current => ({ ...current, [key]: !(current[key] ?? true) }))
  return <><PageHeading eyebrow="MAKE MEDAXIS YOURS" title="Settings." description="Your account, preferences and peace of mind." action={<Button onClick={() => notify('Settings saved')}>Save changes ✓</Button>} /><div className="settings-layout"><nav className="panel settings-nav">{sections.map((name, index) => <button className={`${tab === name ? 'active' : ''} ${name === 'Danger zone' ? 'danger-link' : ''}`} key={name} onClick={() => setTab(name)}><span>{['◉', '♧', '◈', '⬡', '◐', '⚠'][index]}</span>{name}</button>)}</nav><div className="settings-content">{tab === 'Account' && <><Panel title="Personal information"><div className="form-grid"><label>Full name<input defaultValue={user.name} /></label><label>Email address<input defaultValue={user.email} /></label><label>Mobile number<input defaultValue="+91 98765 43210" /></label><label>City<input defaultValue={user.city} /></label></div><p className="muted small">Changing your email address will require you to verify it again.</p></Panel><Panel title="Language & region"><div className="form-grid"><label>Language<select><option>English (India)</option><option>हिन्दी</option></select></label><label>Timezone<select><option>Asia/Kolkata (IST)</option></select></label></div></Panel></>}{tab === 'Notifications' && <Panel title="Your notifications"><p className="muted">Choose what you’d like to hear about from MedAxis.</p>{['New roles matching my specialty', 'Application status updates', 'Interview reminders', 'Credential verification updates', 'Community replies and mentions', 'Monthly career digest'].map(name => <SettingRow key={name} label={name} description="Choose whether we send you helpful updates about this." checked={activeSettings[name] ?? true} onChange={() => toggle(name)} />)}</Panel>}{tab === 'Privacy & visibility' && <Panel title="Who can see your profile"><p className="muted">You’re in control of how your professional information is shared.</p>{['Visible to verified healthcare employers', 'Show my full name on my profile', 'Let employers message me about roles', 'Show my profile in search results'].map(name => <SettingRow key={name} label={name} description="You can update this preference at any time." checked={activeSettings[name] ?? true} onChange={() => toggle(name)} />)}</Panel>}{tab === 'Security' && <><Panel title="Sign-in protection"><SettingRow label="Two-factor authentication" description="Add an extra layer of protection to your account." checked={activeSettings['Two-factor authentication'] ?? false} onChange={() => toggle('Two-factor authentication')} /><SettingRow label="New sign-in alerts" description="Get notified when your account is accessed on a new device." checked={activeSettings['New sign-in alerts'] ?? true} onChange={() => toggle('New sign-in alerts')} /></Panel><Panel title="Password"><div className="setting-row"><div><b>Change your password</b><small>Last updated recently</small></div><Button kind="outline" onClick={() => notify('Demo password reset link sent')}>Send reset link</Button></div></Panel><Panel title="Active sessions"><div className="setting-row"><div><b>Chrome · Windows 11</b><small>Noida, India · This device</small></div><Badge>Current session</Badge></div><div className="setting-row"><div><b>Safari · iPhone</b><small>Delhi, India · Yesterday</small></div><Button kind="outline" onClick={() => notify('Demo session revoked')}>Revoke</Button></div></Panel></>}{tab === 'Appearance' && <Panel title="Your workspace"><SettingRow label="Use compact spacing" description="Fit more information on each screen." checked={activeSettings['Use compact spacing'] ?? false} onChange={() => toggle('Use compact spacing')} /><SettingRow label="Reduce motion" description="Use fewer animations across the interface." checked={activeSettings['Reduce motion'] ?? false} onChange={() => toggle('Reduce motion')} /></Panel>}{tab === 'Danger zone' && <Panel title="Account actions"><div className="danger-panel"><b>Close your MedAxis account</b><p>This demo action does not delete data. In a live account, you’ll be asked to confirm before proceeding.</p><Button kind="danger" onClick={() => notify('Account closure is disabled in this demo')}>Request account closure</Button></div></Panel>}</div></div></>
}
function SettingRow({ label, description, checked, onChange }) { return <div className="setting-row"><div><b>{label}</b><small>{description}</small></div><button role="switch" aria-checked={checked} className={`switch ${checked ? 'on' : ''}`} onClick={onChange}><i /></button></div> }

function SupportScreen({ sent, setSent }) {
  return <><PageHeading eyebrow="WE’RE HERE TO HELP" title="Support." description="Tell us what’s on your mind. A real person from our team will be glad to help." /><div className="support-layout"><div className="support-options"><Panel title="How can we help?"><div className="support-topic"><span className="support-topic-icon mint">◈</span><div><b>Account & profile</b><small>Sign-in, profile details and account access</small></div><span>→</span></div><div className="support-topic"><span className="support-topic-icon blue">✓</span><div><b>Verification & documents</b><small>Credential review and document uploads</small></div><span>→</span></div><div className="support-topic"><span className="support-topic-icon purple">✦</span><div><b>Jobs & applications</b><small>Finding a role and application updates</small></div><span>→</span></div><div className="support-topic"><span className="support-topic-icon peach">◎</span><div><b>Community</b><small>Posting, safety and community guidelines</small></div><span>→</span></div></Panel><div className="contact-card"><span>✉</span><div><b>Prefer email?</b><p>Our team is available Monday to Friday, 9 AM–6 PM IST.</p><a href="mailto:hello@medaxis.example">hello@medaxis.example</a></div></div></div><form className="panel support-form" onSubmit={event => { event.preventDefault(); setSent(true) }}><h2>Send us a message</h2>{sent && <div className="success-alert">Thanks for reaching out. We’ll be in touch soon.</div>}<label>Your name<input defaultValue={demoCandidate.name} /></label><label>Email address<input type="email" defaultValue={demoCandidate.email} /></label><label>What can we help with?<select><option>Choose a topic</option><option>Account & profile</option><option>Verification & documents</option><option>Jobs & applications</option></select></label><label>How can we help?<textarea rows="5" placeholder="Share a few details so we can point you in the right direction..." /></label><Button type="submit">Send message →</Button><small className="muted">Demo mode: your message is not sent to a support team.</small></form></div></>
}

function EmployerDashboard({ jobs, applicants, onNavigate }) {
  return <><PageHeading eyebrow="APOLLO MEDCARE · EMPLOYER WORKSPACE" title="Good morning, hiring team." description="Here’s what’s happening across your clinical hiring today." action={<Button onClick={() => onNavigate('/employer/post-job')}>＋ Post a job</Button>} /><div className="stats-grid four"><Stat label="Active job posts" value={jobs.length} change="2 this month" /><Stat label="New applicants" value={applicants} change="8 this week" tone="blue" /><Stat label="Interviews scheduled" value="6" change="2 upcoming" tone="purple" /><Stat label="Time to hire" value="18 days" change="4 days faster" tone="peach" /></div><div className="dashboard-columns employer-dash"><div className="main-column"><Panel title="Your open roles" action={<button className="text-button" onClick={() => onNavigate('/employer/jobs')}>Manage posts →</button>}><div className="table-wrap"><table><thead><tr><th>ROLE</th><th>STATUS</th><th>APPLICANTS</th><th>POSTED</th><th /></tr></thead><tbody>{jobs.slice(0, 4).map((job, index) => <tr key={job.id}><td><b>{job.title}</b><small className="table-sub">{job.city} · {job.type}</small></td><td><Badge>{job.status}</Badge></td><td><b>{[18, 12, 9, 6][index]}</b> <span className="muted">applicants</span></td><td>{job.posted}</td><td><button className="table-action" onClick={() => onNavigate('/employer/applicants')}>Review →</button></td></tr>)}</tbody></table></div></Panel><Panel title="Hiring activity"><MiniBars values={[42, 68, 51, 82, 61, 93, 76]} labels={['M', 'T', 'W', 'T', 'F', 'S', 'S']} /></Panel></div><aside className="right-column"><Panel title="Needs your attention"><div className="next-step"><span>!</span><div><b>8 new applicants</b><small>Across 3 clinical openings</small></div><button onClick={() => onNavigate('/employer/applicants')}>→</button></div><div className="next-step"><span>◷</span><div><b>2 interviews tomorrow</b><small>Confirm your availability</small></div><button onClick={() => onNavigate('/employer/offers')}>→</button></div></Panel><div className="dark-promo"><span>HIRING INSIGHT</span><h3>Good teams start<br />with good matches.</h3><p>Your roles are reaching the right clinical talent.</p><button onClick={() => onNavigate('/employer/analytics')}>View hiring insights →</button></div></aside></div></>
}

function ManageJobs({ jobs, onNavigate, setJobs, notify }) {
  const [tab, setTab] = useState('All jobs')
  const toggle = id => setJobs(current => current.map(job => job.id === id ? { ...job, status: job.status === 'Active' ? 'Paused' : 'Active' } : job))
  return <><PageHeading eyebrow="YOUR OPEN OPPORTUNITIES" title="Manage job posts." description="Keep your roles up to date and find the right clinicians for your team." action={<Button onClick={() => onNavigate('/employer/post-job')}>＋ Post a job</Button>} /><div className="stats-grid three"><Stat label="Active posts" value={jobs.filter(job => job.status === 'Active').length} /><Stat label="Total applicants" value="45" tone="blue" /><Stat label="Views this month" value="1,284" tone="purple" /></div><div className="screen-tabs">{['All jobs', 'Active', 'Paused', 'Closed'].map(item => <button key={item} className={tab === item ? 'active' : ''} onClick={() => setTab(item)}>{item}</button>)}</div><Panel title="Your openings" action={<label className="table-search">⌕ <input placeholder="Search your jobs" /></label>}><div className="table-wrap"><table><thead><tr><th>JOB TITLE</th><th>STATUS</th><th>APPLICANTS</th><th>VIEWS</th><th>POSTED</th><th>ACTIONS</th></tr></thead><tbody>{jobs.filter(job => tab === 'All jobs' || job.status === tab).map((job, index) => <tr key={job.id}><td><b>{job.title}</b><small className="table-sub">{job.city} · {job.salary}</small></td><td><Badge tone={job.status === 'Active' ? 'mint' : 'gold'}>{job.status}</Badge></td><td>{[18, 12, 9, 6][index % 4]}</td><td>{[342, 211, 186, 98][index % 4]}</td><td>{job.posted}</td><td><button className="table-action" onClick={() => onNavigate('/employer/applicants')}>Applicants →</button><button className="icon-button" onClick={() => toggle(job.id)}>{job.status === 'Active' ? 'Ⅱ' : '▶'}</button><button className="icon-button" onClick={() => notify(`Editing ${job.title}`)}>•••</button></td></tr>)}</tbody></table></div></Panel><div className="notice-banner"><b>Need a hand writing your next role?</b><span>Our hiring guide can help you reach the right people.</span><button className="text-button" onClick={() => notify('Hiring guide opened')}>Explore the guide →</button></div></>
}

function ApplicantsScreen({ jobs, selected, setSelected, notify }) {
  const [items, setItems] = useState(candidates)
  const [query, setQuery] = useState('')
  const [jobFilter, setJobFilter] = useState('all')
  const [verifiedOnly, setVerifiedOnly] = useState(true)
  const [view, setView] = useState('Kanban')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(25)
  const updateStage = (candidate, status) => {
    setItems(current => current.map(person => person.name === candidate.name ? { ...person, status } : person))
    setSelected(current => current?.name === candidate.name ? { ...current, status } : current)
  }
  const visibleApplicants = items.filter(person => {
    const matchesText = `${person.name} ${person.title} ${person.specialty} ${person.location}`.toLowerCase().includes(query.toLowerCase())
    const matchesJob = jobFilter === 'all' || person.appliedFor === jobFilter
    return matchesText && matchesJob && (!verifiedOnly || person.verified)
  })
  const candidateCount = visibleApplicants.length
  const pageCount = Math.max(1, Math.ceil(candidateCount / pageSize))
  const currentPage = Math.min(page, pageCount)
  const paginatedApplicants = visibleApplicants.slice((currentPage - 1) * pageSize, currentPage * pageSize)
  const stages = applicantStages
  const selectedJob = jobs.find(job => job.title === jobFilter)
  const downloadCv = candidate => {
    const cv = [
      candidate.name,
      candidate.title,
      `${candidate.specialty} · ${candidate.location}`,
      `Experience: ${candidate.exp}`,
      `Applied for: ${candidate.appliedFor}`,
      `Credential status: ${candidate.verified ? 'Verified' : 'Pending verification'}`,
      `MedAxis match: ${candidate.score}`,
      '',
      'This is a demo CV summary generated for the MedAxis prototype.'
    ].join('\n')
    const url = URL.createObjectURL(new Blob([cv], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `${candidate.name.replace(/[^a-z0-9]+/gi, '-')}-demo-cv.txt`
    link.click()
    URL.revokeObjectURL(url)
    notify(`Demo CV downloaded for ${candidate.name}`)
  }
  const advanceCandidate = candidate => {
    const index = stages.indexOf(candidate.status)
    if (index < 0 || index >= stages.length - 2) return
    updateStage(candidate, stages[index + 1])
    notify(`${candidate.name} moved to ${stages[index + 1]}`)
  }
  const rejectCandidate = candidate => {
    updateStage(candidate, 'Rejected')
    notify(`${candidate.name} marked as rejected`)
  }
  return <>
    <PageHeading eyebrow="CANDIDATE PIPELINE" title="Applicants." description={`${candidateCount} candidates · Review applicants for all your roles in one place.`} action={<Button kind="outline" onClick={() => notify('Applicant list exported in demo')}>Export candidates ↓</Button>} />
    <div className="applicant-toolbar">
      <label className="applicant-search"><span>⌕</span><input value={query} onChange={event => { setQuery(event.target.value); setPage(1) }} placeholder="Search name, specialty..." /></label>
      <select aria-label="Filter applicants by job post" className="applicant-job-filter" value={jobFilter} onChange={event => { setJobFilter(event.target.value); setPage(1) }}><option value="all">All job posts</option>{jobs.map(job => <option value={job.title} key={job.id}>{job.title}</option>)}</select>
      <div className="applicant-view-switch" role="group" aria-label="Applicant view">{['Kanban', 'List'].map(option => <button type="button" className={view === option ? 'active' : ''} key={option} onClick={() => setView(option)}>{option}</button>)}</div>
    </div>
    <div className="applicant-filter-row"><label><input type="checkbox" checked={verifiedOnly} onChange={event => { setVerifiedOnly(event.target.checked); setPage(1) }} /> Show only credential-verified candidates</label><span>{selectedJob ? `Job post: ${selectedJob.title}` : 'Showing candidates across all job posts'}</span></div>
    <div className={`applicant-workspace ${selected ? 'with-profile' : ''}`}>
      <div className="applicant-results">
        {view === 'Kanban'
          ? <div className="applicant-kanban">{stages.map(stage => {
            const stageCandidates = paginatedApplicants.filter(person => person.status === stage)
            return <section className="applicant-stage" key={stage}><header><h3>{stage}</h3><span>{stageCandidates.length}</span></header><div className="applicant-stage-cards">{stageCandidates.map(candidate => <article className={`applicant-card ${selected?.name === candidate.name ? 'selected' : ''}`} key={candidate.name} onClick={() => setSelected(candidate)}><div className="applicant-card-heading"><Avatar name={candidate.name} color={candidate.color} /><div><b>{candidate.name}</b><small>{candidate.exp}</small></div></div><p>{candidate.specialty}</p><div className="applicant-card-badges"><Badge>{candidate.score}</Badge><Badge tone={candidate.verified ? 'mint' : 'gold'}>{candidate.verified ? '✓ Verified' : 'Unverified'}</Badge></div><select aria-label={`Move ${candidate.name} to stage`} value={candidate.status} onClick={event => event.stopPropagation()} onChange={event => updateStage(candidate, event.target.value)}>{stages.map(item => <option key={item}>{item}</option>)}</select></article>)}</div></section>
          })}{candidateCount === 0 && <div className="applicant-empty">No applicants match these filters.</div>}</div>
          : <div className="applicant-list panel"><div className="table-wrap"><table><thead><tr><th>CANDIDATE</th><th>APPLIED FOR</th><th>EXP</th><th>MATCH</th><th>STAGE</th><th>APPLIED</th><th /></tr></thead><tbody>{paginatedApplicants.map(candidate => <tr className={selected?.name === candidate.name ? 'selected-row' : ''} key={candidate.name} onClick={() => setSelected(candidate)}><td><div className="applicant-person"><Avatar name={candidate.name} color={candidate.color} /><span><b>{candidate.name}</b><small>{candidate.title} · {candidate.location}</small></span><Badge tone={candidate.verified ? 'mint' : 'gold'}>{candidate.verified ? '✓' : 'Unverified'}</Badge></div></td><td>{candidate.appliedFor}</td><td>{candidate.exp}</td><td><b className="applicant-match">{candidate.score}</b></td><td>{candidate.status}</td><td>{candidate.applied}</td><td><button className="button button-outline" onClick={event => { event.stopPropagation(); setSelected(candidate) }}>Open</button></td></tr>)}</tbody></table>{candidateCount === 0 && <div className="applicant-empty">No applicants match these filters.</div>}</div></div>}
      </div>
      {selected && <CandidateProfilePanel candidate={selected} stages={stages} onClose={() => setSelected(null)} onStage={status => { updateStage(selected, status); notify(`${selected.name} moved to ${status}`) }} onAdvance={() => advanceCandidate(selected)} onReject={() => rejectCandidate(selected)} onDownload={() => downloadCv(selected)} notify={notify} />}
    </div>
    <div className="applicant-pagination"><span>Showing {candidateCount ? (currentPage - 1) * pageSize + 1 : 0}–{Math.min(currentPage * pageSize, candidateCount)} of {candidateCount} candidates</span><label>Rows per page<select value={pageSize} onChange={event => { setPageSize(Number(event.target.value)); setPage(1) }}><option value={10}>10</option><option value={25}>25</option><option value={50}>50</option><option value={100}>100</option></select></label><div><button type="button" className="button button-outline" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>Previous</button><span>Page {currentPage} of {pageCount}</span><button type="button" className="button button-outline" disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)}>Next</button></div></div>
  </>
}

function CandidateProfilePanel({ candidate, stages, onClose, onStage, onAdvance, onReject, onDownload, notify }) {
  const nextStageIndex = stages.indexOf(candidate.status) + 1
  const nextStage = stages[nextStageIndex]
  return <aside className="candidate-profile-panel">
    <header className="candidate-profile-header"><h2>Candidate profile</h2><Badge tone={candidate.verified ? 'mint' : 'gold'}>{candidate.verified ? '✓ VERIFIED' : 'PENDING'}</Badge><button type="button" className="icon-button" aria-label="Close candidate profile" onClick={onClose}>×</button></header>
    <div className="candidate-profile-body">
      <div className="candidate-profile-identity"><Avatar name={candidate.name} color={candidate.color} size="avatar-large" /><div><h3>{candidate.name}</h3><p>{candidate.title} · {candidate.exp}</p><strong>{candidate.specialty}</strong></div></div>
      <div className="candidate-profile-stats"><div><small>AI match</small><b>{candidate.score}</b></div><div><small>Applied</small><b>{candidate.applied}</b></div></div>
      <section className="candidate-profile-section"><span className="eyebrow">APPLIED FOR</span><p>{candidate.appliedFor} · {candidate.location}</p></section>
      <section className="candidate-profile-section"><span className="eyebrow">CREDENTIALS</span><div className="candidate-credential"><span>PDF</span><div><b>{candidate.title} certificate</b><small>{candidate.verified ? 'Verified by MedAxis' : 'Awaiting verification'}</small></div><Badge tone={candidate.verified ? 'mint' : 'gold'}>{candidate.verified ? 'VERIFIED' : 'PENDING'}</Badge></div><div className="candidate-credential"><span>PDF</span><div><b>Council registration</b><small>{candidate.verified ? 'Active licence' : 'Not verified'}</small></div><Badge tone={candidate.verified ? 'mint' : 'gold'}>{candidate.verified ? 'VERIFIED' : 'PENDING'}</Badge></div><div className="candidate-highlight">Clinical skills and experience match this role.</div></section>
      <section className="candidate-profile-section"><span className="eyebrow">MOVE TO STAGE</span><div className="candidate-stage-buttons">{stages.map(stage => <button type="button" className={`${candidate.status === stage ? 'active' : ''} ${stage === 'Rejected' ? 'rejected-stage' : ''}`} key={stage} onClick={() => onStage(stage)}>{stage}</button>)}</div><button type="button" className="button button-primary candidate-advance" disabled={!nextStage || candidate.status === 'Hired' || candidate.status === 'Rejected'} onClick={onAdvance}>→ Advance to next stage</button></section>
      <div className="candidate-profile-actions"><Button kind="outline" onClick={() => notify(`Interview scheduling opened for ${candidate.name}`)}>▦ Schedule interview</Button><Button kind="outline" onClick={() => notify(`Message composer opened for ${candidate.name}`)}>▤ Message</Button><Button kind="outline" onClick={onDownload}>▤ Download CV</Button><Button kind="danger" onClick={onReject}>× Reject</Button></div>
      <section className="candidate-profile-section candidate-screening-summary"><h3>Screening summary</h3><ul><li>✓ Specialty match: <b>{candidate.specialty}</b></li><li>✓ {candidate.exp} relevant experience</li><li>{candidate.verified ? '✓ Council licence verified' : '⚠ Council licence verification pending'}</li><li>✓ Applied {candidate.applied}</li><li>⚠ Review credentials and CV before making a decision</li></ul></section>
    </div>
  </aside>
}

function OffersScreen({ notify }) {
  const [tab, setTab] = useState('All offers')
  const [offers, setOffers] = useState([{ name: 'Dr. Ananya Sharma', role: 'Senior Registrar – Internal Medicine', date: 'Sent 12 Dec', status: 'Awaiting response' }, { name: 'Dr. Rahul Menon', role: 'Emergency Medical Officer', date: 'Accepted 10 Dec', status: 'Accepted' }, { name: 'Dr. Sana Iqbal', role: 'Consultant – General Medicine', date: 'Draft', status: 'Draft' }])
  const visibleOffers = offers.filter(offer => tab === 'All offers' || (tab === 'Drafts' && offer.status === 'Draft') || (tab === 'Awaiting response' && offer.status === 'Awaiting response') || (tab === 'Accepted' && offer.status === 'Accepted'))
  return <><PageHeading eyebrow="FROM GREAT MATCH TO GREAT TEAM" title="Offers & hiring." description="Keep candidate conversations, offers and hiring steps moving forward." action={<Button onClick={() => notify('Select a candidate to create a new offer')}>＋ Create offer</Button>} /><div className="stats-grid four"><Stat label="Offers this month" value="12" change="3 this week" /><Stat label="Accepted" value="8" tone="blue" /><Stat label="Awaiting response" value="3" tone="purple" /><Stat label="Acceptance rate" value="82%" tone="peach" /></div><div className="screen-tabs">{['All offers', 'Drafts', 'Awaiting response', 'Accepted'].map(item => <button key={item} className={tab === item ? 'active' : ''} onClick={() => setTab(item)}>{item}</button>)}</div><Panel title="Recent offers"><div className="table-wrap"><table><thead><tr><th>CANDIDATE</th><th>ROLE</th><th>OFFER DATE</th><th>STATUS</th><th /></tr></thead><tbody>{visibleOffers.map((offer, index) => <tr key={offer.name}><td><div className="person-cell"><Avatar name={offer.name} color={index ? 'blue' : 'mint'} /><b>{offer.name}</b></div></td><td>{offer.role}</td><td>{offer.date}</td><td><Badge tone={offer.status === 'Accepted' ? 'mint' : offer.status === 'Draft' ? 'gold' : 'blue'}>{offer.status}</Badge></td><td><button className="table-action" onClick={() => notify(`${offer.status}: ${offer.name}`)}>{offer.status === 'Draft' ? 'Continue →' : 'View details →'}</button></td></tr>)}</tbody></table></div></Panel><div className="offer-steps"><h3>Your hiring journey</h3><div className="journey-step done"><b>01</b><span>Review applicants</span></div><div className="journey-step done"><b>02</b><span>Meet your shortlist</span></div><div className="journey-step active"><b>03</b><span>Make an offer</span></div><div className="journey-step"><b>04</b><span>Welcome them aboard</span></div></div></>
}

function PostJobScreen({ data, setData, onSubmit }) {
  const update = key => event => setData(current => ({ ...current, [key]: event.target.value }))
  const specialties = jobSpecialtiesByCategory[data.category] || []
  return <><PageHeading eyebrow="REACH GREAT CLINICAL TALENT" title="Post a job." description="A clear, thoughtful role description helps the right candidates see themselves on your team." action={<Badge>Draft saved locally</Badge>} /><form className="post-job-layout" onSubmit={onSubmit}><div className="post-job-main"><Panel title="The opportunity"><div className="form-grid"><label className="wide">Job title<input required value={data.title} onChange={update('title')} placeholder="e.g. Senior Registrar – General Medicine" /></label><label>Candidate category<select required value={data.category} onChange={event => setData(current => ({ ...current, category: event.target.value, specialty: '' }))}><option value="">Choose a category</option>{jobCategories.map(category => <option key={category}>{category}</option>)}</select></label><label>Specialty / role<select required disabled={!data.category} value={data.specialty} onChange={update('specialty')}><option value="">{data.category ? 'Choose a specialty or role' : 'Choose a category first'}</option>{specialties.map(specialty => <option key={specialty}>{specialty}</option>)}</select></label><label>Location<input value={data.city} onChange={update('city')} placeholder="Delhi NCR" /></label><label>Employment type<select value={data.employmentType} onChange={update('employmentType')}><option>Full time</option><option>Part time</option><option>Contract</option></select></label><label>Shift<select required value={data.shift} onChange={update('shift')}><option value="">Select shift</option><option value="Day">Day</option><option value="Night">Night</option><option value="Rotational">Rotational</option><option value="On-call">On-call</option></select></label><label>Salary range<input value={data.salary} onChange={update('salary')} placeholder="e.g. ₹80,000 – ₹1,20,000 / month" /></label><label className="wide">About the role<textarea rows="5" value={data.description} onChange={update('description')} placeholder="Describe the role, the care team and what a good day looks like..." /></label><label className="wide">What you’re looking for<textarea rows="4" placeholder="Qualifications, experience, skills and clinical interests..." /></label></div></Panel><Panel title="Help candidates discover this role"><div className="form-grid"><label>Experience level<select><option>Any experience level</option><option>Early career</option><option>Experienced</option></select></label><label>Open positions<input type="number" defaultValue="1" min="1" /></label><label className="wide">Skills & keywords<input placeholder="Add skills separated by commas" /></label></div></Panel></div><aside className="stack"><div className="panel publish-card"><span className="eyebrow">READY WHEN YOU ARE</span><h3>Good people are looking for good teams.</h3><p>Review your post before publishing. You can edit or pause it at any time.</p><div className="publish-fact"><span>Organization</span><b>{demoEmployer.name}</b></div><div className="publish-fact"><span>Visibility</span><b>Verified clinicians</b></div><Button type="submit">Publish job post →</Button><Button kind="outline" type="button">Save draft</Button></div><Panel title="Writing a great role"><div className="checklist-item done">✓ Use a clear, specific title</div><div className="checklist-item">○ Share your care team’s approach</div><div className="checklist-item">○ Include salary expectations</div><div className="checklist-item">○ Describe the first 90 days</div></Panel></aside></form></>
}

function CompanyScreen({ profile, setProfile, notify }) {
  const setField = key => event => setProfile(current => ({ ...current, [key]: event.target.value }))
  const activeBusinessDetails = profile.businessDetails?.[profile.businessCategory] || {}
  const updateBusinessDetail = (key, value) => setProfile(current => ({
    ...current,
    businessDetails: { ...current.businessDetails, [current.businessCategory]: { ...(current.businessDetails?.[current.businessCategory] || {}), [key]: value } }
  }))
  const toggleBusinessDetail = key => value => {
    const selected = activeBusinessDetails[key] || []
    updateBusinessDetail(key, selected.includes(value) ? selected.filter(item => item !== value) : [...selected, value])
  }
  const categories = businessTypes.map(([name]) => name)
  const categoryConfig = businessCategoryConfig[profile.businessCategory] || defaultBusinessCategoryConfig
  return <>
    <PageHeading eyebrow="YOUR ORGANIZATION ON MEDAXIS" title="Company profile." description="Manage the business details clinicians see when they discover your organization." action={<Button onClick={() => notify('Company profile updated')}>Save changes ✓</Button>} />
    <div className="company-layout"><div className="company-main">
      <section className="company-cover"><span className="company-logo">{(profile.businessName || 'M').slice(0, 1).toUpperCase()}</span><div><Badge>✓ Employer profile</Badge><h2>{profile.businessName || 'Your organization'}</h2><p>{activeBusinessDetails.organizationType || profile.businessCategory} · {profile.address || 'Add business address'}</p></div><Button kind="outline" onClick={() => notify('Previewing public profile')}>Preview profile ↗</Button></section>
      <Panel title="Business details"><div className="form-grid">
        <label>Business category<select value={profile.businessCategory} onChange={setField('businessCategory')}>{categories.map(item => <option key={item}>{item}</option>)}</select></label>
        <label>Business / organization name<input value={profile.businessName} onChange={setField('businessName')} /></label>
        <BusinessCategoryFields category={profile.businessCategory} values={activeBusinessDetails} onChange={updateBusinessDetail} />
        <label>Organization size<select value={profile.staffCount} onChange={setField('staffCount')}>{['1 – 3 staff', '4 – 10 staff', '11 – 25 staff', '26 – 50 staff', '51 – 200 staff', '201 – 1,000 staff', '1,000+ staff', '1,000–5,000 employees', '5,000+ employees'].map(item => <option key={item}>{item}</option>)}</select></label>
        <label>Year established<input inputMode="numeric" maxLength="4" value={profile.establishedYear} onChange={setField('establishedYear')} /></label>
        <label>GSTIN<input value={profile.gstin} onChange={setField('gstin')} /></label>
        <label>Website<input type="url" value={profile.website} onChange={setField('website')} placeholder="https://" /></label>
        <label>Hiring contact person<input value={profile.hiringContact} onChange={setField('hiringContact')} /></label>
        <label>Contact phone<input value={profile.contactPhone} onChange={setField('contactPhone')} /></label>
        <label>Contact email<input type="email" value={profile.contactEmail} onChange={setField('contactEmail')} /></label>
        <label className="wide">Business address<input value={profile.address} onChange={setField('address')} /></label>
        <label className="wide">About your organization<textarea rows="4" value={profile.description} onChange={setField('description')} /></label>
      </div></Panel>
      <Panel title="Certifications & hiring">
        <div className="company-choice-group"><b>Certifications / accreditation</b><div className="business-chip-list">{categoryConfig.certifications.map(item => <button type="button" key={item} className={`business-chip ${(activeBusinessDetails.certifications || []).includes(item) ? 'selected' : ''}`} onClick={toggleBusinessDetail('certifications')}>{item}</button>)}</div></div>
        <div className="company-choice-group"><b>Roles you hire for</b><div className="business-chip-list">{categoryConfig.roles.map(item => <button type="button" key={item} className={`business-chip ${(activeBusinessDetails.hiringRoles || []).includes(item) ? 'selected' : ''}`} onClick={toggleBusinessDetail('hiringRoles')}>{item}</button>)}</div></div>
        <label className="business-upload"><span>⇧</span><span><b>Supporting document</b><small>{profile.supportingDocument || categoryConfig.documentHelp || 'Upload relevant business registration, licence or accreditation documents'}</small></span><strong>{profile.supportingDocument ? 'REPLACE' : 'UPLOAD'}</strong><input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={event => setProfile(current => ({ ...current, supportingDocument: event.target.files?.[0]?.name || current.supportingDocument }))} /></label>
      </Panel>
      <Panel title="Careers & culture"><label className="field-label">What makes your team a great place to work?<textarea rows="4" value={profile.culture} onChange={setField('culture')} placeholder="Share your approach to learning, patient care and clinician wellbeing..." /></label></Panel>
    </div><aside className="stack"><Panel title="Trust & verification"><div className="verification-score"><span>✓</span><div><b>Business details added</b><small>Credentials are demo profile information</small></div></div><div className="checklist-item done">✓ Business category and organization details</div><div className="checklist-item done">✓ Hiring contact information</div><div className="checklist-item done">✓ Certifications and hiring roles</div></Panel><Panel title="Public profile strength"><div className="strength-ring"><b>86%</b></div><Progress value={86} /><p className="muted">Complete your organization details to help clinicians learn about your team.</p><Button kind="outline" onClick={() => notify('Choose a team photo')}>＋ Add a photo</Button></Panel></aside></div>
  </>
}

function AnalyticsScreen() {
  return <><PageHeading eyebrow="A CLEARER VIEW OF YOUR HIRING" title="Hiring analytics." description="Understand what’s working and where your team can find its next great match." action={<Button kind="outline">Last 30 days⌄</Button>} /><div className="stats-grid four"><Stat label="Role views" value="4,820" change="18% vs last month" /><Stat label="Applications" value="284" change="12% vs last month" tone="blue" /><Stat label="Interview rate" value="34%" change="6% vs last month" tone="purple" /><Stat label="Average time to hire" value="18 days" change="4 days faster" tone="peach" /></div><div className="analytics-layout"><Panel title="Hiring activity" action={<span className="muted">Applications received · weekly</span>}><LargeChart /></Panel><aside className="stack"><Panel title="Where candidates find you"><div className="source-row"><span>Job search</span><Progress value={68} /><b>68%</b></div><div className="source-row"><span>Recommendations</span><Progress value={47} /><b>47%</b></div><div className="source-row"><span>Employer profile</span><Progress value={29} /><b>29%</b></div><div className="source-row"><span>Community</span><Progress value={18} /><b>18%</b></div></Panel><Panel title="Top-performing roles"><div className="rank-row"><b>01</b><span>Senior Registrar<br /><small>Internal Medicine</small></span><Badge>94% match</Badge></div><div className="rank-row"><b>02</b><span>Emergency Medical Officer<br /><small>Emergency Medicine</small></span><Badge tone="blue">88% match</Badge></div></Panel></aside></div><Panel title="Candidate journey"><div className="journey-funnel"><div><b>1,842</b><small>Role views</small></div><span>→</span><div><b>284</b><small>Applications</small></div><span>→</span><div><b>96</b><small>Shortlisted</small></div><span>→</span><div><b>42</b><small>Interviews</small></div><span>→</span><div><b>18</b><small>Offers</small></div></div></Panel></>
}

function AdminDashboard({ users, docs, onNavigate }) {
  return <><PageHeading eyebrow="MEDAXIS TRUST & SAFETY" title="Good morning, team." description="A healthier platform starts with thoughtful review and clear decisions." action={<Badge tone="mint">● All systems healthy</Badge>} /><div className="stats-grid four"><Stat label="Pending verifications" value={docs.filter(doc => doc.status !== 'Verified').length} change="6 new today" /><Stat label="Active clinicians" value="12,408" change="8% this month" tone="blue" /><Stat label="Verified employers" value="86" change="4 this month" tone="purple" /><Stat label="Open support cases" value="14" change="3 urgent" tone="peach" /></div><div className="dashboard-columns"><div className="main-column"><Panel title="Needs review" action={<button className="text-button" onClick={() => onNavigate('/admin/verification')}>Review queue →</button>}><div className="review-queue">{docs.filter(doc => doc.status !== 'Verified').slice(0, 4).map((doc, index) => <div className="review-row" key={doc.name}><span className="file-icon">{index === 1 ? 'ORG' : 'PDF'}</span><div><b>{index === 1 ? 'Apollo MedCare · NABH certificate' : doc.kind}</b><small>{index === 1 ? 'Employer verification' : doc.name} · Submitted today</small></div><Badge tone="gold">Pending review</Badge><button className="table-action" onClick={() => onNavigate('/admin/verification')}>Review →</button></div>)}</div></Panel><Panel title="Platform activity" action={<span className="muted">Last 7 days</span>}><MiniBars values={[55, 62, 42, 76, 63, 88, 72]} labels={['M', 'T', 'W', 'T', 'F', 'S', 'S']} /></Panel></div><aside className="right-column"><Panel title="Quick access"><div className="quick-link" onClick={() => onNavigate('/admin/users')}><span>♙</span><div><b>Users & roles</b><small>{users.length} accounts in demo</small></div><i>→</i></div><div className="quick-link" onClick={() => onNavigate('/admin/employers')}><span>▣</span><div><b>Employer approvals</b><small>3 organizations to review</small></div><i>→</i></div><div className="quick-link" onClick={() => onNavigate('/admin/audit')}><span>≡</span><div><b>Audit log</b><small>Platform activity history</small></div><i>→</i></div></Panel><div className="dark-promo"><span>PLATFORM CARE</span><h3>Trust is a practice,<br />not a checkbox.</h3><p>Every careful review makes this a safer place to find care teams.</p></div></aside></div></>
}

function AdminVerification({ docs, setDocs, notify }) {
  const [selected, setSelected] = useState(docs.find(doc => doc.status !== 'Verified') || docs[0])
  const decide = status => { setDocs(current => current.map(doc => doc.name === selected.name ? { ...doc, status } : doc)); setSelected({ ...selected, status }); notify(`Document marked ${status.toLowerCase()}`) }
  return <><PageHeading eyebrow="CREDENTIALS & TRUST" title="Verification queue." description="Review documents carefully. A verified credential helps everyone make informed decisions." action={<Button kind="outline">Queue guide ↗</Button>} /><div className="stats-grid three"><Stat label="Waiting for review" value={docs.filter(doc => doc.status !== 'Verified').length} /><Stat label="Reviewed today" value="18" tone="blue" /><Stat label="Average review time" value="1.4 days" tone="purple" /></div><div className="verification-admin-layout"><Panel title="Documents to review" action={<select className="inline-select"><option>All pending</option><option>Medical registration</option><option>Degree certificate</option></select>}><div className="admin-doc-list">{docs.map((doc, index) => <button className={`admin-doc-row ${selected?.name === doc.name ? 'active' : ''}`} key={doc.name} onClick={() => setSelected(doc)}><span className="file-icon">PDF</span><span><b>{doc.kind}</b><small>{doc.name} · {index ? 'Dr. Nikhil Gupta' : 'Dr. Ananya Sharma'}</small></span><Badge tone={doc.status === 'Verified' ? 'mint' : doc.status === 'Action required' ? 'peach' : 'gold'}>{doc.status}</Badge></button>)}</div></Panel><aside className="panel document-review"><div className="review-paper"><span className="review-watermark">MEDAXIS · DEMO PREVIEW</span><span className="file-icon large-file">PDF</span><h3>{selected?.kind || 'Select a document'}</h3><p>{selected?.name}</p><div className="fake-document"><span>DOCUMENT PREVIEW</span><b>MEDICAL QUALIFICATION</b><i>Certificate of Completion</i><div className="fake-seal">✳</div></div></div><div className="review-details"><h3>Review details</h3><div className="detail-item"><span>Candidate</span><b>Dr. Nikhil Gupta</b></div><div className="detail-item"><span>Document type</span><b>{selected?.kind}</b></div><div className="detail-item"><span>Submitted</span><b>{selected?.date}</b></div><label className="field-label">Review note<textarea rows="2" placeholder="Add a note for the candidate..." /></label><div className="review-actions"><Button kind="outline" onClick={() => decide('Action required')}>Request update</Button><Button kind="danger" onClick={() => decide('Rejected')}>Decline</Button><Button onClick={() => decide('Verified')}>✓ Verify</Button></div></div></aside></div></>
}

function AdminUsers({ users, setUsers, search, setSearch, filter, setFilter, notify }) {
  const results = users.filter(person => `${person.name} ${person.email}`.toLowerCase().includes(search.toLowerCase()) && (filter === 'All roles' || person.role === filter))
  const update = (person, field, value) => setUsers(current => current.map(item => item.email === person.email ? { ...item, [field]: value } : item))
  return <><PageHeading eyebrow="PEOPLE & PERMISSIONS" title="Users & roles." description="Manage access thoughtfully and help keep the MedAxis community safe." action={<Button kind="outline" onClick={() => notify('User report exported')}>Export users ↓</Button>} /><div className="stats-grid three"><Stat label="Total accounts" value="12,408" change="8% this month" /><Stat label="Clinicians" value="12,322" tone="blue" /><Stat label="Administrators" value="8" tone="purple" /></div><Panel title="All accounts" action={<Button onClick={() => notify('Invite admin flow opened')}>＋ Invite administrator</Button>}><div className="table-toolbar"><label className="table-search">⌕ <input placeholder="Search name or email" value={search} onChange={event => setSearch(event.target.value)} /></label><select className="inline-select" value={filter} onChange={event => setFilter(event.target.value)}>{['All roles', 'Candidate', 'Employer', 'Admin'].map(x => <option key={x}>{x}</option>)}</select><span className="muted">{results.length} accounts</span></div><div className="table-wrap"><table><thead><tr><th>ACCOUNT</th><th>ROLE</th><th>STATUS</th><th>JOINED</th><th>ACCESS</th><th /></tr></thead><tbody>{results.map((person, index) => <tr key={person.email}><td><div className="person-cell"><Avatar name={person.name} color={index % 2 ? 'blue' : 'mint'} /><span><b>{person.name}</b><small>{person.email}</small></span></div></td><td><select className="inline-select" value={person.role} onChange={event => update(person, 'role', event.target.value)}><option>Candidate</option><option>Employer</option><option>Admin</option></select></td><td><Badge tone={person.status === 'Active' ? 'mint' : 'gold'}>{person.status}</Badge></td><td>{index + 5} Dec 2026</td><td><button className="text-button" onClick={() => update(person, 'status', person.status === 'Suspended' ? 'Active' : 'Suspended')}>{person.status === 'Suspended' ? 'Restore' : 'Suspend'}</button></td><td><button className="icon-button" onClick={() => notify(`Opening account for ${person.name}`)}>•••</button></td></tr>)}</tbody></table></div></Panel></>
}

function EmployerApprovals({ notify }) {
  const [approvals, setApprovals] = useState([{ name: 'Aster Nova Diagnostics', city: 'Noida, Uttar Pradesh', type: 'Diagnostic centre', submitted: 'Today, 9:42 AM', status: 'Pending' }, { name: 'Shanti Memorial Hospital', city: 'Lucknow, Uttar Pradesh', type: 'Multi-specialty hospital', submitted: 'Yesterday', status: 'Pending' }, { name: 'CareSpring Clinics', city: 'Gurugram, Haryana', type: 'Outpatient clinic', submitted: '11 Dec 2026', status: 'Pending' }])
  const decide = (name, status) => { setApprovals(current => current.map(item => item.name === name ? { ...item, status } : item)); notify(`${name} marked ${status.toLowerCase()}`) }
  return <><PageHeading eyebrow="ORGANIZATIONS & ACCREDITATION" title="Employer approvals." description="Help ensure every organization on MedAxis is a place clinicians can trust." action={<Button kind="outline">Approval guidelines ↗</Button>} /><div className="stats-grid three"><Stat label="Awaiting review" value={approvals.filter(item => item.status === 'Pending').length} /><Stat label="Approved this month" value="14" tone="blue" /><Stat label="Average review time" value="1.8 days" tone="purple" /></div><Panel title="Organizations awaiting review" action={<select className="inline-select"><option>All applications</option><option>Pending</option><option>Approved</option></select>}><div className="approval-list">{approvals.map(item => <article className="approval-card" key={item.name}><div className="approval-card-head"><span className="company-logo">{item.name[0]}</span><div><h3>{item.name}</h3><p>{item.type} · {item.city}</p></div><Badge tone={item.status === 'Approved' ? 'mint' : item.status === 'Declined' ? 'peach' : 'gold'}>{item.status}</Badge></div><div className="approval-facts"><span><small>Submitted</small><b>{item.submitted}</b></span><span><small>Accreditation</small><b>NABH certificate provided</b></span><span><small>Contact</small><b>HR team · business email verified</b></span></div><div className="approval-docs"><b>Submitted documents</b><button className="document-chip" onClick={() => notify('Previewing accreditation certificate')}>▧ Accreditation certificate.pdf ↗</button><button className="document-chip" onClick={() => notify('Previewing organization registration')}>▧ Organization registration.pdf ↗</button></div><div className="approval-actions"><Button kind="outline" onClick={() => decide(item.name, 'Declined')}>Decline</Button><Button onClick={() => decide(item.name, 'Approved')}>✓ Approve employer</Button></div></article>)}</div></Panel></>
}

function AdminReports() {
  return <><PageHeading eyebrow="PLATFORM HEALTH & IMPACT" title="Platform reports." description="A clear picture of access, trust, and the people growing with MedAxis." action={<Button kind="outline">Export report ↓</Button>} /><div className="stats-grid four"><Stat label="Monthly active users" value="8,420" change="12.8%" /><Stat label="Verified clinicians" value="9,184" change="8.2%" tone="blue" /><Stat label="Employer response rate" value="74%" change="5.6%" tone="purple" /><Stat label="Trust score" value="98.6" change="0.8%" tone="peach" /></div><div className="analytics-layout"><Panel title="People joining MedAxis" action={<select className="inline-select"><option>Last 6 months</option><option>Last 30 days</option></select>}><LargeChart /></Panel><aside className="stack"><Panel title="Verification outcomes"><div className="outcome-row"><span className="outcome-dot mint" />Verified credentials<b>82%</b></div><div className="outcome-row"><span className="outcome-dot gold" />Under review<b>12%</b></div><div className="outcome-row"><span className="outcome-dot peach" />Action required<b>6%</b></div><div className="donut-chart"><b>9,184<small>Verified clinicians</small></b></div></Panel></aside></div><Panel title="Platform health"><div className="health-grid"><div><span>API availability</span><b>99.98%</b><Badge>Healthy</Badge></div><div><span>Document review SLA</span><b>1.4 days</b><Badge>On track</Badge></div><div><span>Support satisfaction</span><b>4.8 / 5</b><Badge>Healthy</Badge></div><div><span>Reported content</span><b>0.08%</b><Badge>Within target</Badge></div></div></Panel></>
}

function AuditScreen({ search, setSearch, filter, setFilter, notify }) {
  const rows = [
    { time: '12 Dec · 10:42', type: 'Verification', action: 'Credential approved', who: 'Kavita Shah', target: 'Medical registration · Dr. Ananya Sharma', severity: 'Normal' },
    { time: '12 Dec · 10:18', type: 'Access', action: 'Employer account activated', who: 'System review', target: 'Apollo MedCare Hospitals', severity: 'Normal' },
    { time: '12 Dec · 09:56', type: 'User', action: 'Account temporarily suspended', who: 'Rahul Verma', target: 'User · user_2081', severity: 'Elevated' },
    { time: '11 Dec · 18:24', type: 'Content', action: 'Post reported by community', who: 'Community review', target: 'Post · post_1842', severity: 'Normal' },
    { time: '11 Dec · 16:03', type: 'Role', action: 'Administrator role updated', who: 'Priya Nair', target: 'User · admin_0042', severity: 'Elevated' }
  ]
  const visible = rows.filter(row => `${row.action} ${row.who} ${row.target}`.toLowerCase().includes(search.toLowerCase()) && (filter === 'All events' || row.type === filter))
  return <><PageHeading eyebrow="ACCOUNTABILITY & TRANSPARENCY" title="Audit log." description="A careful record of privileged actions, decisions and platform changes." action={<Button kind="outline" onClick={() => notify('Demo audit report exported')}>Export CSV ↓</Button>} /><div className="stats-grid four"><Stat label="Events in last 7 days" value="1,284" /><Stat label="Verification decisions" value="486" tone="blue" /><Stat label="Elevated events" value="12" tone="peach" /><Stat label="Log integrity" value="Sealed" tone="purple" /></div><Panel title="Recent activity"><div className="table-toolbar"><label className="table-search">⌕ <input placeholder="Search action, person or reference..." value={search} onChange={event => setSearch(event.target.value)} /></label><select className="inline-select" value={filter} onChange={event => setFilter(event.target.value)}>{['All events', 'Verification', 'Access', 'User', 'Content', 'Role'].map(x => <option key={x}>{x}</option>)}</select><select className="inline-select"><option>Last 7 days</option><option>Last 24 hours</option><option>Last 30 days</option></select></div><div className="table-wrap"><table><thead><tr><th>WHEN</th><th>TYPE</th><th>ACTION</th><th>WHO</th><th>TARGET</th><th>SEVERITY</th></tr></thead><tbody>{visible.map(row => <tr key={row.action}><td>{row.time}</td><td><Badge tone={row.type === 'Verification' ? 'mint' : 'blue'}>{row.type}</Badge></td><td><b>{row.action}</b></td><td>{row.who}</td><td>{row.target}</td><td><Badge tone={row.severity === 'Elevated' ? 'peach' : 'mint'}>{row.severity}</Badge></td></tr>)}</tbody></table></div><div className="audit-footer"><span>Showing {visible.length} of 1,284 events</span><button className="button button-outline" onClick={() => notify('Loaded more demo events')}>Load more events</button></div></Panel><div className="notice-banner"><b>Audit logs are access-controlled.</b><span>Events are retained according to the MedAxis platform policy.</span><button className="text-button" onClick={() => notify('Retention policy opened')}>Read retention policy →</button></div></>
}

function DesignSystem() {
  return <><PageHeading eyebrow="MEDAXIS VISUAL LANGUAGE" title="Design system." description="The building blocks behind a clear, calm, human workspace." /><div className="stats-grid three"><Stat label="Core palette" value="5 colors" /><Stat label="Typography" value="Inter" tone="blue" /><Stat label="Components" value="25 screens" tone="purple" /></div><div className="design-grid"><Panel title="Color palette"><div className="swatches">{[['Deep teal', '#0b3038'], ['MedAxis teal', '#078c79'], ['Soft mint', '#e8f5f1'], ['Canvas', '#f4f7fb'], ['Ink', '#1d2939']].map(([label, color]) => <div key={label}><i style={{ background: color }} /><b>{label}</b><small>{color}</small></div>)}</div></Panel><Panel title="Buttons"><div className="component-row"><Button>Primary action</Button><Button kind="outline">Secondary</Button><Button kind="soft">Soft</Button><Button kind="danger">Destructive</Button></div></Panel><Panel title="Status badges"><div className="component-row"><Badge>Verified</Badge><Badge tone="gold">In review</Badge><Badge tone="peach">Action needed</Badge><Badge tone="blue">Interview</Badge><Badge tone="purple">New</Badge></div></Panel><Panel title="Typography"><h1>Clinical talent, better care.</h1><h2>Section heading</h2><p>Body text stays clear, calm and easy to scan.</p><small className="muted">Supporting details and metadata</small></Panel></div></>
}

function MiniBars({ values, labels }) {
  return <div className="mini-bars">{values.map((value, index) => <div key={index}><div className="bar-track"><i style={{ height: `${value}%` }} /></div><small>{labels[index]}</small></div>)}</div>
}
function LargeChart() {
  return <div className="large-chart"><div className="chart-y"><span>400</span><span>300</span><span>200</span><span>100</span><span>0</span></div><div className="chart-main"><div className="chart-grid-lines"><i /><i /><i /><i /><i /></div><div className="chart-bars">{[42, 56, 48, 69, 58, 76, 64, 87, 71, 92, 82, 100].map((value, index) => <div key={index}><i style={{ height: `${value}%` }} /><small>{['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][index % 6]}</small></div>)}</div></div></div>
}
function Empty({ title, action, onClick }) { return <div className="empty-state"><span>⌕</span><h3>{title}</h3><button className="text-button" onClick={onClick}>{action}</button></div> }

export default App

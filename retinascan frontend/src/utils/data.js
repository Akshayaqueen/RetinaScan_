export const hospitals = [
  { id: 1, name: "RetinaCare Medical Center", location: "New York, NY", phone: "+1 (555) 123-4567", email: "contact@retinacare.com" }
];

export const doctors = [
  { id: 1, name: "Dr. Sarah Chen", specialization: "Ophthalmologist", email: "sarah.chen@retinacare.com", phone: "+1 (555) 234-5678", patients: 145, rating: 4.9, image: "" },
  { id: 2, name: "Dr. James Wilson", specialization: "Retina Specialist", email: "james.wilson@retinacare.com", phone: "+1 (555) 345-6789", patients: 128, rating: 4.8, image: "" },
  { id: 3, name: "Dr. Priya Patel", specialization: "Ophthalmologist", email: "priya.patel@retinacare.com", phone: "+1 (555) 456-7890", patients: 112, rating: 4.7, image: "" },
  { id: 4, name: "Dr. Michael Torres", specialization: "Retina Surgeon", email: "michael.torres@retinacare.com", phone: "+1 (555) 567-8901", patients: 98, rating: 4.9, image: "" },
];

export const technicians = [
  { id: 1, name: "Emily Rodriguez", specialization: "Ocular Imaging", email: "emily.r@retinacare.com", scans: 1250, image: "" },
  { id: 2, name: "David Kim", specialization: "OCT Technician", email: "david.kim@retinacare.com", scans: 980, image: "" },
  { id: 3, name: "Lisa Thompson", specialization: "Retinal Photography", email: "lisa.t@retinacare.com", scans: 1100, image: "" },
];

export const patients = [
  { id: 1, name: "John Anderson", age: 65, gender: "Male", bloodGroup: "A+", diabetes: "Type 2", phone: "+1 (555) 111-2222", email: "john.anderson@email.com", address: "123 Main St, NY", lastVisit: "2026-06-15", condition: "Moderate NPDR", drGrade: "Grade 2", image: "" },
  { id: 2, name: "Maria Garcia", age: 58, gender: "Female", bloodGroup: "O+", diabetes: "Type 2", phone: "+1 (555) 222-3333", email: "maria.garcia@email.com", address: "456 Oak Ave, NY", lastVisit: "2026-06-20", condition: "Mild NPDR", drGrade: "Grade 1", image: "" },
  { id: 3, name: "Robert Johnson", age: 72, gender: "Male", bloodGroup: "B+", diabetes: "Type 2", phone: "+1 (555) 333-4444", email: "robert.j@email.com", address: "789 Pine Rd, NY", lastVisit: "2026-06-18", condition: "Severe NPDR", drGrade: "Grade 3", image: "" },
  { id: 4, name: "Patricia Williams", age: 55, gender: "Female", bloodGroup: "AB+", diabetes: "Type 1", phone: "+1 (555) 444-5555", email: "patricia.w@email.com", address: "321 Elm St, NY", lastVisit: "2026-06-22", condition: "PDR", drGrade: "Grade 4", image: "" },
  { id: 5, name: "Michael Brown", age: 48, gender: "Male", bloodGroup: "A-", diabetes: "None", phone: "+1 (555) 555-6666", email: "michael.b@email.com", address: "654 Maple Dr, NY", lastVisit: "2026-06-10", condition: "Normal", drGrade: "Grade 0", image: "" },
  { id: 6, name: "Jennifer Davis", age: 62, gender: "Female", bloodGroup: "O-", diabetes: "Type 2", phone: "+1 (555) 666-7777", email: "jennifer.d@email.com", address: "987 Cedar Ln, NY", lastVisit: "2026-06-25", condition: "Moderate NPDR", drGrade: "Grade 2", image: "" },
  { id: 7, name: "Thomas Miller", age: 70, gender: "Male", bloodGroup: "B-", diabetes: "Type 2", phone: "+1 (555) 777-8888", email: "thomas.m@email.com", address: "147 Birch St, NY", lastVisit: "2026-06-12", condition: "Severe NPDR", drGrade: "Grade 3", image: "" },
  { id: 8, name: "Sarah Wilson", age: 45, gender: "Female", bloodGroup: "A+", diabetes: "None", phone: "+1 (555) 888-9999", email: "sarah.w@email.com", address: "258 Walnut Ave, NY", lastVisit: "2026-05-30", condition: "Normal", drGrade: "Grade 0", image: "" },
];

export const scans = [
  { id: 1, patientId: 1, date: "2026-06-15", type: "Fundus", status: "Completed", disease: "Moderate NPDR", confidence: 94.2, drGrade: "Grade 2", image: "/placeholder-retina.jpg" },
  { id: 2, patientId: 1, date: "2026-03-10", type: "OCT", status: "Completed", disease: "Mild NPDR", confidence: 91.8, drGrade: "Grade 1", image: "/placeholder-retina.jpg" },
  { id: 3, patientId: 2, date: "2026-06-20", type: "Fundus", status: "Completed", disease: "Mild NPDR", confidence: 96.5, drGrade: "Grade 1", image: "/placeholder-retina.jpg" },
  { id: 4, patientId: 3, date: "2026-06-18", type: "OCT", status: "Completed", disease: "Severe NPDR", confidence: 93.7, drGrade: "Grade 3", image: "/placeholder-retina.jpg" },
  { id: 5, patientId: 4, date: "2026-06-22", type: "Fundus", status: "Completed", disease: "PDR", confidence: 97.1, drGrade: "Grade 4", image: "/placeholder-retina.jpg" },
  { id: 6, patientId: 5, date: "2026-06-10", type: "Fundus", status: "Completed", disease: "Normal", confidence: 99.3, drGrade: "Grade 0", image: "/placeholder-retina.jpg" },
  { id: 7, patientId: 6, date: "2026-06-25", type: "OCT", status: "Completed", disease: "Moderate NPDR", confidence: 92.4, drGrade: "Grade 2", image: "/placeholder-retina.jpg" },
  { id: 8, patientId: 7, date: "2026-06-12", type: "Fundus", status: "Pending", disease: "Severe NPDR", confidence: 0, drGrade: "Grade 3", image: "/placeholder-retina.jpg" },
  { id: 9, patientId: 3, date: "2026-06-08", type: "Fundus", status: "Completed", disease: "Moderate NPDR", confidence: 90.5, drGrade: "Grade 2", image: "/placeholder-retina.jpg" },
  { id: 10, patientId: 1, date: "2025-12-05", type: "Fundus", status: "Completed", disease: "Mild NPDR", confidence: 88.9, drGrade: "Grade 1", image: "/placeholder-retina.jpg" },
  { id: 11, patientId: 1, date: "2025-09-01", type: "OCT", status: "Completed", disease: "Normal", confidence: 95.2, drGrade: "Grade 0", image: "/placeholder-retina.jpg" },
  { id: 12, patientId: 4, date: "2026-03-15", type: "Fundus", status: "Completed", disease: "Severe NPDR", confidence: 92.8, drGrade: "Grade 3", image: "/placeholder-retina.jpg" },
];

export const reports = [
  { id: 1, patientId: 1, patientName: "John Anderson", date: "2026-06-15", type: "Fundus", disease: "Moderate NPDR", doctor: "Dr. Sarah Chen", status: "Completed" },
  { id: 2, patientId: 2, patientName: "Maria Garcia", date: "2026-06-20", type: "Fundus", disease: "Mild NPDR", doctor: "Dr. James Wilson", status: "Completed" },
  { id: 3, patientId: 3, patientName: "Robert Johnson", date: "2026-06-18", type: "OCT", disease: "Severe NPDR", doctor: "Dr. Priya Patel", status: "Completed" },
  { id: 4, patientId: 4, patientName: "Patricia Williams", date: "2026-06-22", type: "Fundus", disease: "PDR", doctor: "Dr. Sarah Chen", status: "Pending Review" },
  { id: 5, patientId: 6, patientName: "Jennifer Davis", date: "2026-06-25", type: "OCT", disease: "Moderate NPDR", doctor: "Dr. Michael Torres", status: "Pending Review" },
  { id: 6, patientId: 7, patientName: "Thomas Miller", date: "2026-06-12", type: "Fundus", disease: "Severe NPDR", doctor: "Dr. James Wilson", status: "Pending Upload" },
  { id: 7, patientId: 5, patientName: "Michael Brown", date: "2026-06-10", type: "Fundus", disease: "Normal", doctor: "Dr. Priya Patel", status: "Completed" },
  { id: 8, patientId: 8, patientName: "Sarah Wilson", date: "2026-05-30", type: "Fundus", disease: "Normal", doctor: "Dr. Sarah Chen", status: "Completed" },
];

export const appointments = [
  { id: 1, patientId: 1, patientName: "John Anderson", date: "2026-07-20", time: "09:00 AM", doctor: "Dr. Sarah Chen", type: "Follow-up", status: "Scheduled" },
  { id: 2, patientId: 2, patientName: "Maria Garcia", date: "2026-07-21", time: "10:30 AM", doctor: "Dr. James Wilson", type: "Review", status: "Scheduled" },
  { id: 3, patientId: 3, patientName: "Robert Johnson", date: "2026-07-22", time: "02:00 PM", doctor: "Dr. Priya Patel", type: "Emergency", status: "Scheduled" },
  { id: 4, patientId: 4, patientName: "Patricia Williams", date: "2026-07-19", time: "11:00 AM", doctor: "Dr. Sarah Chen", type: "Follow-up", status: "Scheduled" },
];

export const notifications = [
  { id: 1, message: "New scan uploaded for John Anderson", time: "5 min ago", type: "info" },
  { id: 2, message: "AI Analysis completed for Maria Garcia", time: "15 min ago", type: "success" },
  { id: 3, message: "Pending review: Robert Johnson's report", time: "1 hour ago", type: "warning" },
  { id: 4, message: "System update scheduled tonight", time: "2 hours ago", type: "info" },
  { id: 5, message: "New patient registered: Patricia Williams", time: "3 hours ago", type: "success" },
];

export const diseaseDistribution = [
  { name: "Normal", value: 25, color: "#10b981" },
  { name: "Mild NPDR", value: 30, color: "#f59e0b" },
  { name: "Moderate NPDR", value: 22, color: "#f97316" },
  { name: "Severe NPDR", value: 15, color: "#ef4444" },
  { name: "PDR", value: 8, color: "#7c3aed" },
];

export const weeklyScans = [
  { day: "Mon", scans: 12 },
  { day: "Tue", scans: 18 },
  { day: "Wed", scans: 15 },
  { day: "Thu", scans: 22 },
  { day: "Fri", scans: 20 },
  { day: "Sat", scans: 8 },
  { day: "Sun", scans: 4 },
];

export const monthlyScans = [
  { month: "Jan", scans: 180, diagnoses: 160 },
  { month: "Feb", scans: 200, diagnoses: 185 },
  { month: "Mar", scans: 220, diagnoses: 200 },
  { month: "Apr", scans: 195, diagnoses: 178 },
  { month: "May", scans: 240, diagnoses: 220 },
  { month: "Jun", scans: 260, diagnoses: 245 },
];

export const predictionAccuracy = [
  { month: "Jan", accuracy: 94 },
  { month: "Feb", accuracy: 95 },
  { month: "Mar", accuracy: 94.5 },
  { month: "Apr", accuracy: 96 },
  { month: "May", accuracy: 95.5 },
  { month: "Jun", accuracy: 97 },
];

export const patientGrowth = [
  { month: "Jan", patients: 450 },
  { month: "Feb", patients: 480 },
  { month: "Mar", patients: 520 },
  { month: "Apr", patients: 560 },
  { month: "May", patients: 610 },
  { month: "Jun", patients: 650 },
];

export const recoveryTrends = [
  { month: "Jan", improved: 30, stable: 50, worsened: 20 },
  { month: "Feb", improved: 35, stable: 45, worsened: 20 },
  { month: "Mar", improved: 40, stable: 42, worsened: 18 },
  { month: "Apr", improved: 38, stable: 48, worsened: 14 },
  { month: "May", improved: 45, stable: 43, worsened: 12 },
  { month: "Jun", improved: 50, stable: 40, worsened: 10 },
];

export const progressionData = [
  { visit: "Visit 1", date: "Sep 2025", severity: 0, confidence: 95, trend: "Normal" },
  { visit: "Visit 2", date: "Dec 2025", severity: 1, confidence: 89, trend: "Mild DR" },
  { visit: "Visit 3", date: "Mar 2026", severity: 2, confidence: 92, trend: "Moderate DR" },
  { visit: "Visit 4", date: "Jun 2026", severity: 3, confidence: 94, trend: "Severe DR" },
  { visit: "Visit 5", date: "Jul 2026", severity: 2, confidence: 91, trend: "Improved" },
];

export const treatmentResponse = [
  { month: "Month 1", response: 20 },
  { month: "Month 2", response: 35 },
  { month: "Month 3", response: 50 },
  { month: "Month 4", response: 65 },
  { month: "Month 5", response: 75 },
  { month: "Month 6", response: 80 },
];

export const patientProgress = [
  { metric: "Visual Acuity", baseline: 65, current: 80, target: 90 },
  { metric: "Retinal Thickness", baseline: 320, current: 280, target: 250 },
  { metric: "Blood Sugar", baseline: 180, current: 140, target: 120 },
  { metric: "Blood Pressure", baseline: 145, current: 130, target: 120 },
];

export const faqData = [
  { q: "How does RetinaAI detect retinal diseases?", a: "RetinaAI uses deep learning models trained on millions of retinal scans to identify patterns indicative of diabetic retinopathy, glaucoma, AMD, and other conditions. Our AI achieves 97%+ accuracy." },
  { q: "What types of scans are supported?", a: "We support Fundus photography, OCT (Optical Coherence Tomography), and DICOM format images. Our system processes standard JPEG, PNG, and DICOM files." },
  { q: "How long does an AI analysis take?", a: "Most analyses complete within 30-60 seconds. Complex cases with multiple pathologies may take slightly longer. Results are available immediately upon completion." },
  { q: "Is RetinaAI HIPAA compliant?", a: "Yes, RetinaAI is fully HIPAA compliant. All patient data is encrypted at rest and in transit. We follow strict data protection protocols." },
  { q: "Can I integrate RetinaAI with my existing EHR?", a: "Yes, RetinaAI offers API integration with major EHR systems including Epic, Cerner, and Meditech. Our integration team will assist with setup." },
];

export const testimonials = [
  { name: "Dr. Sarah Chen", role: "Ophthalmologist", text: "RetinaAI has revolutionized our screening process. What used to take hours now takes minutes. The accuracy is remarkable.", rating: 5 },
  { name: "Dr. James Wilson", role: "Retina Specialist", text: "The disease progression tracking feature is invaluable. We can now monitor patients with unprecedented precision.", rating: 5 },
  { name: "Emily Rodriguez", role: "Ocular Imaging Technician", text: "The upload and analysis workflow is incredibly intuitive. Training new technicians takes days instead of weeks.", rating: 4 },
];

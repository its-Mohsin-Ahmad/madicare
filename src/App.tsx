import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import {
  LayoutDashboard, User, CalendarPlus, Calendar, FileText, FlaskConical,
  Pill, ScanLine, BookOpen, Stethoscope, MessageSquare, Bell, Settings,
  Users, UserCog, Building2, Hospital, ScanText, BarChart3, ShieldAlert,
} from 'lucide-react';
import { AppProvider } from './context/AppContext';
import { PublicLayout } from './layouts/PublicLayout';
import { DashboardLayout, type SidebarItem } from './layouts/DashboardLayout';

// Public Pages
import { HomePage } from './pages/public/HomePage';
import { AboutPage } from './pages/public/AboutPage';
import { ServicesPage } from './pages/public/ServicesPage';
import { FacilitiesPage } from './pages/public/FacilitiesPage';
import { TechnologyPage } from './pages/public/TechnologyPage';
import { DoctorsPage } from './pages/public/DoctorsPage';
import { DoctorDetailsPage } from './pages/public/DoctorDetailsPage';
import { BlogPage } from './pages/public/BlogPage';
import { BlogDetailsPage } from './pages/public/BlogDetailsPage';
import { ContactPage } from './pages/public/ContactPage';
import { FaqPage } from './pages/public/FaqPage';

// Auth Pages
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage, ResetPasswordPage, VerifyEmailPage } from './pages/auth/OtherAuthPages';

// Patient Pages
import { PatientOverview } from './pages/patient/PatientOverview';
import { PatientProfile } from './pages/patient/PatientProfile';
import { BookAppointment } from './pages/patient/BookAppointment';
import { PatientAppointments } from './pages/patient/PatientAppointments';
import { PatientRecords, PatientLabReports, PatientPrescriptions } from './pages/patient/PatientClinicalPages';
import { MedicineScanner } from './pages/patient/MedicineScanner';
import { DiseaseEncyclopedia } from './pages/patient/DiseaseEncyclopedia';
import { MessagesPage, NotificationsPage, SettingsPage } from './pages/patient/PatientOtherPages';

// Doctor Pages
import { DoctorOverview } from './pages/doctor/DoctorOverview';
import { DoctorAppointments } from './pages/doctor/DoctorAppointments';
import { DoctorProfile, DoctorCalendar, DoctorPatients, DoctorRecords, DoctorPrescriptions } from './pages/doctor/DoctorWorkspacePages';

// Admin Pages
import { AdminOverview } from './pages/admin/AdminOverview';
import {
  AdminPatients, AdminDoctors, AdminStaff, AdminAppointments, AdminDepartments,
  AdminFacilities, AdminRecords, AdminLab, AdminPrescriptions, AdminMedicines,
  AdminDiseases, AdminOcr, AdminReports, AdminAuditLogs, AdminSettings,
} from './pages/admin/AdminManagementPages';

const PATIENT_NAV: SidebarItem[] = [
  { label: 'Overview', to: '/patient', icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: 'My Profile', to: '/patient/profile', icon: <User className="w-4 h-4" /> },
  { label: 'Book Appointment', to: '/patient/book-appointment', icon: <CalendarPlus className="w-4 h-4" /> },
  { label: 'My Appointments', to: '/patient/appointments', icon: <Calendar className="w-4 h-4" /> },
  { label: 'Medical Records', to: '/patient/records', icon: <FileText className="w-4 h-4" /> },
  { label: 'Lab Reports', to: '/patient/lab-reports', icon: <FlaskConical className="w-4 h-4" /> },
  { label: 'Prescriptions', to: '/patient/prescriptions', icon: <Pill className="w-4 h-4" /> },
  { label: 'Medicine Scanner', to: '/patient/medicine-scanner', icon: <ScanLine className="w-4 h-4" /> },
  { label: 'Disease Encyclopedia', to: '/patient/diseases', icon: <BookOpen className="w-4 h-4" /> },
  { label: 'Find Doctors', to: '/patient/doctors', icon: <Stethoscope className="w-4 h-4" /> },
  { label: 'Messages', to: '/patient/messages', icon: <MessageSquare className="w-4 h-4" /> },
  { label: 'Notifications', to: '/patient/notifications', icon: <Bell className="w-4 h-4" /> },
  { label: 'Settings', to: '/patient/settings', icon: <Settings className="w-4 h-4" /> },
];

const DOCTOR_NAV: SidebarItem[] = [
  { label: 'Overview', to: '/doctor', icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: 'My Profile', to: '/doctor/profile', icon: <User className="w-4 h-4" /> },
  { label: 'Appointments', to: '/doctor/appointments', icon: <Calendar className="w-4 h-4" /> },
  { label: 'Calendar', to: '/doctor/calendar', icon: <CalendarPlus className="w-4 h-4" /> },
  { label: 'Patients', to: '/doctor/patients', icon: <Users className="w-4 h-4" /> },
  { label: 'Medical Records', to: '/doctor/records', icon: <FileText className="w-4 h-4" /> },
  { label: 'Prescriptions', to: '/doctor/prescriptions', icon: <Pill className="w-4 h-4" /> },
  { label: 'Lab Reports', to: '/doctor/lab-reports', icon: <FlaskConical className="w-4 h-4" /> },
  { label: 'Messages', to: '/doctor/messages', icon: <MessageSquare className="w-4 h-4" /> },
  { label: 'Notifications', to: '/doctor/notifications', icon: <Bell className="w-4 h-4" /> },
  { label: 'Settings', to: '/doctor/settings', icon: <Settings className="w-4 h-4" /> },
];

const ADMIN_NAV: SidebarItem[] = [
  { label: 'Overview', to: '/admin', icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: 'Patients', to: '/admin/patients', icon: <Users className="w-4 h-4" /> },
  { label: 'Doctors', to: '/admin/doctors', icon: <Stethoscope className="w-4 h-4" /> },
  { label: 'Staff & Users', to: '/admin/staff', icon: <UserCog className="w-4 h-4" /> },
  { label: 'Appointments', to: '/admin/appointments', icon: <Calendar className="w-4 h-4" /> },
  { label: 'Departments', to: '/admin/departments', icon: <Building2 className="w-4 h-4" /> },
  { label: 'Facilities', to: '/admin/facilities', icon: <Hospital className="w-4 h-4" /> },
  { label: 'Medical Records', to: '/admin/records', icon: <FileText className="w-4 h-4" /> },
  { label: 'Laboratory', to: '/admin/lab', icon: <FlaskConical className="w-4 h-4" /> },
  { label: 'Prescriptions', to: '/admin/prescriptions', icon: <Pill className="w-4 h-4" /> },
  { label: 'Medicines DB', to: '/admin/medicines', icon: <ScanLine className="w-4 h-4" /> },
  { label: 'Diseases', to: '/admin/diseases', icon: <BookOpen className="w-4 h-4" /> },
  { label: 'OCR Management', to: '/admin/ocr', icon: <ScanText className="w-4 h-4" /> },
  { label: 'Messaging', to: '/admin/messages', icon: <MessageSquare className="w-4 h-4" /> },
  { label: 'Notifications', to: '/admin/notifications', icon: <Bell className="w-4 h-4" /> },
  { label: 'Reports & Analytics', to: '/admin/reports', icon: <BarChart3 className="w-4 h-4" /> },
  { label: 'Audit Logs', to: '/admin/audit-logs', icon: <ShieldAlert className="w-4 h-4" /> },
  { label: 'System Settings', to: '/admin/settings', icon: <Settings className="w-4 h-4" /> },
];

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/technology" element={<TechnologyPage />} />
            <Route path="/doctors" element={<DoctorsPage />} />
            <Route path="/doctors/:id" element={<DoctorDetailsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:id" element={<BlogDetailsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />

            {/* Auth Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/verify-email" element={<VerifyEmailPage />} />
          </Route>

          {/* Patient Dashboard */}
          <Route
            path="/patient"
            element={
              <DashboardLayout
                roleLabel="Patient"
                userName="Alex Morgan"
                userAvatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
                navItems={PATIENT_NAV}
                notificationsPath="/patient/notifications"
                profilePath="/patient/profile"
              />
            }
          >
            <Route index element={<PatientOverview />} />
            <Route path="profile" element={<PatientProfile />} />
            <Route path="book-appointment" element={<BookAppointment />} />
            <Route path="appointments" element={<PatientAppointments />} />
            <Route path="records" element={<PatientRecords />} />
            <Route path="lab-reports" element={<PatientLabReports />} />
            <Route path="prescriptions" element={<PatientPrescriptions />} />
            <Route path="medicine-scanner" element={<MedicineScanner />} />
            <Route path="diseases" element={<DiseaseEncyclopedia />} />
            <Route path="doctors" element={<DoctorsPage />} />
            <Route path="messages" element={<MessagesPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          {/* Doctor Dashboard */}
          <Route
            path="/doctor"
            element={
              <DashboardLayout
                roleLabel="Doctor"
                userName="Dr. Sarah Mitchell"
                userAvatar="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80"
                navItems={DOCTOR_NAV}
                notificationsPath="/doctor/notifications"
                profilePath="/doctor/profile"
              />
            }
          >
            <Route index element={<DoctorOverview />} />
            <Route path="profile" element={<DoctorProfile />} />
            <Route path="appointments" element={<DoctorAppointments />} />
            <Route path="calendar" element={<DoctorCalendar />} />
            <Route path="patients" element={<DoctorPatients />} />
            <Route path="records" element={<DoctorRecords />} />
            <Route path="prescriptions" element={<DoctorPrescriptions />} />
            <Route path="lab-reports" element={<PatientLabReports />} />
            <Route path="messages" element={<MessagesPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          {/* Admin Dashboard */}
          <Route
            path="/admin"
            element={
              <DashboardLayout
                roleLabel="Admin"
                userName="Hospital Admin"
                userAvatar="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80"
                navItems={ADMIN_NAV}
                notificationsPath="/admin/notifications"
                profilePath="/admin/settings"
              />
            }
          >
            <Route index element={<AdminOverview />} />
            <Route path="patients" element={<AdminPatients />} />
            <Route path="doctors" element={<AdminDoctors />} />
            <Route path="staff" element={<AdminStaff />} />
            <Route path="appointments" element={<AdminAppointments />} />
            <Route path="departments" element={<AdminDepartments />} />
            <Route path="facilities" element={<AdminFacilities />} />
            <Route path="records" element={<AdminRecords />} />
            <Route path="lab" element={<AdminLab />} />
            <Route path="prescriptions" element={<AdminPrescriptions />} />
            <Route path="medicines" element={<AdminMedicines />} />
            <Route path="diseases" element={<AdminDiseases />} />
            <Route path="ocr" element={<AdminOcr />} />
            <Route path="messages" element={<MessagesPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="audit-logs" element={<AdminAuditLogs />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;

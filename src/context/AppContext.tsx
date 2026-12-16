import React, { createContext, useContext, useState } from 'react';
import { APPOINTMENTS, type Appointment, type AppointmentStatus } from '../data/appointments';
import { INITIAL_NOTIFICATIONS, type NotificationItem } from '../data/notifications';
import { MEDICINES, type Medicine } from '../data/medicines';
import { DISEASES, type Disease } from '../data/diseases';

export type UserRole = 'patient' | 'doctor' | 'admin';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface AppContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  appointments: Appointment[];
  addAppointment: (apt: Omit<Appointment, 'id'>) => void;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  medicines: Medicine[];
  addMedicine: (med: Omit<Medicine, 'id'>) => void;
  diseases: Disease[];
  addDisease: (dis: Omit<Disease, 'id'>) => void;
  showToast: (message: string, type?: Toast['type']) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('patient');
  const [appointments, setAppointments] = useState<Appointment[]>(APPOINTMENTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [medicines, setMedicines] = useState<Medicine[]>(MEDICINES);
  const [diseases, setDiseases] = useState<Disease[]>(DISEASES);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: Toast['type'] = 'success') => {
    const id = Math.random().toString(36).slice(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const addAppointment = (apt: Omit<Appointment, 'id'>) => {
    const newApt: Appointment = {
      ...apt,
      id: `APT-${Math.floor(5000 + Math.random() * 4999)}`,
    };
    setAppointments((prev) => [newApt, ...prev]);
    showToast(`Appointment ${newApt.id} booked (Demo)`, 'success');
  };

  const updateAppointmentStatus = (id: string, status: AppointmentStatus) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
    showToast(`Appointment ${id} marked as ${status}`, 'info');
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('All notifications marked as read', 'info');
  };

  const addMedicine = (med: Omit<Medicine, 'id'>) => {
    const newMed: Medicine = {
      ...med,
      id: `MED-${Math.floor(100 + Math.random() * 899)}`,
    };
    setMedicines((prev) => [newMed, ...prev]);
    showToast(`${newMed.name} added to Medicines Database`, 'success');
  };

  const addDisease = (dis: Omit<Disease, 'id'>) => {
    const newDis: Disease = {
      ...dis,
      id: `DIS-${Math.floor(10 + Math.random() * 89)}`,
    };
    setDiseases((prev) => [newDis, ...prev]);
    showToast(`${newDis.name} added to Encyclopedia`, 'success');
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        appointments,
        addAppointment,
        updateAppointmentStatus,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        medicines,
        addMedicine,
        diseases,
        addDisease,
        showToast,
      }}
    >
      {children}
      {/* Global Toast Container */}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        {toasts.map((t) => {
          const colors = {
            success: 'bg-[#07182D] border-l-4 border-[#16A36A] text-white',
            info: 'bg-[#07182D] border-l-4 border-[#168BEB] text-white',
            warning: 'bg-[#07182D] border-l-4 border-[#F4B740] text-white',
            error: 'bg-[#07182D] border-l-4 border-[#DC3545] text-white',
          };
          return (
            <div
              key={t.id}
              className={`pointer-events-auto px-4 py-3 rounded-xl shadow-xl text-sm font-medium flex items-center justify-between ${colors[t.type]}`}
            >
              <span>{t.message}</span>
            </div>
          );
        })}
      </div>
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};

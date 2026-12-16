import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Input, Textarea } from '../../components/forms';
import { useApp } from '../../context/AppContext';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactForm = z.infer<typeof contactSchema>;

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useApp();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactForm>({ resolver: zodResolver(contactSchema) });

  const onSubmit = () => {
    setSubmitted(true);
    showToast('Message sent! (Frontend Demo)', 'success');
    reset();
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#07182D]">Contact MediCare HMS</h1>
        <p className="mt-2 text-sm sm:text-base text-[#52657A]">
          Have questions about appointments, departments, or our digital platform? Reach out below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <Card className="space-y-5">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#FF791F] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm text-[#07182D]">Hospital Address</h3>
                <p className="text-sm text-[#52657A]">450 Healthcare Blvd, Medical District, Boston, MA 02115</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#FF791F] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm text-[#07182D]">Phone</h3>
                <p className="text-sm text-[#52657A]">+1 (800) 555-CARE • Emergency: 911</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#FF791F] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm text-[#07182D]">Email</h3>
                <p className="text-sm text-[#52657A]">care@medicarehms.demo</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#FF791F] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm text-[#07182D]">Working Hours</h3>
                <p className="text-sm text-[#52657A]">OPD: Mon–Sat 8:00 AM – 8:00 PM • Emergency: 24/7</p>
              </div>
            </div>
          </Card>

          {/* Map Placeholder */}
          <Card padding="none" className="overflow-hidden h-52 bg-[#EAF2F9] flex items-center justify-center">
            <div className="text-center p-4">
              <MapPin className="w-8 h-8 text-[#0756A6] mx-auto mb-2" />
              <p className="text-sm font-bold text-[#07182D]">Interactive Map Placeholder</p>
              <p className="text-xs text-[#52657A]">Boston Medical District Campus</p>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-7">
          <Card>
            <h2 className="text-xl font-bold text-[#07182D] mb-4">Send Us a Message</h2>
            {submitted && (
              <div className="mb-4 p-4 rounded-xl bg-[#16A36A]/10 border border-[#16A36A]/30 flex items-center gap-2 text-sm text-[#16A36A] font-medium">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                Thank you! Your message has been received (Frontend Demo).
              </div>
            )}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Full Name" placeholder="Alex Morgan" error={errors.name?.message} {...register('name')} />
                <Input label="Email Address" placeholder="alex@example.com" error={errors.email?.message} {...register('email')} />
              </div>
              <Input label="Subject" placeholder="Appointment Inquiry" error={errors.subject?.message} {...register('subject')} />
              <Textarea label="Message" rows={5} placeholder="How can we help you?" error={errors.message?.message} {...register('message')} />
              <Button type="submit" size="lg">
                Send Message
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

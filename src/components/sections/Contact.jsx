import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { CONTACT_DATA } from '../../constants/data';
import { SectionTitle } from '../ui/SectionTitle';
import { Button } from '../ui/Button';
import { Carousel_004 } from '../ui/Carousel004';
import { CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const contactSchema = z.object({
  name: z.string().min(2, 'Full Name is required'),
  email: z.string().email('Valid email address is required'),
  phone: z.string().min(6, 'Valid phone number is required'),
  location: z.string().min(2, 'Location of property is required'),
  projectType: z.string().min(1, 'Please select a project type'),
  scopeOfWork: z.string().min(1, 'Please select scope of work'),
  message: z.string().min(10, 'Message / project details should be at least 10 characters'),
});

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data) => {
    console.log('Form submission:', data);
    setSubmitted(true);
    reset();
  };

  return (
    <section id="contact" className="py-24 md:py-36 bg-[#EFECE6] border-t border-[#E8E2D8] overflow-hidden w-full">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionTitle
          subtitle={CONTACT_DATA.subtitle}
          title={CONTACT_DATA.title}
          description={CONTACT_DATA.description}
          className="mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Skiper 50 Creative Swiper Carousel */}
          <div className="lg:col-span-6 flex items-center justify-center min-h-[440px] md:min-h-[540px]">
            <Carousel_004
              images={CONTACT_DATA.images}
              showPagination={true}
              loop={true}
              autoplay={true}
            />
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-6 bg-white p-8 md:p-10 rounded-[10px] border border-[#E8E2D8] shadow-[0_25px_60px_-35px_rgba(31,31,31,0.45)] flex flex-col justify-between min-h-[520px]">

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="py-12 flex flex-col items-center text-center my-auto"
                >
                  <motion.div
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
                  >
                    <CheckCircle2 size={48} className="text-[#8C6D46] mb-4" />
                  </motion.div>
                  <h3 className="font-serif text-3xl text-[#1F1F1F] mb-2">Thank You!</h3>
                  <p className="text-sm text-[#6F6F6F] max-w-md font-light">
                    Your consultation inquiry has been received. Nishtha and our design team will reach out to schedule your session within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-xs uppercase tracking-wider text-[#8C6D46] font-semibold underline underline-offset-4 hover:text-[#6F5636] transition-colors"
                  >
                    Send another inquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="flex flex-col gap-4 my-auto"
                >
                  <div>
                    <input
                      {...register('name')}
                      placeholder="Full Name *"
                      className="w-full px-4 py-3 rounded-[10px] bg-[#F8F6F2] border border-[#E8E2D8] text-sm text-[#1F1F1F] placeholder:text-[#6F6F6F] focus:outline-none focus:border-[#8C6D46] focus:ring-4 focus:ring-[#8C6D46]/10 transition-all duration-300"
                    />
                    {errors.name && (
                      <span className="text-xs text-red-500 mt-1 block">{errors.name.message}</span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        {...register('email')}
                        placeholder="Email Address *"
                        type="email"
                        className="w-full px-4 py-3 rounded-[10px] bg-[#F8F6F2] border border-[#E8E2D8] text-sm text-[#1F1F1F] placeholder:text-[#6F6F6F] focus:outline-none focus:border-[#8C6D46] focus:ring-4 focus:ring-[#8C6D46]/10 transition-all duration-300"
                      />
                      {errors.email && (
                        <span className="text-xs text-red-500 mt-1 block">{errors.email.message}</span>
                      )}
                    </div>

                    <div>
                      <input
                        {...register('phone')}
                        placeholder="Phone Number *"
                        type="tel"
                        className="w-full px-4 py-3 rounded-[10px] bg-[#F8F6F2] border border-[#E8E2D8] text-sm text-[#1F1F1F] placeholder:text-[#6F6F6F] focus:outline-none focus:border-[#8C6D46] focus:ring-4 focus:ring-[#8C6D46]/10 transition-all duration-300"
                      />
                      {errors.phone && (
                        <span className="text-xs text-red-500 mt-1 block">{errors.phone.message}</span>
                      )}
                    </div>
                  </div>

                  <div>
                    <input
                      {...register('location')}
                      placeholder="Location of Property (City/State) *"
                      className="w-full px-4 py-3 rounded-[10px] bg-[#F8F6F2] border border-[#E8E2D8] text-sm text-[#1F1F1F] placeholder:text-[#6F6F6F] focus:outline-none focus:border-[#8C6D46] focus:ring-4 focus:ring-[#8C6D46]/10 transition-all duration-300"
                    />
                    {errors.location && (
                      <span className="text-xs text-red-500 mt-1 block">{errors.location.message}</span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <select
                        {...register('projectType')}
                        defaultValue=""
                        className="w-full px-4 py-3 rounded-[10px] bg-[#F8F6F2] border border-[#E8E2D8] text-sm text-[#1F1F1F] focus:outline-none focus:border-[#8C6D46] focus:ring-4 focus:ring-[#8C6D46]/10 transition-all duration-300"
                      >
                        <option value="" disabled>Project Type *</option>
                        <option value="Residential">Residential</option>
                        <option value="Commercial">Commercial</option>
                        <option value="Custom Furniture Only">Custom Furniture Only</option>
                      </select>
                      {errors.projectType && (
                        <span className="text-xs text-red-500 mt-1 block">{errors.projectType.message}</span>
                      )}
                    </div>

                    <div>
                      <select
                        {...register('scopeOfWork')}
                        defaultValue=""
                        className="w-full px-4 py-3 rounded-[10px] bg-[#F8F6F2] border border-[#E8E2D8] text-sm text-[#1F1F1F] focus:outline-none focus:border-[#8C6D46] focus:ring-4 focus:ring-[#8C6D46]/10 transition-all duration-300"
                      >
                        <option value="" disabled>Scope of Work *</option>
                        <option value="Full Turnkey Execution">Full Turnkey Execution</option>
                        <option value="Online Design Consultation">Online Design Consultation</option>
                      </select>
                      {errors.scopeOfWork && (
                        <span className="text-xs text-red-500 mt-1 block">{errors.scopeOfWork.message}</span>
                      )}
                    </div>
                  </div>

                  <div>
                    <textarea
                      {...register('message')}
                      placeholder="Message / Project Details *"
                      rows={3}
                      className="w-full px-4 py-3 rounded-[10px] bg-[#F8F6F2] border border-[#E8E2D8] text-sm text-[#1F1F1F] placeholder:text-[#6F6F6F] focus:outline-none focus:border-[#8C6D46] focus:ring-4 focus:ring-[#8C6D46]/10 transition-all duration-300 resize-none"
                    />
                    {errors.message && (
                      <span className="text-xs text-red-500 mt-1 block">{errors.message.message}</span>
                    )}
                  </div>

                  <Button type="submit" variant="brown" fillEffect={false} className="w-full py-3.5 mt-1" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting Inquiry...' : 'Submit Consultation Inquiry'}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
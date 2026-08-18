import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, CalendarCheck } from 'lucide-react';
import Button from '../components/UI/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/UI/Card';
import { Label, Input, Textarea, Select, FormError } from '../components/UI/Form';
import Toast from '../components/UI/Toast';

export const Contact: React.FC = () => {
  // Form State
  const [formData, setFormData] = useState({
    businessName: '',
    contactPerson: '',
    phone: '',
    email: '',
    businessType: '',
    quantity: '',
    address: '',
    preferredDate: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Toast State
  const [toast, setToast] = useState<{ isOpen: boolean; message: string; type: 'success' | 'error' }>({
    isOpen: false,
    message: '',
    type: 'success',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.businessName.trim()) newErrors.businessName = 'Business name is required';
    if (!formData.contactPerson.trim()) newErrors.contactPerson = 'Contact person name is required';
    
    // Simple phone check
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s\-]{8,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.businessType) newErrors.businessType = 'Please select a business type';
    if (!formData.quantity.trim()) newErrors.quantity = 'Estimated quantity is required';
    if (!formData.address.trim()) newErrors.address = 'Pickup address is required';
    if (!formData.preferredDate) newErrors.preferredDate = 'Please pick a preferred date';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      setToast({
        isOpen: true,
        message: 'Please resolve the validation errors in the form.',
        type: 'error',
      });
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);

      // Format WhatsApp message
      const waPhone = '919133659999';
      const waMessage = 
        `*New UCO Pickup Request - PVS Bio Oils*\n\n` +
        `*Business Name:* ${formData.businessName}\n` +
        `*Contact Person:* ${formData.contactPerson}\n` +
        `*Phone:* ${formData.phone}\n` +
        `*Email:* ${formData.email}\n` +
        `*Type:* ${formData.businessType}\n` +
        `*Est. Quantity:* ${formData.quantity}\n` +
        `*Address:* ${formData.address}\n` +
        `*Preferred Date:* ${formData.preferredDate}\n` +
        (formData.message ? `*Notes:* ${formData.message}` : '');
      
      const waUrl = `https://wa.me/${waPhone}?text=${encodeURIComponent(waMessage)}`;
      window.open(waUrl, '_blank');

      setToast({
        isOpen: true,
        message: 'Pickup request generated. Redirecting to WhatsApp...',
        type: 'success',
      });

      // Clear form
      setFormData({
        businessName: '',
        contactPerson: '',
        phone: '',
        email: '',
        businessType: '',
        quantity: '',
        address: '',
        preferredDate: '',
        message: '',
      });
    }, 1200);
  };

  return (
    <div className="bg-bg-premium min-h-screen py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Toast Notification */}
        <Toast
          isOpen={toast.isOpen}
          message={toast.message}
          type={toast.type}
          onClose={() => setToast((prev) => ({ ...prev, isOpen: false }))}
        />

        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-navy-primary/5 border border-navy-primary/10 text-navy-primary text-xs font-heading font-extrabold tracking-widest uppercase px-3 py-1.5 rounded-full inline-block">
            Get In Touch
          </span>
          <h1 className="text-4xl font-heading font-extrabold tracking-tight text-navy-primary mt-4">
            Let's Build a Better UCO Supply Chain
          </h1>
          <div className="w-16 h-1 bg-gold-primary mx-auto mt-4 rounded" />
          <p className="text-text-slate mt-4 text-sm sm:text-base leading-relaxed">
            Reach out to establish a transparent used cooking oil collection program for your business.
          </p>
        </div>

        {/* Form & Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Info Side (Col span 5) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Contact Details Card */}
            <Card className="bg-white border border-border-soft">
              <CardContent className="p-8 space-y-6">
                <h3 className="font-heading font-bold text-lg text-navy-primary mb-4 border-b border-border-soft/60 pb-3">
                  Contact Information
                </h3>
                
                <div className="space-y-4">
                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-navy-primary/5 text-gold-primary flex items-center justify-center shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-xs uppercase font-heading font-bold text-navy-primary">Hub Address</p>
                      <p className="text-xs text-text-slate mt-0.5">East Godavari, Andhra Pradesh, India</p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-navy-primary/5 text-gold-primary flex items-center justify-center shrink-0">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-xs uppercase font-heading font-bold text-navy-primary">Call Logistics</p>
                      <a href="tel:+919133659999" className="text-xs text-text-slate hover:text-gold-primary transition-colors block mt-0.5">
                        +91 91336 59999
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-navy-primary/5 text-gold-primary flex items-center justify-center shrink-0">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-xs uppercase font-heading font-bold text-navy-primary">Email Support</p>
                      <a href="mailto:[ADD EMAIL]" className="text-xs text-text-slate hover:text-gold-primary transition-colors block mt-0.5">
                        [ADD EMAIL]
                      </a>
                    </div>
                  </div>
                </div>

                {/* Social links */}
                <div className="pt-4 border-t border-border-soft/60">
                  <p className="text-xs uppercase font-heading font-bold text-navy-primary mb-3">Connect With Us</p>
                  <div className="flex items-center gap-3">
                    <a href="[ADD LINK]" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-bg-premium border border-border-soft flex items-center justify-center text-text-slate hover:text-gold-primary hover:border-gold-primary transition-all" aria-label="Facebook">
                      <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                      </svg>
                    </a>
                    <a href="[ADD LINK]" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-bg-premium border border-border-soft flex items-center justify-center text-text-slate hover:text-gold-primary hover:border-gold-primary transition-all" aria-label="Instagram">
                      <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.008 3.885.058 1.085.048 1.73.227 2.124.381.52.203.947.518 1.348.919.401.401.716.828.919 1.348.154.393.333 1.039.381 2.124.05 1.101.058 1.455.058 3.885 0 2.43-.008 2.784-.058 3.885-.048 1.085-.227 1.73-.381 2.124a3.86 3.86 0 01-.919 1.348 3.86 3.86 0 01-1.348.919c-.393.154-1.039.333-2.124.381-1.101.05-1.455.058-3.885.058-2.43 0-2.784-.008-3.885-.058-1.085-.048-1.73-.227-2.124-.381a3.86 3.86 0 01-1.348-.919 3.86 3.86 0 01-.919-1.348c-.154-.393-.333-1.039-.381-2.124-.05-1.101-.058-1.455-.058-3.885 0-2.43.008-2.784.058-3.885.048-1.085.227-1.73.381-2.124.203-.52.518-.947.919-1.348.401-.401.828-.716 1.348-.919.393-.154 1.039-.333 2.124-.381 1.101-.05 1.455-.058 3.885-.058zm0 1.902c-2.39 0-2.673.008-3.616.052-.871.04-1.342.185-1.657.307-.417.162-.714.356-.1.03.73-.102 1.096-.102 1.348.163.417.162.714.356.919.73.122.315.267.786.307 1.657.044.943.052 1.226.052 3.616s-.008 2.673-.052 3.616c-.04.871-.185 1.342-.307 1.657-.162.417-.356.714-.73.919-.315.122-.786.267-1.657.307-.943.044-1.226.052-3.616.052s-2.673-.008-3.616-.052c-.871-.04-1.342-.185-1.657-.307a2.008 2.008 0 01-.919-.73 2.008 2.008 0 01-.307-1.657c-.044-.943-.052-1.226-.052-3.616s.008-2.673.052-3.616c.04-.871.185-1.342.307-1.657.162-.417.356-.714.73-.919.315-.122.786-.267 1.657-.307.943-.044 1.226-.052 3.616-.052zm0 2.946a5.152 5.152 0 100 10.304 5.152 5.152 0 000-10.304zm0 8.402a3.25 3.25 0 110-6.5 3.25 3.25 0 010 6.5zm5.793-9.529a1.208 1.208 0 11-2.417 0 1.208 1.208 0 012.417 0z" clipRule="evenodd" />
                      </svg>
                    </a>
                    <a href="[ADD LINK]" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-bg-premium border border-border-soft flex items-center justify-center text-text-slate hover:text-gold-primary hover:border-gold-primary transition-all" aria-label="LinkedIn">
                      <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                      </svg>
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Business Hours Card */}
            <Card className="bg-navy-primary text-white border border-white/5">
              <CardContent className="p-8 space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-gold-primary/10 rounded-lg text-gold-primary">
                    <Clock size={20} />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white">Business Hours</h3>
                </div>
                
                <div className="space-y-3 text-xs leading-relaxed text-slate-300">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span>Dispatch & Processing Hub</span>
                    <span className="font-semibold text-white">Mon–Fri 09:30 AM–06:30 PM</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span>Scheduled Restaurant Pickups</span>
                    <span className="font-semibold text-white">Sat 09:30 AM–04:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="text-red-400 font-semibold uppercase">Closed</span>
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>

          {/* Form Side (Col span 7) */}
          <div className="lg:col-span-7">
            <Card className="bg-white border border-border-soft shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-2 mb-1">
                  <CalendarCheck className="text-gold-primary" size={20} />
                  <CardTitle className="text-xl">Schedule a UCO Pickup</CardTitle>
                </div>
                <CardDescription className="text-xs">
                  Fill in the details below to request a free cooking oil collection. Our logistics team will verify details and reach out.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  {/* Grid fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Business Name */}
                    <div className="flex flex-col space-y-1">
                      <Label htmlFor="businessName">Business Name</Label>
                      <Input
                        id="businessName"
                        name="businessName"
                        placeholder="e.g. Grand Plaza Restaurant"
                        value={formData.businessName}
                        onChange={handleInputChange}
                        error={!!errors.businessName}
                      />
                      <FormError message={errors.businessName} />
                    </div>

                    {/* Contact Person */}
                    <div className="flex flex-col space-y-1">
                      <Label htmlFor="contactPerson">Contact Person</Label>
                      <Input
                        id="contactPerson"
                        name="contactPerson"
                        placeholder="e.g. Ramesh Kumar"
                        value={formData.contactPerson}
                        onChange={handleInputChange}
                        error={!!errors.contactPerson}
                      />
                      <FormError message={errors.contactPerson} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone Number */}
                    <div className="flex flex-col space-y-1">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="e.g. +91 98765 43210"
                        value={formData.phone}
                        onChange={handleInputChange}
                        error={!!errors.phone}
                      />
                      <FormError message={errors.phone} />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col space-y-1">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="e.g. info@grandplaza.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        error={!!errors.email}
                      />
                      <FormError message={errors.email} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Business Type */}
                    <div className="flex flex-col space-y-1">
                      <Label htmlFor="businessType">Business Type</Label>
                      <Select
                        id="businessType"
                        name="businessType"
                        value={formData.businessType}
                        onChange={handleInputChange}
                        error={!!errors.businessType}
                      >
                        <option value="">Select Option</option>
                        <option value="Restaurant">Restaurant</option>
                        <option value="Hotel">Hotel</option>
                        <option value="Caterer">Caterer</option>
                        <option value="Commercial Kitchen">Commercial Kitchen</option>
                        <option value="Cloud Kitchen">Cloud Kitchen</option>
                        <option value="Other">Other</option>
                      </Select>
                      <FormError message={errors.businessType} />
                    </div>

                    {/* Estimated UCO Quantity */}
                    <div className="flex flex-col space-y-1">
                      <Label htmlFor="quantity">Est. UCO Quantity (Liters)</Label>
                      <Input
                        id="quantity"
                        name="quantity"
                        placeholder="e.g. 50 Liters"
                        value={formData.quantity}
                        onChange={handleInputChange}
                        error={!!errors.quantity}
                      />
                      <FormError message={errors.quantity} />
                    </div>
                  </div>

                  {/* Pickup Address */}
                  <div className="flex flex-col space-y-1">
                    <Label htmlFor="address">Pickup Address</Label>
                    <Input
                      id="address"
                      name="address"
                      placeholder="Street address, City, East Godavari, AP"
                      value={formData.address}
                      onChange={handleInputChange}
                      error={!!errors.address}
                    />
                    <FormError message={errors.address} />
                  </div>

                  {/* Preferred Pickup Date */}
                  <div className="flex flex-col space-y-1">
                    <Label htmlFor="preferredDate">Preferred Pickup Date</Label>
                    <Input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      value={formData.preferredDate}
                      onChange={handleInputChange}
                      error={!!errors.preferredDate}
                    />
                    <FormError message={errors.preferredDate} />
                  </div>

                  {/* Message */}
                  <div className="flex flex-col space-y-1">
                    <Label htmlFor="message">Special Instructions (Optional)</Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={3}
                      placeholder="Any details about access, container counts, or time slots..."
                      value={formData.message}
                      onChange={handleInputChange}
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      className="w-full justify-center text-navy-primary font-bold py-3"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Submitting Request...' : 'Request Pickup'}
                    </Button>
                  </div>

                </form>
              </CardContent>
            </Card>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Contact;

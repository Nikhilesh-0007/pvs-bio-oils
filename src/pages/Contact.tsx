import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, CalendarCheck, Info } from 'lucide-react';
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
    state: '',
    pinCode: '',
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

  const getStateFromPinCode = (pinCode: string): string => {
    const cleanPin = pinCode.trim();
    if (cleanPin.length < 2) return '';
    const prefix2 = cleanPin.substring(0, 2);
    const prefixVal = parseInt(prefix2, 10);
    
    if (prefixVal === 11) return 'Delhi';
    if (prefixVal >= 12 && prefixVal <= 13) return 'Haryana';
    if (prefixVal >= 14 && prefixVal <= 15) return 'Punjab';
    if (prefixVal === 16) return 'Haryana / Punjab';
    if (prefixVal === 17) return 'Himachal Pradesh';
    if (prefixVal >= 18 && prefixVal <= 19) return 'Jammu & Kashmir';
    if (prefixVal >= 20 && prefixVal <= 23) return 'Uttar Pradesh';
    if (prefixVal >= 24 && prefixVal <= 26) return 'Uttarakhand';
    if (prefixVal >= 27 && prefixVal <= 28) return 'Uttar Pradesh';
    if (prefixVal >= 30 && prefixVal <= 34) return 'Rajasthan';
    if (prefixVal >= 36 && prefixVal <= 39) return 'Gujarat';
    if (prefixVal >= 40 && prefixVal <= 44) return 'Maharashtra';
    if (prefixVal >= 45 && prefixVal <= 48) return 'Madhya Pradesh';
    if (prefixVal === 49) return 'Chhattisgarh';
    if (prefixVal === 50) return 'Telangana';
    if (prefixVal >= 51 && prefixVal <= 53) return 'Andhra Pradesh';
    if (prefixVal >= 56 && prefixVal <= 59) return 'Karnataka';
    if (prefixVal >= 60 && prefixVal <= 64) return 'Tamil Nadu';
    if (prefixVal >= 67 && prefixVal <= 69) return 'Kerala';
    if (prefixVal >= 70 && prefixVal <= 74) return 'West Bengal';
    if (prefixVal >= 75 && prefixVal <= 77) return 'Odisha';
    if (prefixVal === 78) return 'Assam';
    if (prefixVal === 79) return 'North East';
    if (prefixVal >= 80 && prefixVal <= 85) {
      if (prefixVal >= 81 && prefixVal <= 83) return 'Jharkhand';
      return 'Bihar';
    }
    return '';
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: value,
      };

      if (name === 'pinCode') {
        const detectedState = getStateFromPinCode(value);
        if (detectedState) {
          updated.state = detectedState;
          if (errors.state) {
            setErrors((err) => {
              const next = { ...err };
              delete next.state;
              return next;
            });
          }
        }
      }

      return updated;
    });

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
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.pinCode.trim()) {
      newErrors.pinCode = 'PIN code is required';
    } else if (!/^[1-9][0-9]{5}$/.test(formData.pinCode.trim())) {
      newErrors.pinCode = 'Please enter a valid 6-digit PIN code';
    }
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
      const waPhone = '919985174848';
      const waMessage = 
        `*New UCO Pickup Request - PVS Bio Oils*\n\n` +
        `*Business Name:* ${formData.businessName}\n` +
        `*Contact Person:* ${formData.contactPerson}\n` +
        `*Phone:* ${formData.phone}\n` +
        `*Email:* ${formData.email}\n` +
        `*Type:* ${formData.businessType}\n` +
        `*Est. Quantity:* ${formData.quantity}\n` +
        `*Address:* ${formData.address}\n` +
        `*State:* ${formData.state}\n` +
        `*PIN Code:* ${formData.pinCode}\n` +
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
        state: '',
        pinCode: '',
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
            <Card className="bg-white border border-border-soft shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-2 mb-1">
                  <Info className="text-gold-primary" size={20} />
                  <CardTitle className="text-xl">Contact Information</CardTitle>
                </div>
                <CardDescription className="text-xs">
                  Direct channels to our dispatch hub, logistics desk, and customer support.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-6">
                
                <div className="space-y-4">
                  {/* Address */}
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gold-primary/10 text-gold-primary flex items-center justify-center shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider font-heading font-extrabold text-slate-500">Hub Address</p>
                      <p className="text-sm font-bold text-navy-primary mt-0.5">East Godavari, Andhra Pradesh, India</p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gold-primary/10 text-gold-primary flex items-center justify-center shrink-0">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider font-heading font-extrabold text-slate-500">Call Logistics</p>
                      <a href="tel:+919985174848" className="text-sm font-bold text-navy-primary hover:text-gold-primary transition-colors block mt-0.5">
                        +91 99851 74848
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gold-primary/10 text-gold-primary flex items-center justify-center shrink-0">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider font-heading font-extrabold text-slate-500">Email Support</p>
                      <a href="mailto:[ADD EMAIL]" className="text-sm font-bold text-navy-primary hover:text-gold-primary transition-colors block mt-0.5">
                        [ADD EMAIL]
                      </a>
                    </div>
                  </div>
                </div>

                {/* Social links */}
                <div className="pt-4 border-t border-border-soft/60">
                  <p className="text-xs uppercase font-heading font-bold text-navy-primary mb-3">Connect With Us</p>
                  <div className="flex items-center gap-3">
                    <a 
                      href="https://www.instagram.com/pvs_bio_oils?igsi=ZnJlYTczdTF0ajhm" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-9 h-9 rounded-lg bg-bg-premium border border-border-soft flex items-center justify-center text-text-slate hover:text-gold-primary hover:border-gold-primary transition-all" 
                      aria-label="Instagram"
                    >
                      <svg 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        className="w-[18px] h-[18px]"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Business Hours Card */}
            <div className="rounded-xl border border-white/5 bg-navy-primary text-white shadow-sm transition-all duration-300 hover:shadow-md p-8 space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-gold-primary/10 rounded-lg text-gold-primary">
                  <Clock size={20} />
                </div>
                <h3 className="font-heading font-bold text-lg text-white">Business Hours</h3>
              </div>
              
              <div className="space-y-3 text-sm leading-relaxed text-slate-300">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span>Monday to Friday</span>
                  <span className="font-semibold text-white text-right ml-4">9:00 AM–7:00 PM</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span>Saturday</span>
                  <span className="font-semibold text-white text-right ml-4">09:30 AM–04:00 PM</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Sunday</span>
                  <span className="text-red-400 font-semibold uppercase text-right ml-4">Closed (Emergency/On-Call Customer Support Only)</span>
                </div>
              </div>
            </div>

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

                  {/* PIN Code and State Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* PIN Code */}
                    <div className="flex flex-col space-y-1">
                      <Label htmlFor="pinCode">PIN Code</Label>
                      <Input
                        id="pinCode"
                        name="pinCode"
                        placeholder="e.g. 533001"
                        value={formData.pinCode}
                        onChange={handleInputChange}
                        error={!!errors.pinCode}
                      />
                      <FormError message={errors.pinCode} />
                    </div>

                    {/* State */}
                    <div className="flex flex-col space-y-1">
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        name="state"
                        placeholder="e.g. Andhra Pradesh"
                        value={formData.state}
                        onChange={handleInputChange}
                        error={!!errors.state}
                      />
                      <FormError message={errors.state} />
                    </div>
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

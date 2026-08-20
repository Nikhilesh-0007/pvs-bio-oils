import React, { useState } from 'react';
import { CalendarCheck, ShieldCheck, Scale, Coins, Clock } from 'lucide-react';
import Button from '../components/UI/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/UI/Card';
import { Label, Input, Textarea, Select, FormError } from '../components/UI/Form';
import Toast from '../components/UI/Toast';

export const Pickup: React.FC = () => {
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
            Collection Request
          </span>
          <h1 className="text-4xl font-heading font-extrabold tracking-tight text-navy-primary mt-4">
            Schedule a UCO Pickup
          </h1>
          <div className="w-16 h-1 bg-gold-primary mx-auto mt-4 rounded" />
          <p className="text-text-slate mt-4 text-sm sm:text-base leading-relaxed">
            Quick, clean UCO collection setup with digital logs and immediate payout at your convenience.
          </p>
        </div>

        {/* Form and Benefit Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          
          {/* Benefit Card (Col span 4) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Guarantee Box */}
            <div className="bg-navy-primary text-white p-6 rounded-2xl border border-white/5 space-y-6 shadow-xl">
              <h3 className="font-heading font-bold text-lg text-white border-b border-white/5 pb-3">
                Our Collection Standards
              </h3>
              
              <div className="space-y-4 text-xs">
                {/* 1 */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gold-primary/10 flex items-center justify-center text-gold-primary shrink-0">
                    <Scale size={16} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-white uppercase tracking-wider">Digital Calibration</h4>
                    <p className="text-slate-400 mt-0.5 leading-relaxed">Precise weight measurement verified on-site by your kitchen staff.</p>
                  </div>
                </div>

                {/* 2 */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gold-primary/10 flex items-center justify-center text-gold-primary shrink-0">
                    <Coins size={16} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-white uppercase tracking-wider">Spot Payouts</h4>
                    <p className="text-slate-400 mt-0.5 leading-relaxed">Payout is processed immediately at the moment of UCO loading.</p>
                  </div>
                </div>

                {/* 3 */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gold-primary/10 flex items-center justify-center text-gold-primary shrink-0">
                    <ShieldCheck size={16} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-white uppercase tracking-wider">Compliance Logging</h4>
                    <p className="text-slate-400 mt-0.5 leading-relaxed">Digital receipt verification aligns with FSSAI RUCO compliance parameters.</p>
                  </div>
                </div>

                {/* 4 */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gold-primary/10 flex items-center justify-center text-gold-primary shrink-0">
                    <Clock size={16} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-white uppercase tracking-wider">Timely Dispatch</h4>
                    <p className="text-slate-400 mt-0.5 leading-relaxed">Reliable collection vehicles that operate on flexible, structured hours.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-border-soft p-5 rounded-2xl text-xs text-text-slate leading-relaxed">
              <span className="font-heading font-bold text-navy-primary block mb-2 uppercase tracking-wide">
                No Service Fee
              </span>
              Our used cooking oil collection and logistics services are 100% free of charge for commercial food establishments in East Godavari.
            </div>

          </div>

          {/* Form Card (Col span 8) */}
          <div className="lg:col-span-8">
            <Card className="bg-white border border-border-soft shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-2 mb-1">
                  <CalendarCheck className="text-gold-primary" size={20} />
                  <CardTitle className="text-xl">Request UCO Pickup</CardTitle>
                </div>
                <CardDescription className="text-xs">
                  Provide your kitchen details and estimated oil quantity to queue your collection request.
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
                        placeholder="e.g. Grand Plaza Hotel"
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
                        placeholder="e.g. Anand Kumar"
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
                        placeholder="e.g. +91 99999 88888"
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
                        placeholder="e.g. anand@grandplaza.com"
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
                        placeholder="e.g. 100 Liters"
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
                    <Label htmlFor="message">Special Notes (Optional)</Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={3}
                      placeholder="Specify preferred timing slots or number of drums ready for pickup..."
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
                      {isSubmitting ? 'Sending Request...' : 'Schedule Pickup'}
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

export default Pickup;

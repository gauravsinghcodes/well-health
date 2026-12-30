import { useState } from 'react';
import { Check, Info, Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStore } from '@/context/StoreContext';

export function ContactPage() {
  const { pushToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Product Question');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || message.trim().length < 8) {
      setError('Please enter your name, a valid email address, and a short message.');
      return;
    }
    setError('');
    setSubmitted(true);
    pushToast('Message preview submitted', 'Frontend only — no email sent', 'accent');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-14 sm:py-22">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Info */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E06319]">
            Contact &amp; Support
          </p>
          <h1 className="font-display text-[42px] sm:text-[54px] leading-[1.02] text-[#132E24]">
            We’d love to <span className="editorial-italic">hear from you.</span>
          </h1>
          <p className="text-[15px] leading-relaxed text-[#5A615D]">
            Questions about our effervescent formulations, daily timing, or bulk wellness orders? Reach out below.
          </p>

          <div className="space-y-4 pt-4">
            {[
              {
                icon: Mail,
                label: 'Support Email',
                value: '[Client Confirmation Required]',
              },
              {
                icon: Phone,
                label: 'Customer Care Line',
                value: '[Client Confirmation Required]',
              },
              {
                icon: MapPin,
                label: 'Registered Office',
                value: '[Client Address Pending Confirmation]',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3.5 rounded-2xl border border-[#132E24]/10 bg-[#F3EDE2]/60 p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#132E24] text-[#FAF7F2]">
                  <item.icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#5A615D]">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium text-[#132E24] mt-0.5">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2.5 rounded-2xl border border-[#132E24]/10 bg-[#FDF0E6] p-4 text-xs leading-relaxed text-[#5A615D]">
            <Info className="h-4 w-4 shrink-0 text-[#E06319] mt-0.5" />
            <span>
              The existing staging site did not publish contact details, email, or physical address. These fields are intentionally marked as placeholders for client confirmation.
            </span>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[#132E24]/10 bg-[#F3EDE2]/55 p-6 sm:p-10">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#132E24] text-[#FAF7F2]">
                  <Check className="h-6 w-6" />
                </span>
                <h2 className="font-display text-3xl text-[#132E24]">
                  Thank you, {name}
                </h2>
                <p className="text-sm text-[#5A615D] max-w-md mx-auto">
                  Your inquiry passed frontend validation. Because this is a frontend-only client pitch redesign, no backend submission was made.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                >
                  Send Another Preview Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#5A615D] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="h-11 w-full rounded-xl border border-[#132E24]/16 bg-[#FAF7F2] px-4 text-sm text-[#132E24] focus:border-[#132E24] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#5A615D] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="h-11 w-full rounded-xl border border-[#132E24]/16 bg-[#FAF7F2] px-4 text-sm text-[#132E24] focus:border-[#132E24] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#5A615D] mb-1.5">
                    Topic
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="h-11 w-full rounded-xl border border-[#132E24]/16 bg-[#FAF7F2] px-4 text-sm text-[#132E24] focus:border-[#132E24] focus:outline-none"
                  >
                    <option>Product Question</option>
                    <option>Order &amp; Delivery</option>
                    <option>Combo &amp; Refill Plans</option>
                    <option>Wholesale / Partnership</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#5A615D] mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how we can help…"
                    className="w-full rounded-xl border border-[#132E24]/16 bg-[#FAF7F2] p-4 text-sm text-[#132E24] focus:border-[#132E24] focus:outline-none resize-none"
                  />
                </div>

                {error && <p className="text-xs text-[#B6332D]">{error}</p>}

                <Button type="submit" size="lg" className="w-full sm:w-auto px-10">
                  Submit Inquiry (Preview)
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { schoolConfig } from "@/config/school";

export default function EnquiryForm({ defaultType = "Admissions Enquiry" }) {
  const [formData, setFormData] = useState({
    enquiryType: defaultType,
    parentName: "",
    studentName: "",
    phone: "",
    email: "",
    classInterested: "",
    message: "",
    honeypot: "",
  });

  const [status, setStatus] = useState("idle"); // idle | loading | success | error | unconfigured
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    // Spam honeypot check
    if (formData.honeypot) return;

    if (!formData.parentName.trim() || !formData.phone.trim() || !formData.classInterested) {
      setErrorMsg("Please fill in Parent Name, Phone Number, and Class Interested In.");
      setStatus("error");
      return;
    }

    const endpoint = schoolConfig.contact.formEndpoint;
    if (!endpoint) {
      setStatus("unconfigured");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          enquiryType: formData.enquiryType,
          parentName: formData.parentName,
          studentName: formData.studentName,
          phone: formData.phone,
          email: formData.email,
          classInterested: formData.classInterested,
          message: formData.message,
        }),
      });

      if (!res.ok) throw new Error("Submission failed");
      setStatus("success");
      setFormData({
        enquiryType: defaultType,
        parentName: "",
        studentName: "",
        phone: "",
        email: "",
        classInterested: "",
        message: "",
        honeypot: "",
      });
    } catch {
      setStatus("error");
      setErrorMsg("We could not submit your enquiry right now. Please try again later.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Honeypot for spam protection */}
      <input
        type="text"
        name="honeypot"
        value={formData.honeypot}
        onChange={handleChange}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="enquiryType" className="block text-sm font-semibold text-navy-900 mb-1.5">
            Enquiry Type
          </label>
          <select
            id="enquiryType"
            name="enquiryType"
            value={formData.enquiryType}
            onChange={handleChange}
            className="w-full rounded-xl border border-navy-900/20 bg-white px-4 py-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
          >
            <option value="Admissions Enquiry">Admissions Enquiry</option>
            <option value="Competitive Exams (JEE/NEET/NDA/MHT-CET)">
              Competitive Exams (JEE / NEET / NDA / MHT-CET)
            </option>
            <option value="Campus Visit">Campus Visit</option>
            <option value="General Enquiry">General Enquiry</option>
          </select>
        </div>

        <div>
          <label htmlFor="classInterested" className="block text-sm font-semibold text-navy-900 mb-1.5">
            Class Interested In *
          </label>
          <select
            id="classInterested"
            name="classInterested"
            value={formData.classInterested}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-navy-900/20 bg-white px-4 py-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
          >
            <option value="">Select Class / Program</option>
            <option value="Kindergarten (Nursery / LKG / UKG)">Kindergarten (Nursery / LKG / UKG)</option>
            <option value="Primary (Classes 1 – 5)">Primary (Classes 1 – 5)</option>
            <option value="Secondary (Classes 6 – 10)">Secondary (Classes 6 – 10)</option>
            <option value="Higher Secondary (Class 11 – 12)">Higher Secondary (Class 11 – 12)</option>
            <option value="Competitive Exam Integrated">Competitive Exam Integrated</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="parentName" className="block text-sm font-semibold text-navy-900 mb-1.5">
            Parent / Guardian Name *
          </label>
          <input
            id="parentName"
            name="parentName"
            type="text"
            required
            value={formData.parentName}
            onChange={handleChange}
            placeholder="Enter parent's full name"
            className="w-full rounded-xl border border-navy-900/20 bg-white px-4 py-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
          />
        </div>

        <div>
          <label htmlFor="studentName" className="block text-sm font-semibold text-navy-900 mb-1.5">
            Student Name
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            value={formData.studentName}
            onChange={handleChange}
            placeholder="Enter student's full name"
            className="w-full rounded-xl border border-navy-900/20 bg-white px-4 py-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-navy-900 mb-1.5">
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="e.g. +91 98XXXXXXXX"
            className="w-full rounded-xl border border-navy-900/20 bg-white px-4 py-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-navy-900 mb-1.5">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="parent@example.com"
            className="w-full rounded-xl border border-navy-900/20 bg-white px-4 py-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-navy-900 mb-1.5">
          Message / Questions
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Share any questions regarding admissions, boards, or competitive exam preparation..."
          className="w-full rounded-xl border border-navy-900/20 bg-white px-4 py-3 text-sm text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
        />
      </div>

      {status === "error" && (
        <div className="flex items-start gap-2.5 p-4 rounded-xl bg-red-50 text-red-800 text-sm border border-red-200">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {status === "unconfigured" && (
        <div className="flex items-start gap-2.5 p-4 rounded-xl bg-amber-50 text-amber-900 text-sm border border-amber-200">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>
            Online form submission endpoint is not yet configured. Please visit
            the school office at {schoolConfig.location.fullAddress} or configure{" "}
            <code className="font-mono text-xs">NEXT_PUBLIC_FORM_ENDPOINT</code>.
          </span>
        </div>
      )}

      {status === "success" && (
        <div className="flex items-start gap-2.5 p-4 rounded-xl bg-green-50 text-green-900 text-sm border border-green-200">
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          <span>
            Thank you! Your enquiry has been submitted. Our admissions office
            will get in touch with you shortly.
          </span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 disabled:opacity-60 text-white font-semibold px-8 py-3.5 rounded-full shadow-md transition-all cursor-pointer"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            Submit Enquiry
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}

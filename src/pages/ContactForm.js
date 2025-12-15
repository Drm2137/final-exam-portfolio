import { useState } from "react";
import PageCard from "../components/PageCard";

function ContactForm({ theme }) {
  const isDark = theme === "dark";
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const errs = {};

    if (!form.name.trim()) errs.name = "Name is required";

    if (!form.email.trim()) {
      errs.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      errs.email = "Invalid email format";
    }

    if (!form.date) {
      errs.date = "Date is required";
    } else if (form.date < today) {
      errs.date = "Past dates are not allowed";
    }

    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    console.log("Contact Form Submitted:", form);

    setSubmittedData(form);
    setForm({ name: "", email: "", date: "", message: "" });
    setErrors({});
  };

  return (
    <PageCard
      theme={theme}
      title="Contact Form"
      subtitle="Form Handling & Validation"
      centered
    >
      {/* SHOW FORM ONLY IF NOT SUBMITTED */}
      {!submittedData && (
        <form className="text-start mt-4" onSubmit={handleSubmit}>
          <label>Name *</label>
          <input
            className="form-control mb-1"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && (
            <small className="text-danger">{errors.name}</small>
          )}

          <label className="mt-3">Email *</label>
          <input
            className="form-control mb-1"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && (
            <small className="text-danger">{errors.email}</small>
          )}

          <label className="mt-3">Preferred Contact Date *</label>
          <input
            type="date"
            min={today}
            className="form-control mb-1"
            name="date"
            value={form.date}
            onChange={handleChange}
          />
          {errors.date && (
            <small className="text-danger">{errors.date}</small>
          )}

          <label className="mt-3">Message</label>
          <textarea
            className="form-control mb-3"
            name="message"
            value={form.message}
            onChange={handleChange}
            rows="4"
          />

          <button className="btn btn-primary">Submit</button>
        </form>
      )}

      {/* SHOW CONFIRMATION AFTER SUBMISSION */}
      {submittedData && (
        <div
          className="mt-4 p-4 rounded"
          style={{
            background: isDark ? "#0f172a" : "#f8fafc",
            color: isDark ? "#e5e7eb" : "#111827",
            border: "1px solid rgba(0,0,0,0.1)"
          }}
        >
          <h4 className="text-success mb-3">
            Thank you for contacting us!
          </h4>

          <p>
            We have successfully received your message. Our team will review
            your request and get back to you shortly.
          </p>

          <hr />

          <h6>Submitted Details</h6>
          <p><strong>Name:</strong> {submittedData.name}</p>
          <p><strong>Email:</strong> {submittedData.email}</p>
          <p><strong>Preferred Date:</strong> {submittedData.date}</p>
          {submittedData.message && (
            <p><strong>Message:</strong> {submittedData.message}</p>
          )}

          <button
            className="btn btn-outline-primary mt-3"
            onClick={() => setSubmittedData(null)}
          >
            Submit Another Response
          </button>
        </div>
      )}
    </PageCard>
  );
}

export default ContactForm;

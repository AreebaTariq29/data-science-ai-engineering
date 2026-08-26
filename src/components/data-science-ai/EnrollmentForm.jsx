import { useState } from "react";

const EnrollmentForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    program: "",
    city: "",
    message: "",
    terms: false,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });

    // Clear error when user starts correcting the field
    setErrors({
      ...errors,
      [name]: "",
    });

    setSubmitted(false);
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    } else if (!/^[0-9+\-\s()]{7,20}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    if (!formData.program) {
      newErrors.program = "Please select a program.";
    }

    if (!formData.city.trim()) {
      newErrors.city = "Please enter your city.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your inquiry.";
    }

    if (!formData.terms) {
      newErrors.terms =
        "Please agree to the terms before submitting.";
    }

    return newErrors;
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);

    console.log("Enrollment Inquiry:", formData);
  };

  return (
    <section className="enrollment-section">
      <div className="enrollment-container">

        <div className="enrollment-heading">
          <p className="section-tag">
            ENROLLMENT & INQUIRY
          </p>

          <h2>
            Start Your Data Science & AI Journey
          </h2>

          <p>
            Interested in learning Data Science, Artificial
            Intelligence, or Python? Fill out the form and
            our team can help you choose the right program.
          </p>
        </div>

        <form
          className="enrollment-form"
          onSubmit={handleSubmit}
          noValidate
        >

          {/* Full Name */}
          <div className="form-group">
            <label htmlFor="fullName">
              Full Name
            </label>

            <input
              id="fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
            />

            {errors.fullName && (
              <p className="form-error">
                {errors.fullName}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">
              Email Address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
            />

            {errors.email && (
              <p className="form-error">
                {errors.email}
              </p>
            )}
          </div>

          {/* Phone */}
          <div className="form-group">
            <label htmlFor="phone">
              Phone Number
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+92 300 1234567"
            />

            {errors.phone && (
              <p className="form-error">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Program */}
          <div className="form-group">
            <label htmlFor="program">
              Select Program
            </label>

            <select
              id="program"
              name="program"
              value={formData.program}
              onChange={handleChange}
            >
              <option value="">
                Choose a program
              </option>

              <option value="Python for Beginners">
                Python for Beginners
              </option>

              <option value="Data Science Islamabad">
                Data Science Islamabad
              </option>

              <option value="AI Bootcamp">
                AI Bootcamp
              </option>
            </select>

            {errors.program && (
              <p className="form-error">
                {errors.program}
              </p>
            )}
          </div>

          {/* City */}
          <div className="form-group">
            <label htmlFor="city">
              City
            </label>

            <input
              id="city"
              name="city"
              type="text"
              value={formData.city}
              onChange={handleChange}
              placeholder="e.g. Islamabad"
            />

            {errors.city && (
              <p className="form-error">
                {errors.city}
              </p>
            )}
          </div>

          {/* Message */}
          <div className="form-group full-width">
            <label htmlFor="message">
              Your Inquiry
            </label>

            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us what you would like to know..."
            />

            {errors.message && (
              <p className="form-error">
                {errors.message}
              </p>
            )}
          </div>

          {/* Terms */}
          <div className="form-checkbox full-width">
            <label>
              <input
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={handleChange}
              />

              <span>
                I agree to be contacted regarding Data Science
                and AI programs.
              </span>
            </label>

            {errors.terms && (
              <p className="form-error">
                {errors.terms}
              </p>
            )}
          </div>

          {/* Submit */}
          <div className="form-submit full-width">

            <button type="submit">
              Submit Inquiry
            </button>

            {submitted && (
              <p className="form-success">
                Your inquiry has been submitted successfully!
              </p>
            )}

          </div>

        </form>

      </div>
    </section>
  );
};

export default EnrollmentForm;
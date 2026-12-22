
import { useState } from "react";
import "../component/HelpSupport.css";

function HelpSupport() {
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [success, setSuccess] = useState("");

  const [supportForm, setSupportForm] = useState({
    name: "",
    email: "",
    phone: "",
    category: "",
    orderId: "",
    message: "",
  });

  const faqs = [
    {
      category: "Orders",
      question: "How can I track my order?",
      answer:
        "Visit My Orders from your profile to check your current order status. You can see updates such as Order Placed, Preparing, Out for Delivery and Delivered.",
    },
    {
      category: "Orders",
      question: "Can I cancel my order?",
      answer:
        "You can request cancellation through the order details page. Cancellation availability depends on the current preparation status of your order.",
    },
    {
      category: "Orders",
      question: "What should I do if my order is delayed?",
      answer:
        "Check your order status in My Orders. If your order is taking longer than expected, contact our support team using the form below.",
    },
    {
      category: "Payments",
      question: "What payment options are available?",
      answer:
        "FoodieHub currently supports Cash on Delivery (COD). You can pay the delivery partner when your order arrives.",
    },
    {
      category: "Payments",
      question: "What if I have an issue with my payment?",
      answer:
        "For payment-related concerns, submit a support request with your order ID and a description of the issue.",
    },
    {
      category: "Delivery",
      question: "Can I change my delivery address?",
      answer:
        "You can manage your saved addresses from My Profile. For an already placed order, contact support to check whether an address change is possible.",
    },
    {
      category: "Delivery",
      question: "Can I add delivery instructions?",
      answer:
        "Yes! You can add instructions such as calling before delivery or ringing the doorbell while saving your delivery address.",
    },
    {
      category: "Account",
      question: "How can I update my profile details?",
      answer:
        "Open My Profile and select Edit Profile to update your personal information.",
    },
    {
      category: "Account",
      question: "How can I contact FoodieHub?",
      answer:
        "You can send us a message through the contact support form on this page. Include your contact details and a clear description of your concern.",
    },
  ];

  const categories = [
    {
      icon: "📦",
      title: "Orders & Tracking",
      description: "Order status, cancellation and delays",
    },
    {
      icon: "💳",
      title: "Payments",
      description: "COD and payment-related queries",
    },
    {
      icon: "🛵",
      title: "Delivery Issues",
      description: "Delivery address and delivery concerns",
    },
    {
      icon: "👤",
      title: "Account & Profile",
      description: "Profile, login and account assistance",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSupportForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Frontend-only support request
    const request = {
      ...supportForm,
      id: Date.now(),
      date: new Date().toISOString(),
      status: "Pending",
    };

    console.log("Support Request:", request);

    setSuccess(
      "Your support request has been submitted successfully!"
    );

    setSupportForm({
      name: "",
      email: "",
      phone: "",
      category: "",
      orderId: "",
      message: "",
    });
  };

  const toggleFAQ = (index) => {
    setActiveFAQ((prev) => (prev === index ? null : index));
  };

  return (
    <div className="HelpPage">
      <div className="HelpContainer">

        {/* HERO SECTION */}
        <section className="HelpHero">
          <span>WE ARE HERE FOR YOU</span>

          <h1>How Can We Help You?</h1>

          <p>
            Have a question or facing an issue? We're here
            to make your FoodieHub experience better.
          </p>

          <a href="#faq" className="HelpHeroBtn">
            Explore FAQs ↓
          </a>
        </section>

        {/* SUPPORT CATEGORIES */}
        <section className="HelpCategoriesSection">

          <div className="HelpSectionHeading">
            <span>NEED ASSISTANCE?</span>
            <h2>What Can We Help With?</h2>
            <p>
              Choose a topic to find the assistance you need.
            </p>
          </div>

          <div className="HelpCategoriesGrid">

            {categories.map((category) => (
              <button
                type="button"
                className="HelpCategoryCard"
                key={category.title}
                onClick={() => {
                  const match = faqs.find(
                    (faq) =>
                      faq.category ===
                      (category.title.startsWith("Orders")
                        ? "Orders"
                        : category.title.startsWith("Payments")
                          ? "Payments"
                          : category.title.startsWith("Delivery")
                            ? "Delivery"
                            : "Account")
                  );

                  const index = faqs.indexOf(match);

                  setActiveFAQ(index);
                  document
                    .getElementById("faq")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span className="HelpCategoryIcon">
                  {category.icon}
                </span>

                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </button>
            ))}

          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="FAQSection" id="faq">

          <div className="HelpSectionHeading">
            <span>QUICK ANSWERS</span>
            <h2>Frequently Asked Questions</h2>
            <p>
              Find answers to the most common questions.
            </p>
          </div>

          <div className="FAQList">

            {faqs.map((faq, index) => (
              <div
                className={`FAQItem ${
                  activeFAQ === index ? "FAQActive" : ""
                }`}
                key={faq.question}
              >
                <button
                  type="button"
                  className="FAQQuestion"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={activeFAQ === index}
                >
                  <span>{faq.question}</span>

                  <span className="FAQIcon">
                    {activeFAQ === index ? "−" : "+"}
                  </span>
                </button>

                {activeFAQ === index && (
                  <div className="FAQAnswer">
                    <p>{faq.answer}</p>
                  </div>
                )}

              </div>
            ))}

          </div>
        </section>

        {/* CONTACT SUPPORT */}
        <section className="ContactSupportSection">

          <div className="HelpSectionHeading">
            <span>WE WOULD LOVE TO HELP</span>
            <h2>Contact Our Support Team</h2>
            <p>
              Couldn't find your answer? Send us a message
              and tell us how we can assist you.
            </p>
          </div>

          <div className="ContactSupportCard">

            <div className="ContactInfo">

              <span className="ContactSmallHeading">
                FOODIEHUB SUPPORT
              </span>

              <h2>Let's make things better together!</h2>

              <p>
                Your experience matters to us. Share your
                concern and we'll help you find a solution.
              </p>

              <div className="ContactInfoItem">
                <span>📩</span>
                <div>
                  <h4>Support Assistance</h4>
                  <p>Submit your query using the form.</p>
                </div>
              </div>

              <div className="ContactInfoItem">
                <span>🕒</span>
                <div>
                  <h4>Support Requests</h4>
                  <p>Our team will review your request.</p>
                </div>
              </div>

              <div className="ContactInfoItem">
                <span>❤️</span>
                <div>
                  <h4>Your Feedback Matters</h4>
                  <p>We continuously work to improve.</p>
                </div>
              </div>

            </div>

            {/* SUPPORT FORM */}
            <form
              className="SupportForm"
              onSubmit={handleSubmit}
            >
              <h3>Send Us a Message</h3>

              <div className="SupportFields">

                <div className="SupportField">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={supportForm.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="SupportField">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={supportForm.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="SupportField">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={supportForm.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    pattern="[6-9][0-9]{9}"
                    maxLength={10}
                    inputMode="numeric"
                  />
                </div>

                <div className="SupportField">
                  <label>Issue Category *</label>
                  <select
                    name="category"
                    value={supportForm.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select an issue</option>
                    <option value="Order Issue">Order Issue</option>
                    <option value="Payment Issue">Payment Issue</option>
                    <option value="Delivery Issue">Delivery Issue</option>
                    <option value="Account Issue">Account Issue</option>
                    <option value="Food Quality">Food Quality</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="SupportField SupportFullWidth">
                  <label>Order ID (If Applicable)</label>
                  <input
                    type="text"
                    name="orderId"
                    value={supportForm.orderId}
                    onChange={handleChange}
                    placeholder="Enter your order ID"
                  />
                </div>

                <div className="SupportField SupportFullWidth">
                  <label>Describe Your Issue *</label>
                  <textarea
                    name="message"
                    value={supportForm.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help you..."
                    rows={5}
                    maxLength={1000}
                    required
                  />
                  <span className="SupportCharacterCount">
                    {supportForm.message.length}/1000
                  </span>
                </div>

              </div>

              <button
                type="submit"
                className="SupportSubmitBtn"
              >
                Submit Request →
              </button>

              {success && (
                <p className="SupportSuccess">
                  ✓ {success}
                </p>
              )}

            </form>

          </div>
        </section>

        {/* BOTTOM MESSAGE */}
        <div className="HelpBottom">
          <h2>Thank You for Choosing FoodieHub! ❤️</h2>
          <p>
            Good Food. Good Mood. We're always happy to help!
          </p>
        </div>

      </div>
    </div>
  );
}

export default HelpSupport;

import { useState } from "react";
import { Link } from "react-router-dom";
import "../component/About.css";

// import Indian from "../assets/WelcomeImages/Indian.png";
// import Italian from "../assets/WelcomeImages/Italian.png";
// import Healthy from "../assets/WelcomeImages/Healthy.png";
// import Desserts from "../assets/WelcomeImages/cake.png";

const stats = [
  { value: "4", label: "Cuisines to explore" },
  { value: "100%", label: "Made fresh on order" },
  { value: "5", label: "Live order stages" },
  { value: "OTP", label: "Verified delivery" },
];

const promises = [
  {
    number: "01",
    title: "Cooked fresh, every time",
    text: "Your food is prepared only after you order. Never reheated, never sitting around waiting.",
  },
  {
    number: "02",
    title: "Clear from start to finish",
    text: "You always know what is happening with your order, from the moment it is placed until it reaches you.",
  },
  {
    number: "03",
    title: "Safe at your doorstep",
    text: "A delivery OTP makes sure your meal is handed over to the right person, every single time.",
  },
  {
    number: "04",
    title: "Local flavours first",
    text: "We champion kitchens that cook with care, so honest, home-style food reaches more people.",
  },
];

const stages = [
  { title: "Order Placed", text: "We receive your order." },
  { title: "Confirmed", text: "The kitchen accepts it." },
  { title: "Being Prepared", text: "Your meal is cooked fresh." },
  { title: "Out for Delivery", text: "Your delivery partner is on the way." },
  { title: "Delivered", text: "Share the OTP and enjoy." },
];

const faqs = [
  {
    q: "How do I pay for my order?",
    a: "For now, you pay at your doorstep when the food arrives. More payment options are coming soon.",
  },
  {
    q: "Can I follow my order?",
    a: "Yes. You see each stage of your order, and once it is out for delivery you also see your delivery partner's details.",
  },
  {
    q: "What is the delivery OTP?",
    a: "A one-time code you share with the delivery partner so we know the order reached the right person.",
  },
  {
    q: "How long will delivery take?",
    a: "When an estimated time is available for your order, we show it on your order page.",
  },
];

const About = () => {
  const [open, setOpen] = useState(0);

  return (
    <div className="ab-page">

      {/* HERO */}
      <section className="ab-hero">
        <div className="ab-container ab-hero-grid">
          <div className="ab-hero-text">
            <span className="ab-tag">ABOUT FOODIEHUB</span>
            <h1>
              Food that feels like
              <br />
              <span>a little celebration.</span>
            </h1>
            <p>
              FoodieHub exists for people who love good food but not the
              hassle around it. Great kitchens, honest updates and a doorstep
              you can trust, all in one place.
            </p>
            <div className="ab-hero-actions">
              <Link to="/menu" className="ab-btn ab-btn-clay">
                Explore Menu
              </Link>
              <a href="#ab-story" className="ab-btn ab-btn-ghost">
                Our Story
              </a>
            </div>
          </div>

          <div className="ab-collage">
            <div className="ab-tile ab-tile-1"><img src={"https://i.pinimg.com/736x/3f/d4/a3/3fd4a3b508703474aadfe08678c1ef81.jpg"} alt="Indian" /></div>
            <div className="ab-tile ab-tile-2"><img src={"https://i.pinimg.com/736x/9b/e6/df/9be6df9955cfbe195f9c8589fb20a86c.jpg"} alt="Italian" /></div>
            <div className="ab-tile ab-tile-3"><img src={"https://i.pinimg.com/736x/77/e3/4a/77e34a1c214505230504e81a38dabbb9.jpg"} alt="Healthy" /></div>
            <div className="ab-tile ab-tile-4"><img src={"https://i.pinimg.com/1200x/ea/6b/11/ea6b1144f5e919542b15af45726755ac.jpg"} alt="Desserts" /></div>
          </div>
        </div>

        <div className="ab-container">
          <div className="ab-stats">
            {stats.map((s) => (
              <div className="ab-stat" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="ab-story" id="ab-story">
        <div className="ab-container ab-story-grid">
          <div>
            <span className="ab-tag ab-tag-dark">OUR STORY</span>
            <h2>
              It started with a simple
              <br />
              question: why is good food
              <br />
              so hard to order?
            </h2>
          </div>
          <div className="ab-story-body">
            <p>
              Too many apps, too many unknowns, and too little care. We wanted
              to build something different: a place where ordering is calm,
              the food is fresh and you are never left wondering where your
              meal is.
            </p>
            <p>
              Every part of FoodieHub, from the menu to the order updates to
              the delivery OTP, is designed around one idea: respect for your
              time, your appetite and your trust.
            </p>
            <blockquote>
              "Good food, good mood. That is the whole recipe."
            </blockquote>
          </div>
        </div>
      </section>

      {/* PROMISES */}
      <section className="ab-promises">
        <div className="ab-container">
          <div className="ab-head ab-head-light">
            <span className="ab-tag">OUR PROMISES</span>
            <h2>What you can always count on</h2>
          </div>

          <div className="ab-promise-grid">
            {promises.map((p) => (
              <div className="ab-promise" key={p.number}>
                <span className="ab-promise-num">{p.number}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="ab-journey">
        <div className="ab-container">
          <div className="ab-head">
            <span className="ab-tag ab-tag-dark">YOUR ORDER, STEP BY STEP</span>
            <h2>From kitchen to doorstep</h2>
            <p>Simple, clear progress, no guesswork.</p>
          </div>

          <div className="ab-timeline">
            {stages.map((s, i) => (
              <div className="ab-stage" key={s.title}>
                <div className="ab-dot">{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ab-faq">
        <div className="ab-container ab-faq-grid">
          <div className="ab-faq-side">
            <span className="ab-tag ab-tag-dark">GOOD TO KNOW</span>
            <h2>Questions? We have answers.</h2>
            <p>Still curious about something? Write to us anytime.</p>
            <a href="mailto:support@foodiehub.com" className="ab-btn ab-btn-blue">
              support@foodiehub.com
            </a>
          </div>

          <div className="ab-faq-list">
            {faqs.map((f, i) => (
              <div className={`ab-faq-item ${open === i ? "open" : ""}`} key={f.q}>
                <button
                  type="button"
                  className="ab-faq-q"
                  onClick={() => setOpen(open === i ? -1 : i)}
                >
                  <span>{f.q}</span>
                  <span className="ab-faq-icon">{open === i ? "−" : "+"}</span>
                </button>
                {open === i && <p className="ab-faq-a">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ab-cta">
        <div className="ab-container">
          <h2>Hungry? Let's make it delicious.</h2>
          <p>Your next favourite meal is just a few taps away.</p>
          <Link to="/menu" className="ab-btn ab-btn-clay">
            Order Something Yummy
          </Link>
        </div>
      </section>

    </div>
  );
};

export default About;
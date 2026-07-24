import { useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const [form, setForm] = useState({
    from_name: "",
    from_email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    emailjs
      .send(
        "service_29jn7ec",
        "template_utgtjkf",
        {
          from_name: form.from_name,
          from_email: form.from_email,
          message: form.message,
        },
        "952QBqirw7lA8gXg4"
      )
      .then(() => {
        setStatus("success");

        setForm({
          from_name: "",
          from_email: "",
          message: "",
        });

        setLoading(false);
      })
      .catch((error) => {
        console.error(error);

        setStatus("error");

        setLoading(false);
      });
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 max-w-4xl mx-auto"
    >
      <h2 className="text-5xl font-bold text-center mb-4">
        Contact <span className="text-cyan-400">Me</span>
      </h2>

      <p className="text-center text-gray-400 mb-12 text-lg">
        Have a project, internship or job opportunity?
        <br />
        Feel free to contact me.
      </p>

      <form
        onSubmit={sendEmail}
        className="bg-slate-900 border border-slate-700 rounded-3xl p-8 space-y-6 shadow-xl"
      >
        <input
          type="text"
          name="from_name"
          placeholder="Your Name"
          value={form.from_name}
          onChange={handleChange}
          required
          className="w-full bg-slate-800 border border-slate-700 p-4 rounded-xl outline-none focus:border-cyan-500 transition"
        />

        <input
          type="email"
          name="from_email"
          placeholder="Your Email"
          value={form.from_email}
          onChange={handleChange}
          required
          className="w-full bg-slate-800 border border-slate-700 p-4 rounded-xl outline-none focus:border-cyan-500 transition"
        />

        <textarea
          rows="6"
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          required
          className="w-full bg-slate-800 border border-slate-700 p-4 rounded-xl outline-none resize-none focus:border-cyan-500 transition"
        ></textarea>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-cyan-500 hover:bg-cyan-600 transition py-4 rounded-xl font-bold text-lg disabled:opacity-70"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>

        {status === "success" && (
          <div className="mt-4 rounded-xl border border-green-500 bg-green-500/10 p-4 text-center text-green-400">
            ✅ Thank you! Your message has been sent successfully.
          </div>
        )}

        {status === "error" && (
          <div className="mt-4 rounded-xl border border-red-500 bg-red-500/10 p-4 text-center text-red-400">
            ❌ Failed to send message. Please try again.
          </div>
        )}
      </form>
    </section>
  );
}

export default Contact;
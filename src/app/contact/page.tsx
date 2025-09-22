export default function ContactPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
      <p className="mb-4">We’d love to hear from you! Fill out the form below:</p>

      <form className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-2 border rounded mb-4"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-2 border rounded mb-4"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-2 border rounded mb-4"
          rows={4}
        ></textarea>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}

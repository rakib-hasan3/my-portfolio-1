import emailjs from "emailjs-com";

const Contact = () => {

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        e.target,
        import.meta.env.VITE_PUBLIC_KEY
      )


      .then(() => {
        alert("Message sent successfully!");
        e.target.reset();
      })
      .catch(() => {
        alert("Something went wrong!");
      });
  };




  return (
    <section id="contact" className="py-16  ">
      <div className="max-w-4xl mx-auto px-4">

        <h2 className="text-3xl font-bold text-center mb-4">
          Contact Me
        </h2>

        <p className="text-center text-gray-600 mb-10">
          Have a question or want to work together? Feel free to message me.
        </p>

        <form
          onSubmit={sendEmail}
          className="max-w-md mx-auto card bg-base-100 shadow-md p-6 space-y-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="input input-bordered w-full"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="input input-bordered w-full"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            required
            className="textarea textarea-bordered w-full"
          ></textarea>

          <button type="submit" className="btn btn-primary w-full">
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
};

export default Contact;

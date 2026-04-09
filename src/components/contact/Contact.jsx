import React from "react";
import "./contact.css";
import { MdOutlineEmail } from "react-icons/md";
import { RiMessengerLine } from "react-icons/ri";
import { BsWhatsapp } from "react-icons/bs";
import emailjs from "@emailjs/browser";
import { useRef } from 'react';



const ContactData = [
  {
    id: 1,
    icon: <MdOutlineEmail />,
    title: "Email",
    info: "www.shareef.com12345@gmail.com",
    link: "mailto:www.shareef.com12345@gmail.com",
  },
  {
    id: 1,
    icon: <RiMessengerLine />,
    title: "Messenger",
    info: "@Shareef.Drweesh",
    link: "https://m.me/@Shareef.Drweesh",
  },
  {
    id: 1,
    icon: <BsWhatsapp />,
    title: "WhatsApp",
    info: "+963993855457",
    link: "https://api.whatsapp.com/send?phone=+963993855457",
  },
];

function Contact() {
   const form = useRef();
     const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_p19wgsp', 'template_qpwtxvr', form.current, 'KYy_xMziTok9G9hPZ',
      )
e.target.reset()
  };

  return (
    <section className="contact" id="contact">
      <div className="top_section">
        <h5> Get in Touch</h5>
        <h2>Contact Me </h2>
      </div>
      <div className="container contact_container">
        <div className="contact_options">
          {ContactData.map(({ id, icon, title, info, link }) => (
            <article key={id} className="contact_option">
              {icon}
              <h4>{title}</h4>
              <h5>{info}</h5>
              <a href={link} target="_blank">
                Send Message
              </a>
            </article>
          ))}
        </div>

        <form ref={form} onSubmit={sendEmail}>
          <input type="text" placeholder="Full Name" name="name" />
          <input type="email" placeholder="Your Email" name="email" />
          <textarea
            rows={10}
            name="message"
            id=""
            placeholder="Enter Your Message"
          ></textarea>
          <button className="btn btn-primary">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;

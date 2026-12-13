import React from 'react';

function Contact() {
    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        message: ''
    });
  return (
    <section className="contact">
        <h2>Contact</h2>
        <form onSubmit={(e) => e.preventDefault()}>
            <input name="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Name" />
            <input name="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="Email" />
            <textarea name="message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Message" />
            <button type="submit">Send</button>
        </form>
    </section>
  );
}

export default Contact;

import React, { useState } from 'react';
import FormHeader from './FormHeader';
import TextInput from './TextInput';
import CheckboxInput from './CheckboxInput';
import SubmitButton from './SubmitButton';

type ContactFormData = {
  name: string;
  email: string;
  message: string;
  newsletter: boolean;
};

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: '',
    newsletter: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const isDisabled = !formData.name || !formData.email || !formData.message;

  return (
    <section className="contact-form-container">
      <FormHeader title="Formulario de contacto" subtitle="Completa los campos para enviar tu mensaje" />

      <form onSubmit={handleSubmit} className="contact-form">
        <TextInput
          label="Nombre"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Ingresa tu nombre"
        />

        <TextInput
          label="Correo electrónico"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="tu@email.com"
        />

        <label className="form-field">
          <span>Mensaje</span>
          <input
            type="text"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Escribe tu mensaje"
          />
        </label>

        <CheckboxInput
          label="Deseo recibir noticias"
          name="newsletter"
          checked={formData.newsletter}
          onChange={handleChange}
        />

        <SubmitButton disabled={isDisabled} />
      </form>

      {submitted && (
        <div className="form-success">
          <strong>Gracias, {formData.name}.</strong> Hemos recibido tu mensaje.
        </div>
      )}
    </section>
  );
};

export default ContactForm;

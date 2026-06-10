import { useState } from "react";

type ContactData = {
  name: string;
  email: string;
};

type ContactFormProps = {
  onSubmit: (
    data: ContactData
  ) => void;
};

function ContactForm({
  onSubmit,
}: ContactFormProps) {
  const [form, setForm] =
    useState<ContactData>({
      name: "",
      email: "",
    });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    onSubmit(form);

    setForm({
      name: "",
      email: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Contact Form</h2>

      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />

      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />

      <button type="submit">
        Submit
      </button>
    </form>
  );
}

export default ContactForm;
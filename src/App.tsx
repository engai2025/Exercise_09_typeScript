 import EmailForm from "./EmailForm.tsx";
import AgeForm from "./AgeForm.tsx";
import ContactForm from "./ContactForm.tsx";
 import { useState } from "react";

 

function App() {
  const [email, setEmail] = useState("");
  const [age, setAge] = useState<number | null>(null);

  const [contact, setContact] = useState({
    name: "",
    email: "",
  });

  return (
    <div>
      <EmailForm onSubmit={setEmail} />

      {email && (
        <p>
          Submitted Email: {email}
        </p>
      )}

   

      <AgeForm onSubmit={setAge} />

      {age !== null && (
        <p>
          Submitted Age: {age}
        </p>
      )}

    

      <ContactForm
        onSubmit={setContact}
      />

      {contact.name && (
        <div>
          <p>Name: {contact.name}</p>
          <p>Email: {contact.email}</p>
        </div>
      )}
    </div>
  );
}

export default App;
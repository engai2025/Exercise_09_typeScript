 
## TypeScript Exercise 9
 
  
  ## Developer Name: Eng Abdirahman Ai
  
  ***
  
  ## Group A
  
  ***
  
  [GitHub Link](https://github.com/engai2025/Exercise_09_typeScript)
  
  ***
  ## Code
  ## App.tsx 
  ***
  ```typeScript
 
  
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

 


  ```
  ***
 
## EmailForm.tsx 
  ***
  ```typeScript

 

 import { useState } from "react";

type EmailFormProps = {
  onSubmit: (email: string) => void;
};

function EmailForm({ onSubmit }: EmailFormProps) {
  const [email, setEmail] = useState("");

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    onSubmit(email);

    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Email Form</h2>

      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <button type="submit">
        Submit
      </button>
    </form>
  );
}

export default EmailForm;
 

```
***

  ## AgeForm.tsx 
  ***
  ```typeScript
  
import { useState } from "react";

type AgeFormProps = {
  onSubmit: (age: number) => void;
};

function AgeForm({
  onSubmit,
}: AgeFormProps) {
  const [age, setAge] =
    useState<number>(0);

  const [error, setError] =
    useState("");

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (age < 16) {
      setError(
        "Age must be 16 or older"
      );
      return;
    }

    setError("");

    onSubmit(age);

    setAge(0);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Age Form</h2>

      <input
        type="number"
        placeholder="Enter age"
        onChange={(e) =>
          setAge(Number(e.target.value))
        }
      />

      {error && <p>{error}</p>}

      <button type="submit">
        Submit
      </button>
    </form>
  );
}

export default AgeForm;
```
***

  ## ContactForm.tsx 
  ***
  ```typeScript
  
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


```
***
  
  ***
## Output 1
  
  ***
 
  ![Output The Code](/src/result.png)
 
 
   
 
  ***




 
 
  
  ***
  
  ## Programming Language Used
  
  ***
  
  | Programming Language | Framework | Database |
  |:--------------------|:----------|:---------|
  |  TypeScript|         0  |       0 |
  
  ***
  
  ## Task
  
  - [x] Done
  
  





 






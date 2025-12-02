import React, { useState, useEffect, createContext} from "react";
import { deleteData, fetchData, postData } from "../services/Data";
import { useNavigate } from 'react-router-dom';


//Context Creation
// eslint-disable-next-line react-refresh/only-export-components
export const NotesContext = createContext();

//Context Provider

export const NotesProvider = ({ children }) => {
  const navigate = useNavigate();
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({
    title: "",
    email: "",
    creator: "",
    description: "",
  });

  //Input field handler
  const valuesHandler = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value.trimStart(),
    });
  };

  //Add/Edit the note
  const submitHandler = async (e) => {
    e.preventDefault();

    if (!form.title || !form.email || !form.creator || !form.description) {
      alert("All fields required");
      return;
    }
    try {
      const addNotes = await postData(form);
      setNotes((prev) => [...prev, addNotes]);
      setForm({
        title: "",
        email: "",
        creator: "",
        description: "",
      });
      alert("Added successfully");
      navigate("/")
     
    } catch (error) {
      console.log(error);
    }
  };

  //Delete the note

  const deleteHandler = async (id) => {
    const confirmDel = window.confirm(
      "Are you sure you want to delete this item?"
    );

    if (confirmDel) {
      await deleteData(id);
      setNotes((prev) => prev.filter((item) => item._id !== id));
      alert("Successfully Deleted");
    }
  };

  //Get the notes
  useEffect(() => {
    const fetchHandler = async () => {
      const response = await fetchData();
      setNotes(response);
    };
    fetchHandler();
  }, []);



  
  return (
    <div>
      <NotesContext.Provider value={{ notes, form, valuesHandler, submitHandler, deleteHandler }}>
        {children}
      </NotesContext.Provider>
    </div>
  );
};

// import React, { useState, useEffect } from "react";
// import { fetchData, postData } from "./Data";
// import List from "./List";
// import AddNote from "./AddNote";
// import { Route, Routes } from "react-router-dom";

// const NotesHandling = () => {
//   const [notes, setNotes] = useState([]);

//   const [form, setForm] = useState({
//     title: "",
//     description: "",
//     creator: "",
//     email: "",
//   });

//   // Handle input fields
//   const valuesHandler = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   // Submit handler (POST)
//   const submitHandler = async (e) => {
//     e.preventDefault();

//     if (!form.title || !form.description || !form.creator || !form.email) {
//       alert("All fields required");
//       return;
//     }

//     try {
//       const response = await postData(form);

//       // Add new note to list
//       setNotes((prev) => [...prev, response]);

//       // Reset form
//       setForm({
//         title: "",
//         creator: "",
//         email: "",
//         description: "",
//       });

//       alert("Added Successfully");
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // Fetch notes on page load
//   useEffect(() => {
//     const fetchNotes = async () => {
//       const response = await fetchData();
//       setNotes(response);
//     };

//     fetchNotes();
//   }, []);

//   return (
//     <Routes>
//       <Route path="/" element={<List notes={notes} />} />

//       <Route
//         path="/addnote"
//         element={
//           <AddNote
//             title={form.title}
//             description={form.description}
//             creator={form.creator}
//             email={form.email}
//             valuesHandler={valuesHandler}
//             submitHandler={submitHandler}
//           />
//         }
//       />
//     </Routes>
//   );
// };

// export default NotesHandling;

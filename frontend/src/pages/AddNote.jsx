import React, { useEffect, useState } from "react";
import { submitHandler, updateNote, viewNotes } from "../Features/NoteSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";


const AddNote = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();

  const { singleNote } = useSelector((state) => state.notes);

  const [form, setForm] = useState({
    title: "",
    email: "",
    creator: "",
    description: "",
  });


  const valueHandler = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const postNotes = (e) => {
    e.preventDefault();

    if (id) {
      dispatch(updateNote({ id, payload: form }));
      alert("Updated Successfully");
    } else {
      dispatch(submitHandler(form));
      alert("Added successfully");
    }

    navigate("/");
  };

  // fetch note in edit mode
  useEffect(() => {
    if (id) {
      dispatch(viewNotes(id));
    }
  }, [id, dispatch]);

  // initialize form once
  useEffect(() => {
    if (id && singleNote) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm({
        title: singleNote.title ?? "",
        email: singleNote.email ?? "",
        creator: singleNote.creator ?? "",
        description: singleNote.description ?? "",
      });
     
    }
  }, [id, singleNote]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-lg border border-gray-200">
        <div className="px-6 py-4 border-b">
          <h2 className="text-xl font-semibold text-gray-800">
            {id ? "Edit Note" : "Add Note"}
          </h2>
          <p className="text-sm text-gray-500">Fill in the details below</p>
        </div>

        <form onSubmit={postNotes} className="px-6 py-6 space-y-5">
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={valueHandler}
            placeholder="Enter note title"
            className="w-full px-4 py-2 border rounded-md"
            required
          />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={valueHandler}
            placeholder="Enter email"
            className="w-full px-4 py-2 border rounded-md"
            required
          />

          <input
            type="text"
            name="creator"
            value={form.creator}
            onChange={valueHandler}
            placeholder="Enter creator"
            className="w-full px-4 py-2 border rounded-md"
            required
          />

          <textarea
            name="description"
            value={form.description}
            onChange={valueHandler}
            placeholder="Enter description"
            rows="4"
            className="w-full px-4 py-2 border rounded-md"
            required
          />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="px-4 py-2 border rounded-md"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-md"
            >
              {id ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddNote;

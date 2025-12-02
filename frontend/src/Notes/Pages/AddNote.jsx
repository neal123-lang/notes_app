import { useContext } from "react";
import { Link } from "react-router-dom";
import { NotesContext } from "../context/NotesStateHandling";




const AddNote = () => {

  const {form , submitHandler, valuesHandler} = useContext(NotesContext)


  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">

      {/* Back Button */}
      <Link 
        to="/" 
        className="inline-block mb-6 text-blue-600 hover:underline"
      >
        ← Back
      </Link>

      {/* Form Container */}
      <div className="max-w-xl mx-auto bg-white shadow-lg rounded-xl p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Add New Note
        </h2>

        <form onSubmit={submitHandler} className="space-y-5">

          {/* Title */}
          <div>
            <label className="block mb-1 text-gray-700 font-medium">
              Note Title
            </label>
            <input
              type="text"
              placeholder="Enter note title"
              value={form.title}
              onChange={valuesHandler}
              name="title"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          {/* Creator */}
          <div>
            <label className="block mb-1 text-gray-700 font-medium">
              Creator Name
            </label>
            <input
              type="text"
              placeholder="Enter note creator"
              value={form.creator}
              onChange={valuesHandler}
              name="creator"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 text-gray-700 font-medium">
              Email ID
            </label>
            <input
              type="email"
              placeholder="Enter creator's email"
              value={form.email}
              onChange={valuesHandler}
              name="email"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block mb-1 text-gray-700 font-medium">
              Description
            </label>
            <textarea
              placeholder="Enter note description"
              value={form.description}
              onChange={valuesHandler}
              name="description"
              rows="4"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none resize-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium shadow-sm transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddNote;

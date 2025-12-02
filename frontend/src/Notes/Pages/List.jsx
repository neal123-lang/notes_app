import { Link, useNavigate } from "react-router-dom";
import { NotesContext } from "../context/NotesStateHandling";
import { useContext } from "react";



const List = () => {
  const navigate = useNavigate();
  const { notes, deleteHandler } = useContext(NotesContext);
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">

      {/* Page Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-800">Notes</h1>

        <Link 
          to="/addnote" 
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-sm transition"
        >
          + Add Note
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow-md">
        <table className="min-w-full text-left text-gray-700">
          <thead>
            <tr className="bg-gray-100 border-b">
              <th className="px-6 py-4 font-medium">Title</th>
              <th className="px-6 py-4 font-medium">Name</th>
              <th className="px-6 py-4 font-medium">Created By</th>
              <th className="px-6 py-4 font-medium text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {notes.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-6 text-gray-500">
                  No notes found
                </td>
              </tr>
            )}

            {notes.map((note) => (
              <tr key={note._id} className="border-b hover:bg-gray-50 transition">
                <td className="px-6 py-4">{note.title}</td>
                <td className="px-6 py-4">{note.creator}</td>
                <td className="px-6 py-4">{note.email}</td>

                <td className="px-6 py-4 text-center space-x-3">
                  <button onClick={() => navigate(`/view/${note._id}`)} className="text-blue-600 hover:underline">View</button>
                  <button className="text-blue-600 hover:underline">Edit</button>
                  <button onClick={() => deleteHandler(note._id)} className="text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default List;

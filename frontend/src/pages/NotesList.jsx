import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getNotes, deleteHandler } from "../Features/NoteSlice";
import {Link, useNavigate} from 'react-router-dom'

const NotesList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const { notes, loading } = useSelector((state) => state.notes);
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(getNotes());
  }, [dispatch]);

  //Search Handler

  const searchHandler = (e) => {
    setSearch(e.target.value)
  };

  //Managing the search 
  const filteredItems = notes.filter((note) => 
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
  {/* Header */}
  <div className="flex items-center justify-between mb-6">
    <h2 className="text-2xl font-semibold text-gray-800">
      Notes
    </h2>

    <Link
      to="add-note"
      className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg shadow hover:bg-blue-700 transition"
    >
      + Add New Note
    </Link>
  </div>



  {/* Table */}
  <div className="overflow-x-auto bg-white rounded-xl shadow border border-gray-200">
    <input type="text" value={search} onChange={searchHandler} placeholder="Search..." className="w-full px-4 py-2 my-4 border-b border-gray-200 focus:outline-none"/>
    <table className="min-w-full divide-y divide-gray-200">
      <thead className="bg-gray-100">
        <tr>
          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Title
          </th>
          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Email
          </th>
          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Creator
          </th>
          <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Actions
          </th>
        </tr>
      </thead>

      <tbody className="bg-white divide-y divide-gray-100">
        {filteredItems.length === 0 && !loading ? (
          <tr>
            <td
              colSpan="4"
              className="px-6 py-10 text-center text-sm text-gray-500"
            >
              No notes found
            </td>
          </tr>
        ) : (
          filteredItems.map((item) => (
            <tr
              key={item._id}
              className="hover:bg-gray-50 transition"
            >
              <td className="px-6 py-4 text-sm font-medium text-gray-800">
                {item.title}
              </td>

              <td className="px-6 py-4 text-sm text-gray-600">
                {item.email}
              </td>

              <td className="px-6 py-4 text-sm text-gray-600">
                {item.creator}
              </td>

              <td className="px-6 py-4">
                <div className="flex justify-center gap-2">
                  <button
                    onClick={() => navigate(`/view/${item._id}`)}
                    className="px-3 py-1.5 text-sm font-medium text-blue-600 border border-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition"
                  >
                    View
                  </button>

                  <button onClick={() => navigate(`/edit/${item._id}`)}
                    className="px-3 py-1.5 text-sm font-medium text-yellow-600 border border-yellow-600 rounded-md hover:bg-yellow-600 hover:text-white transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => dispatch(deleteHandler(item._id))}
                    className="px-3 py-1.5 text-sm font-medium text-red-600 border border-red-600 rounded-md hover:bg-red-600 hover:text-white transition"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
</div>

  );
};

export default NotesList;

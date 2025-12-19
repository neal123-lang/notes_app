import { useEffect } from "react";
import { viewNotes } from "../Features/NoteSlice";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

const ViewNote = () => {
  const dispatch = useDispatch();
  const {singleNote, loading, error } = useSelector(
    (state) => state.notes
  );
  const { id } = useParams();
  useEffect(() => {
    dispatch(viewNotes(id));
  }, [dispatch, id]);

  

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
  <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg border border-gray-200">
    
    {/* Header */}
    <div className="px-6 py-4 border-b">
      <h2 className="text-xl font-semibold text-gray-800">
        View Note
      </h2>
    </div>

    {/* Content */}
    <div className="px-6 py-6 space-y-5">
      {loading && (
        <p className="text-sm text-blue-600 font-medium">
          Loading note...
        </p>
      )}

      {error && (
        <p className="text-sm text-red-600 font-medium">
          Error: {error}
        </p>
      )}

      {!loading && !error && singleNote && (
        <>
          <div>
            <p className="text-xs uppercase text-gray-500 font-medium mb-1">
              Title
            </p>
            <p className="text-lg font-semibold text-gray-800">
              {singleNote.title}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-xs uppercase text-gray-500 font-medium mb-1">
                Email
              </p>
              <p className="text-sm text-gray-700">
                {singleNote.email}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase text-gray-500 font-medium mb-1">
                Creator
              </p>
              <p className="text-sm text-gray-700">
                {singleNote.creator}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs uppercase text-gray-500 font-medium mb-1">
              Description
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              {singleNote.description}
            </p>
          </div>
        </>
      )}
    </div>

    {/* Footer */}
    <div className="px-6 py-4 border-t bg-gray-50 flex justify-end">
      <Link to="/" className="mr-4 px-4 py-2 text-sm font-medium text-blue-600 border border-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition">Back</Link>
     
    </div>
  </div>
</div>

  );
};

export default ViewNote;

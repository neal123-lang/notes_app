import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  addNotes,
  deleteNote,
  editNote,
  fetchNotes,
  viewNote,
} from "../services/NotesApi";

//Fetch the notes with AsyncThunk

// eslint-disable-next-line react-refresh/only-export-components
export const getNotes = createAsyncThunk(
  "notes/getNotes",
  async (_, thunkAPI) => {
    try {
      const response = await fetchNotes();
      console.log(response);
      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

//Delete the note

// eslint-disable-next-line react-refresh/only-export-components
export const deleteHandler = createAsyncThunk(
  "notes/deleteNote",
  async (id, thunkAPI) => {
    try {
      await deleteNote(id);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

//Add the note

// eslint-disable-next-line react-refresh/only-export-components
export const submitHandler = createAsyncThunk(
  "notes/addnote",
  async (payload, thunkAPI) => {
    try {
      return await addNotes(payload);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

//View the note by id

// eslint-disable-next-line react-refresh/only-export-components
export const viewNotes = createAsyncThunk(
  "notes/viewnotes",
  async (id, thunkAPI) => {
    try {
      return await viewNote(id);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

//Edit the note

// eslint-disable-next-line react-refresh/only-export-components
export const updateNote = createAsyncThunk(
  "notes/updatenote",
  async ({ id, payload }, thunkAPI) => {
    try {
      return await editNote(id, payload);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

//Create the slice for the Notes
export const NotesSlice = createSlice({
  name: "notes",
  initialState: {
    notes: [],
    singleNote: null,
    editNote: null,
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder

      //For fetching notes
      .addCase(getNotes.pending, (state) => {
        state.loading = true;
      })
      .addCase(getNotes.fulfilled, (state, action) => {
        (state.loading = false), (state.notes = action.payload);
      })
      .addCase(getNotes.rejected, (state, action) => {
        (state.loading = false), (state.error = action.payload);
      })

      //For delete notes

      .addCase(deleteHandler.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteHandler.fulfilled, (state, action) => {
        (state.loading = false),
          (state.notes = state.notes.filter(
            (item) => item._id !== action.payload
          ));
      })
      .addCase(deleteHandler.rejected, (state, action) => {
        (state.loading = false), (state.error = action.payload);
      })

      //For adding the notes

      .addCase(submitHandler.pending, (state) => {
        state.loading = true;
      })
      .addCase(submitHandler.fulfilled, (state, action) => {
        (state.loading = false), state.notes.unshift(action.payload);
      })
      .addCase(submitHandler.rejected, (state, action) => {
        (state.loading = false), (state.action = action.payload);
      })

      //For viewing note by id
      .addCase(viewNotes.pending, (state) => {
        state.loading = true;
      })

      .addCase(viewNotes.fulfilled, (state, action) => {
        (state.loading = false), (state.singleNote = action.payload);
      })

      .addCase(viewNotes.rejected, (state, action) => {
        (state.loading = false), (state.error = action.payload);
      })

      //For updating the note
      .addCase(updateNote.pending, (state) => {
        state.loading = true;
      })

      .addCase(updateNote.fulfilled, (state, action) => {
        state.loading = false;
        state.notes = state.notes.map((item) =>
          item._id === action.payload._id ? action.payload : item
        );
        state.singleNote = action.payload;
      })

      .addCase(updateNote.rejected, (state, action) => {
        (state.loading = false), (state.error = action.payload);
      });
  },
});

export default NotesSlice.reducer;

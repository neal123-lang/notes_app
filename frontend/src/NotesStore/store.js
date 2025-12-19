
import { configureStore} from "@reduxjs/toolkit"
import notesReducer from "../Features/NoteSlice"

export const store = configureStore ({
  reducer : {
    notes : notesReducer
  }
});

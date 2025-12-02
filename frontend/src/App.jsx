

import { NotesProvider } from './Notes/context/NotesStateHandling'
import AppRoute from './app/AppRoute';

function App() {
  return (
    <>
    
      <NotesProvider>
        <AppRoute />
      </NotesProvider>
   

     
    </>
  );
}

export default App;

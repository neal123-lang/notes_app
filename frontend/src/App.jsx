import Routing from "./AppRoute/Routing";
import {store} from "./NotesStore/store";
import {Provider} from "react-redux"

function App() {
  return (
    <>
    
      <Provider store = {store}>
        <Routing />
      </Provider>
        
     
    </>
  );
}

export default App;

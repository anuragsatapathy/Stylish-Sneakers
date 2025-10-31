import { useState } from 'react';
import './App.css';
import Mains from './component/Mains';
import Previews from './component/Previews';

function App() {
  const [id, setId] = useState(1); 

  function setData(selectedId) {
    setId(selectedId);
  }

  return (
    <div className="App-layout-container">
      <div className="main-area-wrapper">
        <Mains setData={setData} />
      </div>
      <div className="preview-area-wrapper">
        <Previews id={id} />
      </div>
    </div>
  );
}

export default App;

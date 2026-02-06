import React, { useState } from 'react';
import Loder from './components/Loder'; // Loader import
import Landing from './components/Landing'; // Aapka Landing page

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="App">
      {/* 1. Loader tab tak dikhega jab tak state true hai */}
      {loading && <Loder onFinished={() => setLoading(false)} />}
      
      {/* 2. Landing page background mein load hoga ya Loader ke baad smoothly aayega */}
      <div className={`main-content ${!loading ? 'fade-in-content' : 'hidden'}`}>
        <Landing />
      </div>
    </div>
  );
}

export default App;
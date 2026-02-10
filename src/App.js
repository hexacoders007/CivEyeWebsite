// App.js (Modified)
import React, { useState } from 'react';
import Dashboard from './components/Dashboard.js';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Dashboard2 from './components/Dashboard2.jsx';
import Login from './components/LogIn.js';
import SignUp from './components/SignUp.js';
import Notification from './components/Notifications.js';  

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="App">
      {!isLoggedIn ? (
        <Login setIsLoggedIn={setIsLoggedIn} />
      ) : (
        <Dashboard/>
      )}
    </div>
  );
}

export default App;




// // App.js
// import React from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import './App.css';

// import SignUp from './components/SignUp.js';

// function App() {
//   return (
//     <div className="App">
//       <SignUp />
//     </div>
//   );
// }

// export default App;

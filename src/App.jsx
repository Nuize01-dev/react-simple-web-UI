import React from 'react';
import NavBar from "./components/NavBar/NavBar.jsx";
import Jumbotron from "./components/Jumbotron.jsx";
import NavBarResponsiveButton from "./components/NavBar/NavBarResponsiveButton.jsx";

const App = () => {
    return (
        <div>
            <NavBar/>
            <Jumbotron/>
        </div>
    );
};

export default App;
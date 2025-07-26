
import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from './components/Header';
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import ContactList from "./components/ContactList";
import AddContact from "./components/AddContact";

function App() {
  return (
    <div className="app">
      <Header />
      <div className="main-content">
        <Sidebar />
        <div className="content-area">
          <Routes>
            <Route path="/" element={<ContactList />} />
            <Route path="/add" element={<AddContact />} />
            <Route path="/edit/:id" element={<AddContact />} />
          </Routes>
        </div>
      </div>
      <Footer />
    </div>

  );
}

export default App;


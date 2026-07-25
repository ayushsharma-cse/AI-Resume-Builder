import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Layout from "./pages/layout";
import Dashboard from "./pages/dashboard";
import ResumeBuilder from "./pages/resumeBuilder";
import Preview from "./pages/preview";
import Login from "./pages/login";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home></Home>} />
        <Route path="app" element={<Layout></Layout>}>
          <Route index element={<Dashboard />}></Route>
          <Route path="builder/:resumeId" element={<ResumeBuilder />}></Route>
        </Route>
        <Route path="view/:resumeId" element={<Preview />}></Route>
        <Route path="login" element={<Login />}></Route>
      </Routes>
    </>
  );
};

export default App;

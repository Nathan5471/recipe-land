import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";
import Home from "./pages/home/Home";
import Signup from "./pages/signup/Signup";
import Login from "./pages/login/Login";
import Recipe from "./pages/recipe/Recipe";
import ProtectedRoute from "./utils/ProtectedRoute";
import Create from "./pages/create/Create";

function App() {
  const { user, getUser } = useAuth();

  useEffect(() => {
    if (user === undefined) {
      getUser();
    }
  }, [user, getUser]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/recipe/:id" element={<Recipe />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/create" element={<Create />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

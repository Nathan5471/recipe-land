import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";
import Home from "./pages/home/Home";
import Search from "./pages/search/Search";
import Signup from "./pages/signup/Signup";
import Login from "./pages/login/Login";
import Recipe from "./pages/recipe/Recipe";
import ProtectedRoute from "./utils/ProtectedRoute";
import Create from "./pages/create/Create";
import Edit from "./pages/edit/Edit";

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
        <Route path="/search/:query" element={<Search />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/recipe/:id" element={<Recipe />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/create" element={<Create />} />
          <Route path="/recipe/:id/edit" element={<Edit />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

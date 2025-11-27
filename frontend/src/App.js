import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './components/Login';
import ItemList from './components/ItemList';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <ItemList />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </Router>
    );
}

export default App;
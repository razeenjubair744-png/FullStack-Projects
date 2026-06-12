import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import About from './pages/About';
import CategoryList from './pages/CategoryList';
import CategoryDetail from './pages/CategoryDetail';
import CategoryForm from './pages/CategoryForm';
import ItemList from './pages/ItemList';
import ItemDetail from './pages/ItemDetail';
import ItemForm from './pages/ItemForm';
import { ThemeProvider } from './context/ThemeProvider';
import { Toaster } from 'sonner';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-aws-bg flex flex-col font-sans">
          <Navbar />
          <div className="flex flex-1 overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/categories" element={<CategoryList />} />
                <Route path="/categories/new" element={<CategoryForm />} />
                <Route path="/categories/:id" element={<CategoryDetail />} />
                <Route path="/categories/:id/edit" element={<CategoryForm />} />
                <Route path="/items" element={<ItemList />} />
                <Route path="/items/new" element={<ItemForm />} />
                <Route path="/items/:id" element={<ItemDetail />} />
                <Route path="/items/:id/edit" element={<ItemForm />} />
              </Routes>
            </main>
          </div>
        </div>
        <Toaster position="top-center" richColors theme="light" />
      </Router>
    </ThemeProvider>
  );
}

export default App;

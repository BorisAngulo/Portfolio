import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './screens/Home';
import Experience from './screens/Experience';
import Projects from './screens/Projects';
import Project from './screens/Project';
import Knowledge from './screens/Knowledge';

function App() {

  return (
      <Router>
        <div className='App'>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/project" element={<Project />} />
            <Route path="/knowledge" element={<Knowledge />} />
          </Routes>
        </div>
      </Router>
  )
}

export default App

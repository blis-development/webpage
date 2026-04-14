import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom"
import { Layout } from "@/components/layout/Layout"
import { Home } from "@/pages/Home"
import { Projects } from "@/pages/Projects"
import { Blog } from "@/pages/Blog"
import { Contact } from "@/pages/Contact"
import { ProjectDetails } from "@/pages/ProjectDetails"
import { BlogPost } from "@/pages/BlogPost"
import { Team } from "@/pages/Team"
import { AIQuotient } from "@/pages/AIQuotient"
import { ScrollToTop } from "@/components/scroll-to-top"

// Placeholder pages
import { AuthProvider } from "@/context/AuthContext"
import { Login } from "@/pages/Login"
import { DashboardLayout } from "@/components/layout/DashboardLayout"
import { DashboardHome } from "@/pages/dashboard/DashboardHome"
import { AddProject } from "@/pages/dashboard/AddProject"
import { WriteBlog } from "@/pages/dashboard/WriteBlog"


function App() {
  return (
    <Router>
      <ScrollToTop />
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route element={<Layout><Outlet /></Layout>}>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetails />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/equipo" element={<Team />} />
            <Route path="/ai-quotient" element={<AIQuotient />} />
            <Route path="/contact" element={<Contact />} />
          </Route>

          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />

          {/* Dashboard Routes */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="add-project" element={<AddProject />} />
            <Route path="write-blog" element={<WriteBlog />} />
          </Route>
        </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App

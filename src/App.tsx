import React from "react"
import { Route, Routes } from "react-router-dom"
import HomePage from "src/pages/HomePage"
import GalleryPage from "src/pages/GalleryPage"
import LiveGalleryPage from "src/pages/LiveGalleryPage"
import ContentPage from "src/pages/ContentPage"
import LoginPage from "src/pages/LoginPage"
import LogoutPage from "src/pages/LogoutPage"
import RedirectPage from "src/pages/RedirectPage"
import NotFoundPage from "src/pages/NotFoundPage"

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/gallery" element={<GalleryPage />} />
      <Route path="/live-gallery" element={<LiveGalleryPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/logout" element={<LogoutPage />} />
      <Route path="/connect/:providerName/redirect" element={<RedirectPage />} />
      <Route path="/:slug" element={<ContentPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App

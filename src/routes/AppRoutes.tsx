import { Routes, Route, Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../auth/useAuth";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import ExplorePage from "../pages/ExplorePage";
import FashionPage from "../pages/FashionPage";
import MysteryBoxPage from "../pages/MysteryBoxPage";
import CharacterShowcase from "../features/home/CharacterShowcase";
function Protected({ children }: { children: ReactNode }) { const { user } = useAuth(); return user ? <>{children}</> : <Navigate to="/" replace />; }
export default function AppRoutes() { return <Routes><Route element={<MainLayout/>}><Route path="/" element={<Home/>}/><Route path="/characters" element={<Protected><CharacterShowcase/></Protected>}/><Route path="/explore" element={<Protected><ExplorePage/></Protected>}/><Route path="/fashion" element={<Protected><FashionPage/></Protected>}/><Route path="/mystery-box" element={<Protected><MysteryBoxPage/></Protected>}/><Route path="*" element={<Home/>}/></Route></Routes>; }

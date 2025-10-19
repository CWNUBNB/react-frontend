import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
import type {PropsWithChildren} from "react";

const MainLayout: React.FC<PropsWithChildren> = () => {
    return (
        <div className="flex flex-col min-h-screen bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-200">
            <Header/>
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Outlet/>
            </main>
            <Footer/>
        </div>
    );
};

export default MainLayout;
import React, {useState} from 'react';
import {Search, Menu, UserCircle, Sun, Moon} from 'lucide-react';
import { Link } from "react-router-dom";

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
        // 실제 다크모드 적용 로직은 Tailwind CSS 설정이나 Context API를 통해 관리해야 합니다.
        // document.documentElement.classList.toggle('dark');
    };

    return (
        <header
            className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <Link to="/" className="flex items-center gap-2">
                        <img src="/src/assets/logo.png" alt="CWNU Logo" className="w-10 h-10 object-contain" />
                        <span className="text-2xl font-bold text-blue-500">CWNUBNB</span>
                    </Link>
                    {/* Search Bar */}
                    <div className="hidden lg:flex flex-1 justify-center">
                        <div className="w-full max-w-lg">
                            <button
                                className="flex items-center w-full text-left px-4 py-2 border rounded-full shadow-sm hover:shadow-md transition-shadow duration-200 dark:border-gray-700 dark:bg-gray-800">
                                <span className="flex-grow font-semibold text-gray-800 dark:text-gray-200">어디든지</span>
                                <span className="border-l mx-4 h-6 border-gray-300 dark:border-gray-600"></span>
                                <span
                                    className="flex-grow font-semibold text-gray-800 dark:text-gray-200">언제든 일주일</span>
                                <span className="border-l mx-4 h-6 border-gray-300 dark:border-gray-600"></span>
                                <span className="text-gray-500 dark:text-gray-400">게스트 추가</span>
                                <div className="ml-3 bg-rose-500 text-white rounded-full p-2">
                                    <Search size={16}/>
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* User Menu */}
                    <div className="flex items-center space-x-2">
                        <button
                            className="hidden md:block font-semibold px-4 py-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                            호스트 되기
                        </button>
                        <button onClick={toggleTheme}
                                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                            {isDarkMode ? <Sun size={20}/> : <Moon size={20}/>}
                        </button>
                        <div className="relative">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="flex items-center space-x-2 border rounded-full p-2 hover:shadow-md transition-shadow dark:border-gray-700"
                            >
                                <Menu size={20}/>
                                <UserCircle size={24} className="text-gray-500"/>
                            </button>
                            {isMenuOpen && (
                                <div
                                    className="absolute right-0 mt-2 w-60 bg-white dark:bg-gray-800 rounded-xl shadow-lg border dark:border-gray-700 py-2 text-sm font-semibold">
                                    <a href="#"
                                       className="block px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700">회원가입</a>
                                    <a href="#"
                                       className="block px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700">로그인</a>
                                    <div className="border-t my-2 dark:border-gray-700"></div>
                                    <a href="#" className="block px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700">숙소
                                        호스트 되기</a>
                                    <a href="#" className="block px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700">도움말
                                        센터</a>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header
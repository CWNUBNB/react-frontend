import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

const NotFound: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center py-10">
            <AlertTriangle className="w-24 h-24 text-rose-500 mb-6" />
            <h1 className="text-6xl font-extrabold text-gray-800 dark:text-white mb-2">404</h1>
            <h2 className="text-2xl font-semibold text-gray-600 dark:text-gray-300 mb-6">페이지를 찾을 수 없습니다.</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mb-8">
                요청하신 페이지가 존재하지 않거나, 주소가 변경되었을 수 있습니다.
                입력하신 주소가 정확한지 다시 한번 확인해주세요.
            </p>
            <Link
                to="/"
                className="px-6 py-3 bg-rose-500 text-white font-bold rounded-full hover:bg-rose-600 transition-colors duration-300 shadow-lg"
            >
                홈으로 돌아가기
            </Link>
        </div>
    );
};

export default NotFound;


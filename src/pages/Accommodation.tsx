import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Loader, AlertCircle, Users, Bed, Bath } from 'lucide-react';
import axios from "axios";

// API 응답 데이터 구조에 맞게 타입을 정의합니다.
interface Accommodation {
    id: number;
    title: string;
    description: string;
    accommodationType: string;
    maxGuests: number;
    beds: number;
    bathrooms: number;
    pricePerNight: number;
    status: string;
}

const Accommodation: React.FC = () => {
    const [accommodations, setAccommodations] = useState<Accommodation[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadAccommodations = async () => {
            try {
                setLoading(true);
                const response = await axios.get('http://localhost:8080/api/accommodation/list');
                // API 응답 구조에 맞춰 response.data.data에서 데이터를 가져옵니다.
                const data: Accommodation[] = response.data.data;
                setAccommodations(data);
                setError(null);
            } catch (err) {
                console.error("API Error:", err);
                setError('데이터를 불러오는 데 실패했습니다.');
            } finally {
                setLoading(false);
            }
        };

        loadAccommodations();
    }, []);

    const handleDelete = (id: number) => {
        // 실제 애플리케이션에서는 여기서 DELETE API를 호출합니다.
        alert(`ID: ${id} 숙소를 삭제합니다.`);
        setAccommodations(prev => prev.filter(acc => acc.id !== id));
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader className="animate-spin text-rose-500" size={48} />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col justify-center items-center h-64 text-red-500">
                <AlertCircle size={48} />
                <p className="mt-4 text-lg">{error}</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-4 md:p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">숙소 관리</h1>
                <button className="flex items-center bg-rose-500 text-white font-bold py-2 px-4 rounded-full hover:bg-rose-600 transition-colors">
                    <Plus size={20} className="mr-2" />
                    새 숙소 추가
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {accommodations.map((acc) => (
                    <div key={acc.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
                        {/* API 응답에 이미지 URL이 없으므로 플레이스홀더 이미지를 사용합니다. */}
                        <img className="h-48 w-full object-cover" src={`https://placehold.co/600x400/f43f5e/ffffff?text=${encodeURIComponent(acc.title)}`} alt={acc.title} />
                        <div className="p-6 flex flex-col flex-grow">
                            <h2 className="text-xl font-semibold mb-2 truncate">{acc.title}</h2>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2 flex-grow">{acc.description}</p>

                            <div className="flex items-center space-x-4 text-gray-500 dark:text-gray-300 text-sm mb-4">
                                <span className="flex items-center"><Users size={16} className="mr-1.5" /> 최대 {acc.maxGuests}명</span>
                                <span className="flex items-center"><Bed size={16} className="mr-1.5" /> 침대 {acc.beds}개</span>
                                <span className="flex items-center"><Bath size={16} className="mr-1.5" /> 욕실 {acc.bathrooms}개</span>
                            </div>

                            <div className="flex justify-between items-center mt-auto">
                                <p className="text-lg font-bold">₩{acc.pricePerNight.toLocaleString()} <span className="font-normal text-sm text-gray-500">/ 박</span></p>
                                <div className="flex space-x-2">
                                    <button className="p-2 text-gray-500 hover:text-blue-500 transition-colors">
                                        <Edit size={20} />
                                    </button>
                                    <button onClick={() => handleDelete(acc.id)} className="p-2 text-gray-500 hover:text-red-500 transition-colors">
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Accommodation;


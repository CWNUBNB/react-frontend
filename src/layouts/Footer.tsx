const Footer: React.FC = () => {
    const footerSections = [
        {
            title: '지원',
            links: ['도움말 센터', '안전 정보', '예약 취소 옵션', '장애인 지원', '이웃 민원 신고'],
        },
        {
            title: '커뮤니티',
            links: ['Airbnb.org: 재난 구호 숙소', '차별 철폐를 위한 노력', '아프간 난민 지원'],
        },
        {
            title: '호스팅',
            links: ['호스팅 시작하기', '커뮤니티 포럼 방문하기', '책임감 있는 호스팅'],
        },
        {
            title: '소개',
            links: ['뉴스룸', '새로운 기능', '채용정보', '투자자 정보'],
        },
    ];

    return (
        <footer className="bg-gray-50 dark:bg-gray-900 border-t dark:border-gray-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {footerSections.map((section) => (
                        <div key={section.title}>
                            <h3 className="font-bold text-gray-900 dark:text-white mb-4">{section.title}</h3>
                            <ul className="space-y-3">
                                {section.links.map((link) => (
                                    <li key={link}>
                                        <a href="#" className="text-gray-600 dark:text-gray-400 hover:underline text-sm">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="mt-12 pt-8 border-t dark:border-gray-700 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500 dark:text-gray-400">
                    <p>&copy; {new Date().getFullYear()} Airbnb, Inc. All rights reserved.</p>
                    <div className="flex space-x-4 mt-4 sm:mt-0">
                        <a href="#" className="hover:underline">개인정보 처리방침</a>
                        <a href="#" className="hover:underline">이용약관</a>
                        <a href="#" className="hover:underline">사이트맵</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer
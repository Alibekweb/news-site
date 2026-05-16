import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import NewsGrid from './components/NewsGrid';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('Barcha yangiliklar');
  const [searchQuery, setSearchQuery] = useState('');
  const [articles, setArticles] = useState([]);

  // Sample news data
  const allNews = [
    {
      id: 1,
      title: "O'zbekistonda yangi pudrat qonuni qabul qilindi",
      description: "Parlament yangi pudrat qonunini qabul qildi",
      category: "Iqtisodiyot",
      image: "https://via.placeholder.com/500x300/1e40af/ffffff?text=Iqtisodiyot+Yangiligi",
      date: "2024-05-16",
      content: "O'zbekistonda yangi pudrat qonuni qabul qilindi. Bu qonun ischilar va ish beruvchilar o'rtasidagi munosabatlarni tartibga soladi. Yangi qonun xozirligi hamda 2024-yil 1-iyundan amal qila boshlaydi.",
      author: "Admin"
    },
    {
      id: 2,
      title: "Tashkentda yangi metro liniyasi ochildi",
      description: "Shaharda transport tarmoqida yangi yutuq",
      category: "Siyosat",
      image: "https://via.placeholder.com/500x300/dc2626/ffffff?text=Metro+Liniyasi",
      date: "2024-05-15",
      content: "Tashkentda yangi metro liniyasi rasmiy ravishda ochildi. Bu loyiha shahri transport tizimini yanada takomillashtirdi va ko'plab fuqarolar uchun qulay transport sharoiti yaratdi.",
      author: "Admin"
    },
    {
      id: 3,
      title: "Texnologiya: AI va mashinani o'rganish",
      description: "Yangi suniy intellekt innovatsiyalari",
      category: "Texnologiya",
      image: "https://via.placeholder.com/500x300/f59e0b/ffffff?text=AI+Texnologiya",
      date: "2024-05-14",
      content: "AI texnologiyalari tezda rivojlanmoqda. O'zbekistonda ham AI sohasida yangi loyihalar boshlanmoqda. Ushbu texnologiyalar tibbiyot, ta'lim va boshqa sohalarda foydalaniladi.",
      author: "Admin"
    },
    {
      id: 4,
      title: "Xorazmda yangi bog' va park qurildi",
      description: "Shaharning siydolarni ozodligi uchun",
      category: "Boshqa",
      image: "https://via.placeholder.com/500x300/10b981/ffffff?text=Bog+va+Park",
      date: "2024-05-13",
      content: "Xorazmda o'rdabay yangi bog' va park qurildi. Bu loyiha xalq o'zlarining dam olish joyini yaratdi hamda shahar siydolarni oshirdi. Park ichida sport maydonlari va bolalarning o'yin joylarilari mavjud.",
      author: "Admin"
    },
    {
      id: 5,
      title: "Samarqandda turizm marosimi bo'ldi",
      description: "Samarqand turizm faslini boshladi",
      category: "Iqtisodiyot",
      image: "https://via.placeholder.com/500x300/8b5cf6/ffffff?text=Turizm+Marosimi",
      date: "2024-05-12",
      content: "Samarqandda yangi turizm marosimi bo'lib o'tdi. Xitoy va boshqa davlatlardagi mehmonlar Samarqandning qadim shaharini ziyorat qilishdi. Ushbu marosim turizm sohasi uchun juda muhim edi.",
      author: "Admin"
    },
    {
      id: 6,
      title: "Sport: O'zbek sportchilari yutqa erishdi",
      description: "O'zbek timasi xalqaro musobaqani yutdi",
      category: "Sport",
      image: "https://via.placeholder.com/500x300/06b6d4/ffffff?text=Sport+Yutqi",
      date: "2024-05-11",
      content: "O'zbek timasi xalqaro o'yinda yutga erishdi. Futbol yigitleri Jahon Kuboki oldidagi selakulik musobaqasida g'alaba qozondi. Bu O'zbekiston uchun bugun xilma-xil to'p sport sohalarida yaxshi natija.",
      author: "Admin"
    },
    {
      id: 7,
      title: "Samarqandning Registan bozori tamoniga tez korib chiqildi",
      description: "Tarixiy bozor taronasiga yangi hayot kiritildi",
      category: "Siyosat",
      image: "https://via.placeholder.com/500x300/ec4899/ffffff?text=Registan+Bozori",
      date: "2024-05-10",
      content: "Samarqandning Registan bozori tamoni taronasiga yangi hayot kiritildi. Tarixiy bozor endi yanada chiroyli korinadi va ko'plab savdogarlar bu yerga dukkon ochildilar. Tashrifkorlari bu joy haqida juda mamnun.",
      author: "Admin"
    },
    {
      id: 8,
      title: "Bukhara qo'llanuvlari uchun yangi kurs ochildi",
      description: "Milliy hunarmandchilikning rivojlanishi",
      category: "Boshqa",
      image: "https://via.placeholder.com/500x300/14b8a6/ffffff?text=Qollanuvchilik+Kurs",
      date: "2024-05-09",
      content: "Bukhara qo'llanuvlari uchun yangi kurs ochildi. Bu kurs yosh qollanuvchilarni o'rgatish va milliy hunarmandchilikni saqlash uchun tashkil qilindi. Kursda 50dan ortiq talaba qatnashmoqda.",
      author: "Admin"
    },
  ];

  useEffect(() => {
    filterNews();
  }, [selectedCategory, searchQuery]);

  const filterNews = () => {
    let filtered = allNews;

    if (selectedCategory !== 'Barcha yangiliklar') {
      filtered = filtered.filter(article => article.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setArticles(filtered);
  };

  const categories = [
    'Barcha yangiliklar',
    'Siyosat',
    'Iqtisodiyot',
    'Sport',
    'Texnologiya',
    'Boshqa'
  ];

  return (
    <div className="app">
      <Header onSearch={setSearchQuery} />
      <Navigation
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <HeroSection />
      
      <div className="main-container">
        <div className="news-section">
          <NewsGrid articles={articles} />
        </div>
        <aside className="sidebar-section">
          <Sidebar />
        </aside>
      </div>
      
      <Footer />
    </div>
  );
}

export default App;

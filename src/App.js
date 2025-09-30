import React from 'react';
import './App.css';
import Header from './components/header';
import Banner from './components/banner';
import FeaturedArticles from './components/featuredarticles';
import FeaturedTutorials from './components/featuredtutorials';
import Subscribe from './components/subscribe';
import Footer from './components/footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Banner />
      <FeaturedArticles />
      <FeaturedTutorials />
      <Subscribe />
      <Footer />
    </div>
  );
}

export default App;

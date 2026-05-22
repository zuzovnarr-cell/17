import logo from './logo.svg';
import './App.css';
import Button from './components/Button';
import Links from './components/Links';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {

  return (
  <body>
    <header> 
      <h1>Мой первый React-проект</h1> 
      </header>
    
    <div className="App">
      
      <Button  />
      <Links   />
      <Header title="Привет, мир React!" />
      <Footer copyrightText="© 2024 Моя компания" /> 

    </div>
    
    <footer> <p>© 2024 Все права защищены</p></footer>
</body>
    
  );
}

export default App;

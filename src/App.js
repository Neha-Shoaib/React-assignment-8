import logo from './logo.svg';
import './App.css';
import WelcomeMessage from './components/WelcomeMessage';
import Header from './components/Header';
import Footer from './components/Footer';
import Greeting from './components/Greeting';
import CounterButton from './components/CounterButton';
import ToggleText from './components/ToggleText';
import UpdateLiveText from './components/UpdateLiveText';
import FruitList from './components/FruitList';
import LoginForm from './components/Login';
import FetchPosts from './components/FetchPost';

function App() {
  return (
    <>
    <Header/>
    <WelcomeMessage/>
    <Greeting name="Neha"/>
  <CounterButton/>
   <ToggleText/>
   <UpdateLiveText/>
   <FruitList/>
   <LoginForm/>
   <FetchPosts/>
    <Footer/>
    </>
  );
}

export default App;

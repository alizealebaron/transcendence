import logo from './assets/icones/Moon_Ball.png';

export const colors = {
  primary: 'bg-blue-500',
  secondary: 'bg-gray-200',
};

const ProductCard = ({ title, imageUrl, price }) => (
  <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-md">
    <img src={imageUrl} alt={title} className="rounded-t-lg w-full" />
    <div className="p-4">
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="text-gray-700">${price}</p>
      <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Add to Cart
      </button>
    </div>
  </div>
);

function App() {
  return (
    <Header_showdown/>
  );
}

function Header_showdown() {
  return (
    <header className="Header-section">
      <div className='div_logo'>
        <img src={logo} className="App-logo" alt="logo" />
        <h1>Ft_showdown</h1>
      </div>
      
    </header>
  );
}

export default App;

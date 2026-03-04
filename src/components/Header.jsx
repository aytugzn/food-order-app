import logo from "../assets/logo.jpg";

const Header = ({ itemCount, onClick = () => {} }) => {
  return (
    <header id="main-header">
      <h1 id="title">
        <img src={logo} alt="brand logo" />
        REACTFOOD
      </h1>
      <button className="text-button" onClick={onClick}>
        Cart {itemCount > 0 && `(${itemCount})`}
      </button>
    </header>
  );
};

export default Header;

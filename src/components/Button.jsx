const Button = ({ children }) => {
  return (
    <div>
      <button type="button" className="relative group cursor-pointer">
        <span className="block px-6 py-3 rounded-md bg-white text-black font-semibold relative z-10">
          <a href="#">{children}</a>
        </span>
        <span
          className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 group-hover:blur-sm transition-all duration-300 bg-gradient-to-r from-purple-500 via-green-300 to-blue-500"
          aria-hidden="true"
        ></span>
      </button>
    </div>
  );
};

export default Button;

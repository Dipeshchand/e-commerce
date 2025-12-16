// File: ./components/Header.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Heart, Search, Menu, X } from "lucide-react";

const Header = ({ cartCount, favoritesCount }) => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
<div></div>
  );
};

export default Header;
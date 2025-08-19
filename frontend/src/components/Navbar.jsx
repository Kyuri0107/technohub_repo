import React, { useState } from "react";
import styled from "styled-components";
import LogoImg from "../utils/Images/Logo.png";
import { NavLink, useNavigate } from "react-router-dom";
import Button from "./Button";
import {
  FavoriteBorder,
  MenuRounded,
  ShoppingCartOutlined,
} from "@mui/icons-material";
import { Avatar } from "@mui/material";
import { logout } from "../redux/reducers/userSlice";
import { useDispatch } from "react-redux";

const Nav = styled.div`
  background-color: ${({ theme }) => theme.bg};
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: sticky;
  top: 0;
  z-index: 100;
  color: white;
`;

const NavbarContainer = styled.div`
  width: 100%;
  max-width: 1400px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const NavLogo = styled.div`
  display: flex;
  align-items: center;
  padding: 0 6px;
`;

const Logo = styled.img`
  height: 34px;
`;

const NavItems = styled.ul`
  display: flex;
  align-items: center;
  gap: 32px;
  list-style: none;

  @media screen and (max-width: 768px) {
    display: none;
  }
`;

const Navlink = styled(NavLink)`
  display: flex;
  align-items: center;
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  transition: color 0.3s;

  &:hover,
  &.active {
    color: ${({ theme }) => theme.primary};
    border-bottom: 2px solid ${({ theme }) => theme.primary};
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;

  @media screen and (max-width: 768px) {
    display: none;
  }
`;

const MobileIcon = styled.div`
  display: none;
  align-items: center;
  color: ${({ theme }) => theme.text_primary};

  @media screen and (max-width: 768px) {
    display: flex;
  }
`;

const MobileMenu = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 16px;
  list-style: none;
  width: 100%;
  padding: 20px;
  background: ${({ theme }) => theme.card_light};
  position: absolute;
  top: 80px;
  left: 0;
  transform: ${({ isOpen }) =>
    isOpen ? "translateY(0)" : "translateY(-100%)"};
  transition: transform 0.3s ease-in-out;
  z-index: 99;

  @media screen and (min-width: 769px) {
    display: none;
  }
`;

const MobileIconsContainer = styled.div`
  display: none;
  align-items: center;
  gap: 16px;

  @media screen and (max-width: 768px) {
    display: flex;
  }
`;

const TextButton = styled.div`
  color: ${({ theme }) => theme.secondary};
  cursor: pointer;
  transition: color 0.3s;
  font-weight: 600;

  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const Navbar = ({ openAuth, setOpenAuth, currentUser }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const handleMobileMenuToggle = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <Nav>
      <NavbarContainer>
        <MobileIcon onClick={handleMobileMenuToggle}>
          <MenuRounded fontSize="large" />
        </MobileIcon>

        <NavLogo>
          <Logo src={LogoImg} alt="Logo" />
        </NavLogo>

        <NavItems>
          <Navlink to="/">Home</Navlink>
          <Navlink to="/Shop">Shop</Navlink>
          <Navlink to="/Contact">Contact</Navlink>
        </NavItems>

        <ButtonContainer>
          {currentUser ? (
            <>
              <Navlink to="/favorite">
                <FavoriteBorder fontSize="large" />
              </Navlink>
              <Navlink to="/cart">
                <ShoppingCartOutlined fontSize="large" />
              </Navlink>
              <Avatar src={currentUser?.img}>{currentUser?.name[0]}</Avatar>
              <TextButton onClick={handleLogout}>Logout</TextButton>
            </>
          ) : (
            <Button text="SignIn" small onClick={() => setOpenAuth(true)} />
          )}
        </ButtonContainer>

        <MobileIconsContainer>
          {currentUser ? (
            <>
              <Navlink to="/favorite">
                <FavoriteBorder fontSize="medium" />
              </Navlink>
              <Navlink to="/cart">
                <ShoppingCartOutlined fontSize="medium" />
              </Navlink>
              <Avatar src={currentUser?.img}>{currentUser?.name[0]}</Avatar>
            </>
          ) : (
            <Button text="SignIn" small onClick={() => setOpenAuth(true)} />
          )}
        </MobileIconsContainer>
      </NavbarContainer>

      <MobileMenu isOpen={isOpen}>
        <Navlink onClick={handleMobileMenuToggle} to="/">
          Home
        </Navlink>
        <Navlink onClick={handleMobileMenuToggle} to="/Shop">
          Shop
        </Navlink>
        <Navlink onClick={handleMobileMenuToggle} to="/New_Arrivals">
          New Arrivals
        </Navlink>
        <Navlink onClick={handleMobileMenuToggle} to="/Orders">
          Orders
        </Navlink>
        <Navlink onClick={handleMobileMenuToggle} to="/Contact">
          Contact
        </Navlink>

        {currentUser ? (
          <Button text="Logout" small onClick={handleLogout} />
        ) : (
          <div style={{ display: "flex", gap: "12px" }}>
            <Button
              text="Sign Up"
              outlined
              small
              onClick={() => setOpenAuth(true)}
            />
            <Button text="Sign In" small onClick={() => setOpenAuth(true)} />
          </div>
        )}
      </MobileMenu>
    </Nav>
  );
};

export default Navbar;

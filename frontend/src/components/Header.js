import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { FaCricketBall, FaHome, FaPlay, FaUsers, FaChartBar } from 'react-icons/fa';

const HeaderContainer = styled.header`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 100;
`;

const Nav = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
  color: white;
  font-size: 24px;
  font-weight: bold;
  
  svg {
    margin-right: 10px;
    color: #ffd700;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 30px;
  
  @media (max-width: 768px) {
    gap: 15px;
  }
`;

const NavLink = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
  color: ${props => props.active ? '#ffd700' : 'rgba(255, 255, 255, 0.8)'};
  font-weight: ${props => props.active ? '600' : '400'};
  padding: 8px 16px;
  border-radius: 8px;
  transition: all 0.3s ease;
  
  &:hover {
    color: #ffd700;
    background: rgba(255, 255, 255, 0.1);
  }
  
  svg {
    margin-right: 8px;
    font-size: 18px;
  }
  
  @media (max-width: 768px) {
    span {
      display: none;
    }
    
    svg {
      margin-right: 0;
    }
  }
`;

const Header = () => {
  const location = useLocation();

  return (
    <HeaderContainer>
      <Nav>
        <Logo to="/">
          <FaCricketBall />
          Cricket-O-Meter
        </Logo>
        <NavLinks>
          <NavLink to="/" active={location.pathname === '/'}>
            <FaHome />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/live" active={location.pathname === '/live'}>
            <FaPlay />
            <span>Live</span>
          </NavLink>
          <NavLink to="/players" active={location.pathname === '/players'}>
            <FaUsers />
            <span>Players</span>
          </NavLink>
        </NavLinks>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;

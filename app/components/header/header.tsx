'use client'
import React from 'react';
import styled from 'styled-components';
import Link from 'next/link';
import { HeaderProps } from '@/app/types';

const HeaderWrapper = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #18A9E5;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
`;

const Logo = styled.img`
  height: 40px;
  width: auto;
`;

const NavContainer = styled.nav`
  display: flex;
  gap: 2rem;
`;

const NavLink = styled(Link)`
  color: #333;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s ease;

  &:hover {
    color: #0070f3;
  }
`;

const Header: React.FC<HeaderProps> = ({ navigation }) => {
  if (!navigation) return null;

  const { logo, linkLogo, tabs } = navigation;
  const logoUrl = logo?.fields?.file?.url;
  const validTabs = Array.isArray(tabs) ? tabs : [];
  const validLinkLogo = typeof linkLogo === 'string' ? linkLogo : '/';

  return (
    <HeaderWrapper>
      <LogoContainer>
        {logoUrl && (
          <Link href={validLinkLogo}>
            <Logo src={`https:${logoUrl}`} alt="Logo" />
          </Link>
        )}
      </LogoContainer>
      
      <NavContainer>
        {validTabs.map((tab) => {
          const label = tab.fields?.label;
          const link = tab.fields?.link;
          
          if (!label || !link) return null;
          
          return (
            <NavLink key={tab.sys.id} href={link}>
              {label}
            </NavLink>
          );
        })}
      </NavContainer>
    </HeaderWrapper>
  );
};

export default Header;

import './src/styles/compact-hero.css';

const toggleCompactHero = ({ location }) => {
  const isCompact = /\/(mcp|support)\/?$/.test(location.pathname);
  document.body.classList.toggle('compact-hero', isCompact);
};

export const onInitialClientRender = () => toggleCompactHero({ location: window.location });
export const onRouteUpdate = toggleCompactHero;

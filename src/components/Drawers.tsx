"use client";

import NavDrawer from './NavDrawer';
import CartDrawer from './CartDrawer';

export default function Drawers() {
  return (
    <>
      <NavDrawer />
      <CartDrawer />
      {/* FilterDrawer can be added here later if needed */}
    </>
  );
}

import React from "react";
import { Navbar, NavbarBrand, Nav } from "reactstrap";
import { useParams } from "react-router-dom";
import logo from "../assets/logo.png";

export const Header = () => {
  const { tableId = "reception" } = useParams();

  return (
    <>
      {/* ===== Inline CSS ===== */}
      <style>{`
        .restaurant-logo {
          height: 38px;
          border-radius: 8px;
          background: transparent;
          mix-blend-mode: multiply;
        }

        .brand-text {
          font-weight: 700;
          font-size: 1.25rem;
          white-space: nowrap;
        }

        .table-badge {
          background: #ffffff;
          color: #000;
          padding: 6px 14px;
          border-radius: 999px;
          font-size: 1rem;
          font-weight: 600;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
        }

        /* 📱 Mobile Responsive */
        @media (max-width: 576px) {
          .restaurant-logo {
            height: 30px;
          }

          .brand-text {
            font-size: 0.95rem;
            max-width: 110px;
            overflow: hidden;
            text-overflow: ellipsis;
          }

          .table-badge {
            font-size: 0.85rem;
            padding: 5px 10px;
          }

          .navbar {
            padding-top: 6px !important;
            padding-bottom: 6px !important;
          }
        }
      `}</style>

      {/* ===== Header ===== */}
      <Navbar
        expand="md"
        className="px-1 py-1 shadow-sm sticky-top"
        style={{
          background: "linear-gradient(135deg,#1e3c72 0%,#2a5298 100%)",
        }}
      >
        <NavbarBrand
          href="/"
          className="d-flex align-items-center gap-1 text-white"
        >
          <img
            src={logo}
            alt="Najmat Dubai Restaurant Logo"
            className="restaurant-logo"
          />
          <span className="brand-text">Najmat Dubai Restaurant</span>
        </NavbarBrand>

        <Nav className="ms-auto d-flex align-items-center" navbar>
          <span className="table-badge">{tableId}</span>
        </Nav>
      </Navbar>
    </>
  );
};

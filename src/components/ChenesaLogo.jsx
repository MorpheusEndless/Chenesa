import { Link } from "react-router-dom";
import logo1 from "../assets/images/chenesaLogo-1.png";
import logo2 from "../assets/images/chenesaLogo-2.png";

const VARIANTS = {
  1: logo1,
  2: logo2,
};

export default function ChenesaLogo({ variant = 2, className = "h-35 w-auto", to = "/" }) {
  return (
    <Link to={to} className="inline-flex shrink-0 items-center">
      <img src={VARIANTS[variant]} alt="Chenesa" className={className} />
    </Link>
  );
}
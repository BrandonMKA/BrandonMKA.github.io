import { Link } from "react-router-dom";
import { magneticMove, magneticReset } from "../motion/pointer";

export default function MagneticLink({ children, className="", ...props }) {
  return <Link {...props} className={`${className} magneticLink`} onPointerMove={magneticMove} onPointerLeave={magneticReset} onPointerCancel={magneticReset}><span className="magneticContent">{children}</span></Link>;
}

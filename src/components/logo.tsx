import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/cochin-interior-master-logo.png.asset.json";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" aria-label="COCHIN INTERIOR home" className={`brand-logo ${className}`}>
      <img src={logoAsset.url} alt="COCHIN INTERIOR" width="1728" height="356" />
    </Link>
  );
}

import Link from "next/link";

function Logo() {
  return (
    <Link href="/" className="flex flex-row items-center text-[35px] font-normal">
      <span className="text-black font-playfair">Belle</span>
      <span className="text-primary font-playfair">Voix</span>
    </Link>
  );
}

export default Logo;

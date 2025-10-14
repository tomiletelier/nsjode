import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (

    <div>

    <Link href= "/ejemplo" className="p-1 mt-5 rounded-3xl"> VER EJEMPLO</Link>

    <br/>

    <Link href= "/contacto"> VER CONTACTO </Link>

    <Link href= "/"> INICIO </Link>

    </div>

  );
}

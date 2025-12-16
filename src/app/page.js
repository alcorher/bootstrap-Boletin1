import Image from "next/image";
import styles from "./page.module.css";
import Grid from "./Grid";
import Navbar from "./Navbar";
import Card from "./components/Card";
import ModalExample from "./ModalExample";
export default function Home() {
  return (
   <div>
    <Navbar/>
    <Grid/>
    <Card/>
    <ModalExample/>
   </div>
  );
}

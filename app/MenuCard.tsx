import Image from "next/image";
type Props = {item : MenuItem};

import AddToTray from "./AddToTray";
import { MenuItem } from "./menu-data";

export default function MenuCard({ item }: Props) {
  return (
    <div className="card">
      <div className="card-image">
        {/* <img src={item.image} alt={item.name} /> */}
      <Image src={item.image} alt={item.name} fill sizes="(max-width: 600px 100vw, 33vw)" />
      </div>
      <h3>{item.name}</h3>
      <p>Rs. {item.price}</p>
      <AddToTray name={item.name} />
    </div>
  );
}

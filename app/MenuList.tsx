import { MenuItem } from "./menu-data";
import MenuCard from "./MenuCard";

type Props = { items: MenuItem[]; loading: boolean };

export default function MenuList({ items, loading }: Props) {
  if (loading) {
    return (<p>Loading menu...</p>);
  }
  if (items.length === 0) {
    return (<p>No dishes today. Check back soon.</p>);
  }
  return (
    <div className="grid">
      {items.map((item) => (
        <MenuCard key={item.id} item={item} />
      ))}
    </div>
  );
}

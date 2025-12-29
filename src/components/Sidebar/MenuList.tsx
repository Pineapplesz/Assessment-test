import MenuNode from "./MenuNode.tsx";
import type { MenuItem } from "./type.ts";

interface MenuListProps {
  items: MenuItem[];
}

const MenuList: React.FC<MenuListProps> = ({ items }) => {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <MenuNode key={item.id} item={item} />
      ))}
    </ul>
  );
};

export default MenuList;

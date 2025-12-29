import { useState } from "react";
import type { MenuItem } from "./type.ts";
import MenuList from "./MenuList";

interface MenuNodeProps {
  item: MenuItem;
}

const MenuNode: React.FC<MenuNodeProps> = ({ item }) => {
  const [open, setOpen] = useState(false);
  const hasChildren = !!item.children?.length;

  return (
    <li>
      <button
        onClick={() => hasChildren && setOpen((p) => !p)}
        className="w-full text-left px-2 py-1 rounded hover:bg-gray-100 flex justify-between"
      >
        <span>{item.label}</span>
        {hasChildren && <span>{open ? "−" : "+"}</span>}
      </button>

      {hasChildren && open && (
        <div className="pl-4 mt-1">
          <MenuList items={item.children!} />
        </div>
      )}
    </li>
  );
};

export default MenuNode;

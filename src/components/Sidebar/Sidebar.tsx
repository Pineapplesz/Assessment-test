import MenuList from "./MenuList";
import type { MenuItem } from "./type.ts";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  items: MenuItem[];
}

const Sidebar: React.FC<SidebarProps> = ({ open, onClose, items }) => {
  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/40 z-40" onClick={onClose} />
      )}

      <aside
        className={`
          fixed top-0 right-0 h-full w-64 bg-white z-50 shadow-lg
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <nav className="p-4">
          <MenuList items={items} />
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;

import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import Sidebar from "./Sidebar";
import type { MenuItem } from "./type.ts";

const meta: Meta<typeof Sidebar> = {
  title: "Components/Sidebar",
  component: Sidebar,
};

export default meta;

type Story = StoryObj<typeof Sidebar>;

const oneLevelItems: MenuItem[] = [
  { id: "1", label: "Home" },
  { id: "2", label: "About" },
  { id: "3", label: "Contact" },
];

const twoLevelItems: MenuItem[] = [
  {
    id: "1",
    label: "Dashboard",
    children: [
      { id: "1-1", label: "Analytics" },
      { id: "1-2", label: "Reports" },
    ],
  },
  {
    id: "2",
    label: "Settings",
    children: [
      {
        id: "2-1",
        label: "Profile",
        children: [
          { id: "2-1-1", label: "Edit" },
          { id: "2-1-2", label: "Security" },
        ],
      },
    ],
  },
];

const SidebarWrapper = (args: any) => {
  const [open, setOpen] = useState(args.open);

  return (
    <>
      <button
        className="px-4 py-2 bg-gray-800 text-white rounded"
        onClick={() => setOpen(true)}
      >
        Open Sidebar
      </button>

      <Sidebar {...args} open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export const OneLevelOpen: Story = {
  render: (args) => <SidebarWrapper {...args} />,
  args: {
    open: true,
    items: oneLevelItems,
  },
};

export const TwoLevelOpen: Story = {
  render: (args) => <SidebarWrapper {...args} />,
  args: {
    open: true,
    items: twoLevelItems,
  },
};

export const Closed: Story = {
  render: (args) => <SidebarWrapper {...args} />,
  args: {
    open: false,
    items: oneLevelItems,
  },
};

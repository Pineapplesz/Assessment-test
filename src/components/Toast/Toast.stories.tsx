import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import Toast from "./Toast";

const meta: Meta<typeof Toast> = {
  title: "Components/Toast",
  component: Toast,
};

export default meta;

type Story = StoryObj<typeof Toast>;

const ToastWrapper = (args: any) => {
  const [open, setOpen] = useState(true);

  return (
    <>
      {open && <Toast {...args} onClose={() => setOpen(false)} />}
      {!open && (
        <button
          className="px-4 py-2 bg-gray-800 text-white rounded"
          onClick={() => setOpen(true)}
        >
          Show Toast one more time
        </button>
      )}
    </>
  );
};

export const Success: Story = {
  render: (args) => <ToastWrapper {...args} />,
  args: {
    message: "Success message",
    type: "success",
    duration: 3000,
  },
};

export const Error: Story = {
  render: (args) => <ToastWrapper {...args} />,
  args: {
    message: "Error occurred",
    type: "error",
    duration: 5000,
  },
};

export const Closable: Story = {
  render: (args) => <ToastWrapper {...args} />,
  args: {
    message: "Manually closable toast",
    type: "info",
    closable: true,
    duration: 0,
  },
};

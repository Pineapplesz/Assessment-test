import type { Meta, StoryObj } from "@storybook/react";
import Input from "./Input";
import { useForm } from "react-hook-form";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
};

export default meta;

type Story = StoryObj<typeof Input>;

const FormWrapper = (args: any) => {
  const { register } = useForm();
  return <Input {...args} register={register("test")} />;
};

export const Text: Story = {
  render: (args) => <FormWrapper {...args} />,
  args: { type: "text" },
};

export const Number: Story = {
  render: (args) => <FormWrapper {...args} />,
  args: { type: "number" },
};

export const Password: Story = {
  render: (args) => <FormWrapper {...args} />,
  args: { type: "password" },
};

export const ClearableText: Story = {
  render: (args) => <FormWrapper {...args} />,
  args: { type: "text", clearable: true },
};

export const ClearablePassword: Story = {
  render: (args) => <FormWrapper {...args} />,
  args: { type: "password", clearable: true },
};

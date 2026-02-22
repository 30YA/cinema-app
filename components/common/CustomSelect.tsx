import { Select } from "@dgshahr/ui-kit";
import type { ComponentProps } from "react";

type SelectProps = ComponentProps<typeof Select>;

const CustomSelect = ({ popoverClassName, ...rest }: SelectProps) => {
  return <Select popoverClassName={`${popoverClassName}`} {...rest} />;
};

export default CustomSelect;

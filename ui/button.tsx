import { buttonVariants, trigger, type ButtonVariants } from "./lib/button-variants";
import { OrLink, type OrLinkProps } from "./or-link";

function Button({
  variant = "default",
  size = "default",
  ...props
}: OrLinkProps<"button"> & ButtonVariants) {
  return <OrLink tag="button" data-slot="button" {...trigger({ variant, size, ...props })} />;
}

export { Button, buttonVariants };

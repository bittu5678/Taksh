import { NavLink as RouterNavLink, NavLinkProps } from "react-router-dom";
import { forwardRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface NavLinkCompatProps
  extends Omit<NavLinkProps, "className" | "children"> {
  className?: string;
  activeClassName?: string;
  pendingClassName?: string;
  disabled?: boolean;
  icon?: ReactNode;
  exact?: boolean;
  children?: ReactNode;
}

const DEFAULT_ACTIVE_CLASS =
  "text-primary font-semibold border-b-2 border-primary";

const NavLink = forwardRef<HTMLAnchorElement, NavLinkCompatProps>(
  (
    {
      className,
      activeClassName,
      pendingClassName,
      disabled,
      icon,
      exact,
      to,
      onClick,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <RouterNavLink
        ref={ref}
        to={disabled ? "#" : to}
        end={exact}
        onClick={(e) => {
          if (disabled) {
            e.preventDefault();
            return;
          }
          onClick?.(e);
        }}
        className={({ isActive, isPending }) =>
          cn(
            className,
            isActive && (activeClassName ?? DEFAULT_ACTIVE_CLASS),
            isPending && pendingClassName,
            disabled && "pointer-events-none opacity-50 cursor-not-allowed"
          )
        }
        {...props}
      >
        {icon ? (
          <span className="flex items-center gap-2">
            {icon}
            <span>{children}</span>
          </span>
        ) : (
          children
        )}
      </RouterNavLink>
    );
  }
);

NavLink.displayName = "NavLink";

export { NavLink };

import classNames from "classnames";

import Icon from "~/public/shared/link.svg";
import Link from "next/link";
import { AnchorHTMLAttributes } from "react";

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  local: boolean;
  text: string;
}

export interface LinkContainerProps extends LinkProps {
  withIcon?: boolean;
  containerClassName?: string;
}

const LinkContent = ({
  text,
  href,
  local,
  className,
  ...rest
}: LinkProps) => {
  const commonProps = {
    href: href || "#!",
    className: classNames(className),
    ...rest,
  };

  if (!local) {
    return (
      <a {...commonProps} target="_blank" rel="noopener norefferer">
        {text}
      </a>
    );
  } else {
    <Link {...commonProps}>{text}</Link>;
  }
};

export default function LinkContainer({
  withIcon,
  containerClassName,
  ...rest
}: LinkContainerProps) {
  if (withIcon) {
    return (
      <div className={classNames(`flex-row align-center`, containerClassName)}>
        <LinkContent {...rest} />
        <Icon />
      </div>
    );
  } else {
    return <LinkContent {...rest} />;
  }
}
